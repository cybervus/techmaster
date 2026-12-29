// 3D-модель объекта внутри /project.
// Модель хранится отдельно от проекта: коллекция project_models
//   {pid}                 – геометрия по этажам (JSON-строки) и номер версии rev
//   {pid}__img_{этаж}     – подложка этажа
//   {pid}__bak_{время}    – копия проекта (или модели) перед переносом / заменой
export const TM3D_COLLECTION = 'project_models';
const LOCAL = /^(localhost|127\.0\.0\.1)$/;
export const TM3D_ORIGIN = LOCAL.test(location.hostname) ? (new URLSearchParams(location.search).get('o3d') || 'http://127.0.0.1:8125') : 'https://3d.techmaster.az';
const LIMIT = 950000;
const r2 = v => Math.round((Number(v) || 0) * 100) / 100;
const num = v => Number.isFinite(Number(v)) ? Number(v) : 0;

/* ---------- контуры помещений (outline = [x0,y0,x1,y1…] в метрах относительно xM,yM) ---------- */
export function normOutline(a) {
  if (!Array.isArray(a) || a.length < 6 || a.length % 2 || a.some(v => !Number.isFinite(Number(v)))) return null;
  return a.map(r2);
}
export function outlineHas(r, wx, wy) {
  const o = r.outline, x = wx - r.xM, y = wy - r.yM;
  let c = false;
  for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) {
    if ((o[i + 1] > y) !== (o[j + 1] > y) && x < (o[j] - o[i]) * (y - o[i + 1]) / (o[j + 1] - o[i + 1]) + o[i]) c = !c;
  }
  return c;
}
export function outlineDist(r, wx, wy) {
  if (!r.outline) { const dx = Math.max(r.xM - wx, 0, wx - r.xM - r.lengthM), dy = Math.max(r.yM - wy, 0, wy - r.yM - r.widthM); return Math.hypot(dx, dy); }
  if (outlineHas(r, wx, wy)) return 0;
  const o = r.outline, x = wx - r.xM, y = wy - r.yM;
  let best = Infinity;
  for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) {
    const ax = o[j], ay = o[j + 1], bx = o[i] - ax, by = o[i + 1] - ay, l = bx * bx + by * by || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / l));
    best = Math.min(best, Math.hypot(x - ax - bx * t, y - ay - by * t));
  }
  return best;
}
export function outlinePath(ctx, r, px, py, scale) {
  const o = r.outline;
  ctx.beginPath();
  for (let i = 0; i < o.length; i += 2) ctx[i ? 'lineTo' : 'moveTo'](px + o[i] * scale, py + o[i + 1] * scale);
  ctx.closePath();
}
// подпись внутри контура: самая широкая свободная полоса
export function outlineLabel(r) {
  if (r._lab && r._lab.o === r.outline) return r._lab;
  let best = { x: 0, y: 0, w: 0, s: -1 };
  const n = 14;
  for (let k = 1; k < n; k++) {
    const y = r.widthM * k / n, xs = [], o = r.outline;
    for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) if ((o[i + 1] > y) !== (o[j + 1] > y)) xs.push((o[j] - o[i]) * (y - o[i + 1]) / (o[j + 1] - o[i + 1]) + o[i]);
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) { const w = xs[i + 1] - xs[i], s = w - Math.abs(k / n - .5) * .5; if (s > best.s) best = { x: xs[i], y, w, s }; }
  }
  best.o = r.outline;
  Object.defineProperty(r, '_lab', { value: best, writable: true, configurable: true, enumerable: false });
  return best;
}
export function transposeOutline(r) {
  if (!r.outline) return;
  const o = [];
  for (let i = 0; i < r.outline.length; i += 2) o.push(r.outline[i + 1], r.outline[i]);
  r.outline = o;
}
// разница этажей: между −1 и 1 один этаж, если этажа 0 в здании нет
export function levelDiff(floors, a, b) {
  const zero = floors.some(f => Number(f.level) === 0), n = v => { v = num(v ?? 1); return v < 0 && !zero ? v + 1 : v; };
  return Math.abs(n(a) - n(b));
}

/* ---------- перенос из 3D в проект ---------- */
function roomType(name, open) {
  const s = String(name || '').toLocaleLowerCase('az');
  if (/сервер|кроссов|server|rack|щитов/.test(s)) return 'server';
  if (/коридор|corridor|d[əe]hliz|keçid|проход/.test(s)) return 'corridor';
  if (/холл|фойе|вестиб|hall|lobby|holl|foye|giriş|zal/.test(s)) return 'hall';
  if (/тех|котель|кладов|лестн|лифт|tech|util|anbar|texniki|pill[əe]k[əe]n|lift|seyf/.test(s)) return 'tech';
  if (open || /террас|балкон|terra|balkon|boşluq/.test(s)) return 'other';
  return 'room';
}
const hasWork = pt => (pt.status && pt.status !== 'planned') || (pt.photos || []).length || String(pt.note || '').trim();
const near = (a, b) => Math.abs(num(a) - num(b)) < .011;

/* ---------- сопоставление уже внесённых помещений с 3D ---------- */
const box3 = r => ({ x0: r.box[0], y0: r.box[1], x1: r.box[2], y1: r.box[3] });
const boxP = (r, T) => ({ x0: num(r.xM) * T.s + T.x, y0: num(r.yM) * T.s + T.y, x1: (num(r.xM) + num(r.lengthM)) * T.s + T.x, y1: (num(r.yM) + num(r.widthM)) * T.s + T.y });
const areaB = b => Math.max(0, b.x1 - b.x0) * Math.max(0, b.y1 - b.y0);
const iouB = (a, b) => { const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (w <= 0 || h <= 0) return 0; return w * h / (areaB(a) + areaB(b) - w * h); };
const inPoly = (o, x, y) => { let c = false; for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) if ((o[i + 1] > y) !== (o[j + 1] > y) && x < (o[j] - o[i]) * (y - o[i + 1]) / (o[j + 1] - o[i + 1]) + o[i]) c = !c; return c; };
// доля прямоугольника внутри контура 3D-помещения и IoU с ним
function overlap(b, r3) {
  if (!iouB(b, box3(r3))) return { part: 0, iou: 0 };
  const n = 14; let c = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (inPoly(r3.outline, b.x0 + (b.x1 - b.x0) * (i + .5) / n, b.y0 + (b.y1 - b.y0) * (j + .5) / n)) c++;
  const part = c / n / n, A = areaB(b), inter = Math.min(part * A, num(r3.area)); return { part, iou: inter / (A + num(r3.area) - inter) };
}
// масштаб и сдвиг, при которых пары прямоугольников совпадают лучше всего
function fitPairs(pairs) {
  const P = [], Q = [];
  for (const [r, r3] of pairs) { const a = boxP(r, { s: 1, x: 0, y: 0 }), b = box3(r3); P.push([a.x0, a.y0], [a.x1, a.y1]); Q.push([b.x0, b.y0], [b.x1, b.y1]); }
  const m = (L, k) => L.reduce((v, p) => v + p[k], 0) / L.length, px = m(P, 0), py = m(P, 1), qx = m(Q, 0), qy = m(Q, 1);
  let u = 0, d = 0; P.forEach((p, i) => { u += (p[0] - px) * (Q[i][0] - qx) + (p[1] - py) * (Q[i][1] - qy); d += (p[0] - px) ** 2 + (p[1] - py) ** 2; });
  const s = d ? Math.max(.4, Math.min(2.5, u / d)) : 1; return { s, x: qx - px * s, y: qy - py * s };
}
function assign(rooms, r3s, T, min) {
  const L = []; for (const r of rooms) { const b = boxP(r, T); for (const q of r3s) { const v = iouB(b, box3(q)); if (v > min) L.push([v, r, q]); } }
  L.sort((a, b) => b[0] - a[0]); const A = new Set(), B = new Set(), out = [];
  for (const [v, r, q] of L) if (!A.has(r) && !B.has(q)) { A.add(r); B.add(q); out.push([r, q, v]); }
  return out;
}
// накладывает план этажа на 3D-этаж: перебор начальных пар, затем уточнение
function register(rooms, r3s) {
  let best = { score: 0, T: null };
  if (rooms.length < 2) return best;
  for (const r of rooms) for (const q of r3s) {
    const a = boxP(r, { s: 1, x: 0, y: 0 }), b = box3(q), k = Math.sqrt(areaB(b) / (areaB(a) || 1));
    for (const s of k > .5 && k < 2 ? [k, 1] : [1]) {
      let T = { s, x: (b.x0 + b.x1 - (a.x0 + a.x1) * s) / 2, y: (b.y0 + b.y1 - (a.y0 + a.y1) * s) / 2 };
      for (let i = 0; i < 4; i++) {
        const M = assign(rooms, r3s, T, .15); if (M.length < 2) break;
        const score = M.reduce((v, m) => v + m[2], 0) / rooms.length; if (score > best.score) best = { score, T };
        T = fitPairs(M);
      }
    }
  }
  return best;
}
const AUTO_FLOOR = /^\s*-?\d+\s*(-?\S{0,3}\s*)?(этаж|mərtəbə)\s*$/i;
const AUTO_ROOM = /^\s*(комната|помещение|холл|коридор|санузел|с\/у|туалет|тамбур|лестница|кладовая|техническое помещение|тех\. ?зона)\s*(№\s*)?\d*\s*$/i;
const fileLevel = f => { for (const p of f.photos || []) { const m = /(?:^|[^\d])(-?\d{1,2})\s*[-_ ]?\s*(?:c[iıuü]|й|ой)?\s*(?:m[əe]?rt|этаж)/i.exec(p.name || p.fileName || p.title || ''); if (m) return Number(m[1]); } return null; };
const level3 = f3 => f3.below ? f3.level - 1 : f3.level;
const blank = f => !f.rooms.length && !f.blueprint && !(f.photos || []).length;
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

/** Предлагает, какому 3D-этажу и помещению соответствует внесённое вручную.
 *  force.floors / force.rooms – выбор человека, он важнее подсказки.
 *  Результат: floors {этаж: 3D-этаж | ''}, rooms {помещение: 3D-помещение | ''}, T {этаж: масштаб и сдвиг} */
export function matchModel(proj, data, force = {}) {
  const FF = force.floors || {}, FR = force.rooms || {}, floors = {}, rooms = {}, T = {}, used = new Set();
  const by3 = new Map(data.floors.map(f => [f.id, f])), take = (fl, id) => { floors[fl.id] = id; if (id) used.add(id); };
  for (const f of proj.floors) if (f.src3d) { if (by3.has(f.src3d)) used.add(f.src3d); } else if (f.id in FF) take(f, FF[f.id]);
  const left = () => proj.floors.filter(f => !f.src3d && !(f.id in floors)), free = () => data.floors.filter(f => !used.has(f.id));
  // 1) по планировке, 2) по имени приложенного чертежа, 3) по номеру, 4) пустые этажи – на оставшиеся места
  const S = []; for (const f of left()) for (const q of free()) { const g = register(f.rooms, q.rooms); if (g.score > .3) S.push([g.score + (fileLevel(f) === level3(q) ? .15 : 0), f, q]); }
  S.sort((a, b) => b[0] - a[0]); for (const [, f, q] of S) if (!(f.id in floors) && !used.has(q.id)) take(f, q.id);
  for (const f of left()) { const n = fileLevel(f), q = n !== null && free().find(q => level3(q) === n); if (q) take(f, q.id); }
  for (const f of left()) { const q = free().find(q => level3(q) === Number(f.level)); if (q) take(f, q.id); }
  for (const f of left()) { const q = blank(f) && free()[0]; take(f, q ? q.id : ''); }
  for (const f of proj.floors) {
    const f3 = by3.get(f.src3d || floors[f.id]); if (!f3) continue;
    const manual = f.rooms.filter(r => !r.src3d), linked = new Set(f.rooms.filter(r => r.src3d).map(r => r.src3d.slice(f3.id.length + 1)));
    const free3 = f3.rooms.filter(r => !linked.has(r.id));
    let t = f.src3d && f.o3 ? { s: 1, x: -num(f.o3.x), y: -num(f.o3.y) } : null;
    if (!t) { const g = register(manual, f3.rooms); if (g.score > .3) t = g.T; }
    const byName = manual.map(r => [r, free3.filter(q => same(q.name, r.name))]).filter(x => x[1].length === 1 && manual.filter(r => same(r.name, x[0].name)).length === 1).map(x => [x[0], x[1][0]]);
    if (!t && byName.length) t = fitPairs(byName);
    const picked = manual.filter(r => FR[r.id] && f3.rooms.some(q => q.id === FR[r.id])).map(r => [r, f3.rooms.find(q => q.id === FR[r.id])]);
    if (!t && picked.length) t = fitPairs(picked);
    if (t) {
      T[f.id] = t; const L = [], A = new Set(), B = new Set();
      for (const r of manual) { const b = boxP(r, t); for (const q of free3) { const o = overlap(b, q); if (o.iou > (f.src3d ? .5 : .3)) L.push([o.iou, r, q]); } }
      L.sort((a, b) => b[0] - a[0]); for (const [, r, q] of L) if (!A.has(r) && !B.has(q)) { A.add(r); B.add(q); rooms[r.id] = q.id; }
      for (const [r, q] of byName) if (!A.has(r) && !B.has(q)) { A.add(r); B.add(q); rooms[r.id] = q.id; }
      // пустое помещение целиком внутри 3D-помещения – часть его (например, коридор внутри холла)
      if (!f.src3d) for (const r of manual) if (!A.has(r) && !r.points.length && !(r.photos || []).length && !r.isServerRoom && r.type !== 'server') { const b = boxP(r, t), q = f3.rooms.filter(q => q.area >= areaB(b) * .6 && overlap(b, q).part > .6).sort((x, y) => x.area - y.area)[0]; if (q) rooms[r.id] = q.id; }
    }
    for (const r of manual) { if (r.id in FR && (!FR[r.id] || f3.rooms.some(q => q.id === FR[r.id]))) rooms[r.id] = FR[r.id]; rooms[r.id] ||= ''; }
  }
  return { floors, rooms, T };
}

/** Возвращает копию проекта с перенесёнными данными и сводку. Исходный объект не меняется.
 *  Статусы, фото, заметки, тип кабеля, длины и ручные переименования сохраняются.
 *  map – результат matchModel; без него сопоставление строится автоматически. */
export function planImport(source, data, { uid, purposes, map }) {
  const proj = JSON.parse(JSON.stringify(source)), org = (proj.floors.find(f => f.src3d && f.o3) || {}).o3, first = !org;
  const M = map || matchModel(proj, data);
  const sum = { floorsNew: 0, roomsNew: 0, roomsUpd: 0, roomsLinked: 0, roomsMerged: 0, roomsDel: 0, roomsKept: 0, pointsNew: 0, pointsMoved: 0, pointsSame: 0, pointsLinked: 0, pointsDel: 0, pointsKept: 0, byKind: {}, manualNames: [], keptNames: [], roomless: 0 };
  // общий сдвиг начала координат запоминаем на этажах, чтобы повторный перенос попадал туда же
  // (в корень проекта новое поле добавлять нельзя: правила Firestore пропускают только известные поля)
  let o3 = org;
  if (first) {
    let x = Infinity, y = Infinity;
    for (const f of data.floors) for (const r of f.rooms) { x = Math.min(x, r.box[0]); y = Math.min(y, r.box[1]); }
    o3 = { x: Number.isFinite(x) ? r2(1 - x) : 0, y: Number.isFinite(y) ? r2(1 - y) : 0 };
    if (data.storey > 0) proj.floorHeightM = r2(data.storey);
  }
  const { x: ox, y: oy } = o3;
  const codes = new Set(), taken = new Map();
  for (const f of proj.floors) for (const r of f.rooms) for (const pt of r.points) { codes.add(pt.code); if (pt.src3d) taken.set(pt.src3d, { pt, room: r }); }
  const seenPts = new Set();
  const nextNo = {};
  const freeCode = p => { let n = nextNo[p.id] || 1; while (codes.has(`${p.code}-${String(n).padStart(2, '0')}`)) n++; nextNo[p.id] = n + 1; const c = `${p.code}-${String(n).padStart(2, '0')}`; codes.add(c); return [c, n]; };

  for (const f3 of data.floors) {
    // уровень: 1, 2, 3… вверх, подземные −1, −2…; levelDiff учитывает, что нулевого этажа нет
    const level = level3(f3);
    let fl = proj.floors.find(f => f.src3d === f3.id) || proj.floors.find(f => !f.src3d && M.floors[f.id] === f3.id);
    const link = fl && !fl.src3d;
    if (!fl) { fl = { id: uid(), name: f3.name, level, heightM: f3.height, risers: [], blueprint: null, photos: [], rooms: [] }; proj.floors.push(fl); sum.floorsNew++; }
    else if (link && AUTO_FLOOR.test(fl.name)) fl.name = f3.name;
    else if (fl.name3d && fl.name === fl.name3d) fl.name = f3.name;
    // план этажа впервые ложится на 3D: всё, что на нём есть, пересчитываем в общие координаты
    const t = link && M.T[fl.id];
    if (t) {
      const s = t.s, X = v => r2(num(v) * s + t.x + ox), Y = v => r2(num(v) * s + t.y + oy), at = o => { o.xM = X(o.xM); o.yM = Y(o.yM); };
      for (const r of fl.rooms) {
        for (const pt of r.points) { pt.rx = r2(num(pt.rx) * s); pt.ry = r2(num(pt.ry) * s); (pt.route || []).forEach(at); }
        at(r); r.lengthM = r2(num(r.lengthM) * s); r.widthM = r2(num(r.widthM) * s);
      }
      (fl.risers || []).forEach(at);
      if (proj.serverPoint && proj.serverPoint.floorId === fl.id) at(proj.serverPoint);
      if (fl.blueprint) { at(fl.blueprint); fl.blueprint.pxPerM = Math.round((num(fl.blueprint.pxPerM) || 45) / s * 1000) / 1000; }
    }
    fl.name3d = f3.name; fl.src3d = f3.id; fl.o3 = { x: ox, y: oy }; fl.level = level; fl.heightM = f3.height;
    const seenRooms = new Set();
    for (const r3 of f3.rooms) {
      const src = `${f3.id}:${r3.id}`, mine = fl.rooms.filter(r => !r.src3d && M.rooms[r.id] === r3.id);
      const xM = r2(r3.box[0] + ox), yM = r2(r3.box[1] + oy);
      const geo = { xM, yM, lengthM: r2(r3.box[2] - r3.box[0]), widthM: r2(r3.box[3] - r3.box[1]), heightM: f3.height, areaM2: r3.area, outline: r3.outline.map((v, i) => r2(v - r3.box[i % 2])) };
      let rm = fl.rooms.find(r => r.src3d === src);
      if (rm) {
        sum.roomsUpd++; const dx = num(rm.xM) - geo.xM, dy = num(rm.yM) - geo.yM;
        if (dx || dy) for (const pt of rm.points) { pt.rx = r2(num(pt.rx) + dx); pt.ry = r2(num(pt.ry) + dy); }
        if (rm.name3d !== undefined && rm.name === rm.name3d) rm.name = r3.name;
      } else if (mine.length) { // внесённое вручную: точки остаются на своих местах, меняется только контур
        const A = r => num(r.lengthM) * num(r.widthM); mine.sort((a, b) => Math.abs(A(a) - r3.area) - Math.abs(A(b) - r3.area)); rm = mine.shift(); sum.roomsLinked++;
        for (const pt of rm.points) { pt.rx = r2(num(rm.xM) + num(pt.rx) - xM); pt.ry = r2(num(rm.yM) + num(pt.ry) - yM); }
        if (AUTO_ROOM.test(rm.name)) rm.name = r3.name;
      } else { rm = { id: uid(), name: r3.name, type: roomType(r3.name, r3.open), typeCustom: r3.open ? 'Терраса / снаружи' : '', isServerRoom: false, photos: [], points: [] }; fl.rooms.push(rm); sum.roomsNew++; }
      Object.assign(rm, geo, { src3d: src, name3d: r3.name });
      for (const r of mine) { // остальные части того же помещения вливаются в него
        for (const pt of r.points) { pt.rx = r2(num(r.xM) + num(pt.rx) - xM); pt.ry = r2(num(r.yM) + num(pt.ry) - yM); rm.points.push(pt); }
        rm.photos = [...(rm.photos || []), ...(r.photos || [])]; if (r.isServerRoom || r.type === 'server') rm.isServerRoom = true;
        if (proj.serverPoint && proj.serverPoint.roomId === r.id) proj.serverPoint.roomId = rm.id;
        fl.rooms = fl.rooms.filter(q => q !== r); sum.roomsMerged++;
      }
      seenRooms.add(rm.id);
    }
    const tied = fl.rooms.filter(r => seenRooms.has(r.id));
    // камеры, уже стоящие на плане рядом с такой же из 3D, – это одно и то же устройство
    const near3 = [];
    for (const it of f3.items) if (!taken.has(`${f3.id}:${it.id}`)) for (const r of fl.rooms) for (const pt of r.points) if (!pt.src3d && pt.purpose === it.kind) { const d = Math.hypot(num(r.xM) + num(pt.rx) - it.x - ox, num(r.yM) + num(pt.ry) - it.y - oy); if (d < 1.5) near3.push([d, it, pt, r]); }
    near3.sort((a, b) => a[0] - b[0]);
    const pairs = new Map(); for (const [, it, pt, r] of near3) if (!pairs.has(it.id) && ![...pairs.values()].some(v => v.pt === pt)) pairs.set(it.id, { pt, room: r });
    for (const it of f3.items) {
      const p = purposes.find(x => x.id === it.kind); if (!p) continue;
      const wx = r2(it.x + ox), wy = r2(it.y + oy), src = `${f3.id}:${it.id}`;
      let room = it.room ? tied.find(r => r.src3d === `${f3.id}:${it.room}`) : null;
      if (!room) { let best = Infinity; for (const r of tied) { const d = outlineDist(r, wx, wy); if (d < best) { best = d; room = r; } } }
      if (!room) { sum.roomless++; continue; }
      seenPts.add(src); sum.byKind[p.id] = (sum.byKind[p.id] || 0) + 1;
      const mine = pairs.get(it.id), old = taken.get(src) || mine;
      if (!old) {
        const [code, n] = freeCode(p);
        room.points.push({ id: uid(), code, name: `${p.label} ${n}`, purpose: p.id, purposeCustom: '', cableType: p.defCable, cableTypeCustom: '', lengthM: 0, lengthCm: 0, mountHeightM: r2(it.h), reserveM: proj.defaultReserveM ?? 1.5, rx: r2(wx - room.xM), ry: r2(wy - room.yM), route: [], ortho: true, status: 'planned', note: '', photos: [], src3d: src, s3: { x: wx, y: wy, h: r2(it.h) } });
        sum.pointsNew++; continue;
      }
      const { pt } = old, s = pt.s3 || {}, moved = mine || !near(s.x, wx) || !near(s.y, wy), raised = !mine && !near(s.h, it.h);
      // точка в помещении, которого в 3D нет (например, серверная), остаётся в нём, пока не вышла за его границы
      const own = !old.room.src3d && fl.rooms.includes(old.room);
      if (own && outlineDist(old.room, wx, wy) < .3) room = old.room;
      if (moved) {
        if (old.room !== room) { old.room.points = old.room.points.filter(q => q !== pt); room.points.push(pt); }
        pt.rx = r2(wx - room.xM); pt.ry = r2(wy - room.yM);
      }
      else if (!tied.includes(old.room) && !own) { // помещение исчезло: точка переезжает в новое, оставаясь на месте
        const x = num(old.room.xM) + num(pt.rx), y = num(old.room.yM) + num(pt.ry);
        old.room.points = old.room.points.filter(q => q !== pt); room.points.push(pt); pt.rx = r2(x - room.xM); pt.ry = r2(y - room.yM);
      }
      if (raised) pt.mountHeightM = r2(it.h);
      if (mine) sum.pointsLinked++; else if (moved || raised) sum.pointsMoved++; else sum.pointsSame++;
      pt.src3d = src; pt.s3 = { x: wx, y: wy, h: r2(it.h) };
    }
  }
  // чего в 3D больше нет: пустое убираем, а то, где уже есть работа, оставляем
  for (const fl of proj.floors) {
    const f3 = data.floors.find(f => f.id === fl.src3d);
    const live = new Set(f3 ? f3.rooms.map(r => `${f3.id}:${r.id}`) : []);
    for (const rm of fl.rooms) rm.points = rm.points.filter(pt => {
      if (!pt.src3d || seenPts.has(pt.src3d)) return true;
      if (hasWork(pt)) { sum.pointsKept++; sum.keptNames.push(pt.code || pt.name); return true; }
      sum.pointsDel++; return false;
    });
    fl.rooms = fl.rooms.filter(rm => {
      if (!rm.src3d) { if (f3) sum.manualNames.push(rm.name); return true; }
      if (live.has(rm.src3d)) return true;
      if (rm.points.length || (rm.photos || []).length || rm.isServerRoom) { sum.roomsKept++; return true; }
      sum.roomsDel++; return false;
    });
  }
  proj.floors.sort((a, b) => num(a.level) - num(b.level));
  return { proj, sum };
}

/* ---------- хранилище ---------- */
const img64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8Dwn4EIAAAwfgMBN7eK2gAAAABJRU5ErkJggg==';
export function modelStore(fb, db) {
  const { doc, getDoc, setDoc, deleteDoc, runTransaction } = fb, D = id => doc(db, TM3D_COLLECTION, id), imgId = (pid, f) => `${pid}__img_${f}`;
  const S = {
    async load(pid) {
      const s = await getDoc(D(pid)); if (!s.exists()) return null;
      const m = s.data(), ids = m.order || [];
      const imgs = await Promise.all(ids.map(id => getDoc(D(imgId(pid, id))).then(x => x.exists() ? x.data().data : null)));
      return { rev: m.rev || 0, project: { ...JSON.parse(m.head || '{}'), v: 1, floors: ids.map((id, i) => ({ ...JSON.parse(m.floors[id]), img: imgs[i] || img64 })) } };
    },
    // rev – версия, от которой шли правки: если в базе уже другая, не затираем
    async save(pid, rev, head, floors) {
      const map = {}; let size = head.length * 2;
      for (const f of floors) { map[f.id] = f.json; size += new Blob([f.json]).size; }
      if (size > LIMIT) throw Object.assign(new Error('Модель слишком большая для сохранения'), { code: 'too-large' });
      for (const f of floors) if (f.img) await setDoc(D(imgId(pid, f.id)), { pid, data: f.img, updated: Date.now() });
      let gone = [];
      const next = await runTransaction(db, async tx => {
        const s = await tx.get(D(pid)), cur = s.exists() ? s.data() : null;
        if ((cur?.rev || 0) !== rev) throw Object.assign(new Error('Модель уже изменена в другом окне'), { code: 'conflict' });
        gone = (cur?.order || []).filter(id => !map[id]);
        tx.set(D(pid), { v: 1, rev: rev + 1, head, order: floors.map(f => f.id), floors: map, backups: cur?.backups || [], updated: Date.now() });
        return rev + 1;
      });
      for (const id of gone) deleteDoc(D(imgId(pid, id))).catch(() => {});
      return next;
    },
    async backup(pid, kind, obj) {
      const id = `${pid}__bak_${Date.now()}`, json = JSON.stringify(obj);
      if (new Blob([json]).size > LIMIT) throw Object.assign(new Error('Копия слишком большая'), { code: 'too-large' });
      await setDoc(D(id), { pid, kind, data: json, created: Date.now() });
      await runTransaction(db, async tx => { const s = await tx.get(D(pid)); if (s.exists()) tx.update(D(pid), { backups: [...(s.data().backups || []), id] }); });
      return id;
    },
    async remove(pid) {
      const s = await getDoc(D(pid)); if (!s.exists()) return; const m = s.data();
      for (const id of [...(m.order || []).map(f => imgId(pid, f)), ...(m.backups || []), pid]) await deleteDoc(D(id));
    }
  };
  return S;
}

/* ---------- окно 3D ---------- */
export function open3D({ host, pid, name, store, after, onState, onReady }) {
  const frame = document.createElement('iframe');
  frame.title = '3D-модель'; frame.allow = 'fullscreen'; frame.className = 'm3d-frame'; frame.src = `${TM3D_ORIGIN}/?embed=1`;
  let rev = 0, dead = false, floorsN = 0, req = 0, chain = Promise.resolve(); const waits = new Map();
  const post = m => frame.contentWindow?.postMessage({ tm3d: 1, ...m }, TM3D_ORIGIN);
  const api = { pid, frame, dead: () => dead, count: () => floorsN, canSync: () => !dead && floorsN > 0 && !api.blocked, blocked: '', dirty: false };
  const wait = (key, send, ms) => new Promise((ok, no) => { const t = setTimeout(() => { waits.delete(key); no(new Error('3D не отвечает')); }, ms); waits.set(key, v => { clearTimeout(t); waits.delete(key); ok(v); }); send(); });
  const open = async () => {
    onState('saving', 'Загрузка 3D…');
    try { await after; const m = await store.load(pid); if (dead) return; rev = m ? m.rev : 0; floorsN = m ? m.project.floors.length : 0; api.blocked = ''; post({ type: 'open', project: m && m.project, name, lang: 'ru' }); }
    catch (e) { console.warn(e); api.blocked = 'load'; onState('err', e.code === 'permission-denied' ? 'Нет доступа к 3D' : 'Не удалось загрузить 3D', e); }
  };
  const onMsg = e => {
    if (e.source !== frame.contentWindow || e.origin !== TM3D_ORIGIN || e.data?.tm3d !== 1) return; const d = e.data;
    if (d.type === 'ready') open();
    else if (d.type === 'opened') { onState('ok', d.empty ? 'Модели пока нет' : 'Сохранено'); onReady(api); waits.get('opened')?.(true); }
    else if (d.type === 'save') chain = chain.then(async () => {
      if (api.blocked) return post({ type: 'unsaved' });
      onState('saving', 'Сохранение 3D…');
      try { rev = await store.save(pid, rev, d.head, d.floors); floorsN = d.floors.length; api.dirty = false; post({ type: 'saved', rev: d.rev }); onState('ok', 'Сохранено'); onReady(api); waits.get('saved')?.(true); }
      catch (x) { console.warn(x); if (x.code === 'conflict') api.blocked = 'conflict'; post({ type: 'unsaved' }); onState('err', x.code === 'conflict' ? 'Изменено в другом окне' : '3D не сохранено', x); waits.get('saved')?.(false); }
    });
    else if (d.type === 'dirty') { if (!api.blocked) api.dirty = true; }
    else if (d.type === 'clean') api.dirty = false;
    else if (d.type === 'failed') onState('err', d.stage === 'open' ? 'Модель не открылась' : '3D не сохранено', new Error(d.error));
    else if (d.type === 'exported') waits.get('x' + d.req)?.(d.data);
    else if (d.type === 'flushed') waits.get('flushed')?.(d.pending);
  };
  addEventListener('message', onMsg);
  const retry = () => { if (!dead && !api.blocked) post({ type: 'retry' }); };
  addEventListener('online', retry);
  Object.assign(api, {
    retry, reload: open,
    exportData: () => { const n = ++req; return wait('x' + n, () => post({ type: 'export', req: n }), 20000); },
    async flush() { if (!floorsN && !api.dirty || api.blocked) return; const pending = await wait('flushed', () => post({ type: 'flush' }), 8000).catch(() => false); if (pending) await chain; },
    // готовый файл проекта с 3d.techmaster.az
    async importFile(file) {
      let o; try { o = JSON.parse(await file.text()); } catch { throw new Error('Это не файл проекта 3D'); }
      if (!Array.isArray(o?.floors) || !o.floors.length || o.floors.some(f => !Array.isArray(f.walls) || !/^data:image\//.test(f.img || ''))) throw new Error('Это не файл проекта 3D');
      if (floorsN) { await api.flush(); const cur = await store.load(pid); if (cur) { cur.project.floors = cur.project.floors.map(({ img, ...f }) => f); await store.backup(pid, 'model', cur.project); } }
      await wait('opened', () => post({ type: 'open', project: o, name, lang: 'ru', fresh: true }), 60000);
      const done = wait('saved', () => post({ type: 'retry' }), 60000); // ждём записи в базу
      if (!await done) throw new Error('Модель открылась, но не сохранилась');
    },
    close() { dead = true; removeEventListener('message', onMsg); removeEventListener('online', retry); frame.remove(); }
  });
  host.append(frame);
  return api;
}
