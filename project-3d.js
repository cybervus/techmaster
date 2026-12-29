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

/** Возвращает копию проекта с перенесёнными данными и сводку. Исходный объект не меняется.
 *  Статусы, фото, заметки, тип кабеля, длины и ручные переименования сохраняются. */
export function planImport(source, data, { uid, purposes, cable }) {
  const proj = JSON.parse(JSON.stringify(source)), org = (proj.floors.find(f => f.src3d && f.o3) || {}).o3, first = !org;
  const sum = { floorsNew: 0, roomsNew: 0, roomsUpd: 0, roomsDel: 0, roomsKept: 0, pointsNew: 0, pointsMoved: 0, pointsSame: 0, pointsDel: 0, pointsKept: 0, byKind: {}, manualRooms: 0, keptNames: [], roomless: 0 };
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
    const level = f3.below ? f3.level - 1 : f3.level;
    let fl = proj.floors.find(f => f.src3d === f3.id) || proj.floors.find(f => !f.src3d && Number(f.level) === level);
    if (!fl) { fl = { id: uid(), name: f3.name, level, heightM: f3.height, risers: [], blueprint: null, photos: [], rooms: [] }; proj.floors.push(fl); sum.floorsNew++; }
    else if (!fl.src3d && /^\s*-?\d+\s*(-?\S{0,3}\s*)?(этаж|mərtəbə)\s*$/i.test(fl.name)) fl.name = f3.name;
    else if (fl.name3d && fl.name === fl.name3d) fl.name = f3.name;
    fl.name3d = f3.name; fl.src3d = f3.id; fl.o3 = { x: ox, y: oy }; fl.level = level; fl.heightM = f3.height;
    const seenRooms = new Set();
    for (const r3 of f3.rooms) {
      const src = `${f3.id}:${r3.id}`;
      let rm = fl.rooms.find(r => r.src3d === src) || fl.rooms.find(r => !r.src3d && r.name.trim().toLowerCase() === r3.name.trim().toLowerCase());
      const xM = r2(r3.box[0] + ox), yM = r2(r3.box[1] + oy);
      const geo = { xM, yM, lengthM: r2(r3.box[2] - r3.box[0]), widthM: r2(r3.box[3] - r3.box[1]), heightM: f3.height, areaM2: r3.area, outline: r3.outline.map((v, i) => r2(v - r3.box[i % 2])) };
      if (!rm) { rm = { id: uid(), name: r3.name, src3d: src, type: roomType(r3.name, r3.open), typeCustom: r3.open ? 'Терраса / снаружи' : '', isServerRoom: false, photos: [], points: [] }; fl.rooms.push(rm); sum.roomsNew++; }
      else {
        sum.roomsUpd++;
        const dx = num(rm.xM) - geo.xM, dy = num(rm.yM) - geo.yM;
        if (!rm.src3d) { // помещение было нарисовано вручную и впервые связано с 3D: точки и серверная едут вместе с ним
          for (const pt of rm.points) { pt.rx = r2(Math.max(.1, Math.min(geo.lengthM - .1, num(pt.rx)))); pt.ry = r2(Math.max(.1, Math.min(geo.widthM - .1, num(pt.ry)))); pt.route = []; }
          if (proj.serverPoint && proj.serverPoint.roomId === rm.id) { proj.serverPoint.xM = r2(num(proj.serverPoint.xM) - dx); proj.serverPoint.yM = r2(num(proj.serverPoint.yM) - dy); }
        } else if (dx || dy) for (const pt of rm.points) { pt.rx = r2(num(pt.rx) + dx); pt.ry = r2(num(pt.ry) + dy); }
        if (rm.name3d !== undefined && rm.name === rm.name3d) rm.name = r3.name;
      }
      Object.assign(rm, geo, { src3d: src, name3d: r3.name });
      seenRooms.add(rm.id);
    }
    const tied = fl.rooms.filter(r => seenRooms.has(r.id));
    for (const it of f3.items) {
      const p = purposes.find(x => x.id === it.kind); if (!p) continue;
      const wx = r2(it.x + ox), wy = r2(it.y + oy), src = `${f3.id}:${it.id}`;
      let room = it.room ? tied.find(r => r.src3d === `${f3.id}:${it.room}`) : null;
      if (!room) { let best = Infinity; for (const r of tied) { const d = outlineDist(r, wx, wy); if (d < best) { best = d; room = r; } } }
      if (!room) { sum.roomless++; continue; }
      seenPts.add(src); sum.byKind[p.id] = (sum.byKind[p.id] || 0) + 1;
      const old = taken.get(src);
      if (!old) {
        const [code, n] = freeCode(p);
        room.points.push({ id: uid(), code, name: `${p.label} ${n}`, purpose: p.id, purposeCustom: '', cableType: p.defCable, cableTypeCustom: '', lengthM: 0, lengthCm: 0, mountHeightM: r2(it.h), reserveM: proj.defaultReserveM ?? 1.5, rx: r2(wx - room.xM), ry: r2(wy - room.yM), route: [], ortho: true, status: 'planned', note: '', photos: [], src3d: src, s3: { x: wx, y: wy, h: r2(it.h) } });
        sum.pointsNew++; continue;
      }
      const { pt } = old, s = pt.s3 || {}, moved = !near(s.x, wx) || !near(s.y, wy), raised = !near(s.h, it.h);
      if (moved) {
        if (old.room !== room) { old.room.points = old.room.points.filter(q => q !== pt); room.points.push(pt); }
        pt.rx = r2(wx - room.xM); pt.ry = r2(wy - room.yM);
      }
      else if (!tied.includes(old.room)) { // помещение исчезло: точка переезжает в новое, оставаясь на месте
        const x = num(old.room.xM) + num(pt.rx), y = num(old.room.yM) + num(pt.ry);
        old.room.points = old.room.points.filter(q => q !== pt); room.points.push(pt); pt.rx = r2(x - room.xM); pt.ry = r2(y - room.yM);
      }
      if (raised) pt.mountHeightM = r2(it.h);
      if (moved || raised) sum.pointsMoved++; else sum.pointsSame++;
      pt.s3 = { x: wx, y: wy, h: r2(it.h) };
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
      if (!rm.src3d) { if (f3) sum.manualRooms++; return true; }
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
