// Techmaster IT Solutions — Shared Procedure, Question Schemas, Estimator & Storage Core
// Pure zero-dependency ES module for register.html, shop.html, index.html, client.html, staff.html

export const MASTER_PHONE = '+994774668190';
export const MASTER_PHONE_DISPLAY = '+994 77 466 81 90';

export const OP_CODES = ['50', '51', '55', '99', '70', '77', '10'];
export const OP_NAMES = {
  '50': '050 · Azercell',
  '51': '051 · Azercell',
  '55': '055 · Bakcell',
  '99': '099 · Bakcell',
  '70': '070 · Nar',
  '77': '077 · Nar',
  '10': '010 · Azercell'
};

export const PROC_STAGES = [
  { id: 'request',  icon: 'clipboard', az: 'Müraciət',   ru: 'Заявка',          descAz: 'İlkin sorğu və məlumatların qəbulu',      descRu: 'Первичная заявка и сбор данных' },
  { id: 'inspect',  icon: 'search',    az: 'Baxış',      ru: 'Осмотр',          descAz: 'Obyektə baxış və texniki ölçmə',          descRu: 'Выезд на объект и точный замер' },
  { id: 'estimate', icon: 'calc',      az: 'Smeta',      ru: 'Смета',           descAz: 'Dəqiq smeta və avadanlıq siyahısı',      descRu: 'Точная смета и спецификация' },
  { id: 'advance',  icon: 'wallet',    az: 'Avans',      ru: 'Аванс',           descAz: 'Razılaşma və ilkin ödəniş',               descRu: 'Согласование и авансовый платёж' },
  { id: 'work',     icon: 'wrench',    az: 'İşlər',      ru: 'Работы',          descAz: 'Avadanlığın təchizatı və montajı',        descRu: 'Закупка, монтаж и настройка' },
  { id: 'handover', icon: 'check',     az: 'Təhvil',     ru: 'Приём-сдача',     descAz: 'Sistemin yoxlanılması və təhvili',        descRu: 'Проверка системы и приём-сдача' },
  { id: 'done',     icon: 'done',      az: 'Tamamlandı', ru: 'Расчёт завершён', descAz: 'Yekun hesablaşma və zəmanət',             descRu: 'Окончательный расчёт и гарантия' }
];

export const SHOP_CATS = [
  { id: 'cctv',       tone: 't-red',  hasWiz: true, az: 'Videomüşahidə',                ru: 'Видеонаблюдение',          descAz: 'Kameralar, qeydiyyatçılar, kabel və aksesuarlar',      descRu: 'Камеры, регистраторы, кабель и аксессуары' },
  { id: 'intercom',   tone: 't-warn', hasWiz: true, az: 'Domofonlar',                   ru: 'Домофоны',                 descAz: 'Domofonlar, çağırış panelləri, gözcüklər və kabel',     descRu: 'Домофоны, вызывные панели, глазки и кабель' },
  { id: 'network',    tone: 't-blue', hasWiz: true, az: 'Şəbəkə həlləri',               ru: 'Сетевые решения',          descAz: 'Routerlər, kommutatorlar, Wi-Fi, giriş nöqtələri, kabel', descRu: 'Роутеры, коммутаторы, Wi-Fi, точки доступа, кабель' },
  { id: 'alarm',      tone: 't-red',  hasWiz: true, az: 'Təhlükəsizlik sistemləri',     ru: 'Системы безопасности',     descAz: 'Siqnalizasiya, SKUD, kontroller və kilidlər',           descRu: 'Сигнализации, СКУД, контроллеры и замки' },
  { id: 'smarthome',  tone: 't-ok',   hasWiz: true, az: '«Ağıllı ev» sistemləri',       ru: 'Системы «Умный дом»',      descAz: 'Ağıllı panellər, sensorlar və avtomatika',              descRu: 'Умные панели, датчики, сенсоры и автоматика' },
  { id: 'electrical', tone: 't-warn', hasWiz: true, az: 'Elektrik və işıqlandırma',     ru: 'Электрика и освещение',    descAz: 'Elektrik, avtomatika və LED işıqlandırma',              descRu: 'Электрика, автоматика и LED-освещение' },
  { id: 'monitors',   tone: 't-purp', hasWiz: true, az: 'Monitorlar',                   ru: 'Мониторы',                 descAz: 'Monitorlar, TV, LED ekranlar, videodivar, proyektorlar', descRu: 'Мониторы, ТВ, LED-экраны, видеостены, проекторы' },
  { id: 'ups',        tone: 't-ok',   hasWiz: true, az: 'Batareyalar və UPS',           ru: 'Батареи и UPS',            descAz: 'UPS, akkumulyatorlar və ehtiyat qidalanma',             descRu: 'ИБП, аккумуляторы и резервное питание' },
  { id: 'audio',      tone: 't-purp', hasWiz: true, az: 'Audio sistemlər',              ru: 'Аудиосистемы',             descAz: 'Gücləndiricilər, səsucaldanlar, kabel və aksesuarlar',  descRu: 'Усилители, колонки, кабель и аксессуары' },
  { id: 'racks',      tone: 't-gray', hasWiz: true, az: 'Orqanayzerlər və aksesuarlar', ru: 'Органайзеры и аксессуары', descAz: 'Şkaflar, paylayıcı qutular, rack kabinələr',            descRu: 'Шкафчики, распред. коробки, rack-стойки' },
  { id: 'barriers',   tone: 't-blue', hasWiz: true, az: 'Şlaqbaum və turniketlər',      ru: 'Шлагбаумы и турникеты',    descAz: 'Şlaqbaum, turniket və giriş avtomatikası',              descRu: 'Шлагбаумы, турникеты и автоматика доступа' }
];

export const SHOP_CAT_IDS = SHOP_CATS.map(c => c.id);
export const CAT_IDS = SHOP_CAT_IDS;

export const OBJECT_TYPES = [
  { id: 'flat',       az: 'Mənzil',             ru: 'Квартира' },
  { id: 'house',      az: 'Fərdi ev / bağ',     ru: 'Частный дом / дача' },
  { id: 'office',     az: 'Ofis / mağaza',      ru: 'Офис / магазин' },
  { id: 'enterprise', az: 'Müəssisə / anbar',   ru: 'Предприятие / склад' },
  { id: 'other',      az: 'Digər',              ru: 'Другое' }
];

export const SERVICE_INTENTS = [
  {
    id: 'turnkey',
    az: 'Açar təhvil (avadanlıq + quraşdırma)',
    ru: 'Под ключ (оборудование + монтаж)',
    descAz: 'Avadanlıq seçimi, çatdırılma, montaj və sazlama',
    descRu: 'Подбор оборудования, доставка, монтаж и настройка'
  },
  {
    id: 'buy',
    az: 'Yalnız avadanlıq almaq',
    ru: 'Только покупка оборудования',
    descAz: 'Özünüz və ya ustanızla quraşdırmaq üçün',
    descRu: 'Для самостоятельной установки или своим мастером'
  },
  {
    id: 'inspect',
    az: 'Usta baxışı və dəqiq smeta',
    ru: 'Осмотр мастера и точная смета',
    descAz: 'Obyektə yerində baxış və texniki konsultasiya',
    descRu: 'Выезд специалиста на объект и точный расчёт'
  }
];

export function normalizeShopCat(cat, textHint = '') {
  if (cat && SHOP_CAT_IDS.includes(cat)) return cat;
  const nm = String(textHint || '').toLowerCase();
  if (nm) {
    if (/шлагбаум|турникет|барьер|привод\s*ворот|şlaqbaum|turniket|turnstile|\bbarriers?\b|avtomatik.*darvaz|darvaz.*avtomat|darvaza\s*(?:motor|mühərrik|qolu)|\bgates?\b/.test(nm)) return 'barriers';
    if (/домофон|вызывн|видеоглазок|глазок|domofon|intercom|çağırış|videogözcük|gözcük|peephole|akuvox|ds-kh|ds-kv|ds-kd|ds-kb|ds-kis|\bvto|\bvth|\bdp2c|\bcp4|\be12|\br2[079]|\bc31[357]/.test(nm)) return 'intercom';
    if ((/\bups\b|ибп|аккумуляторн.*батаре|аккумулятор.*(?:12|agm|gel|lifepo4)|бесперебойн|блок питания 12в|akkumulyator|\bagm\b|\blifepo4\b|инвертор|inverter|(?:batarey|battery|аккумулятор).*(?:12|ups|ибп|agm|gel|lifepo4|ah|ач)|(?:ups|ибп|agm|gel|lifepo4).*(?:batarey|battery|аккумулятор)/.test(nm))
        && !/камер|kamera|camera|датчик|sensor|сирена|siren/.test(nm)) return 'ups';
    if (/видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|\bnvr\b|\bdvr\b|\bxvr\b|ds-7[1267]|камер|kamera|camera|bullet|turret|dome|colorvu|acusense|turbo hd|wizsense|tioc|colorhunter|wd purple|skyhawk|sərt\s*disk|ж[её]стк\S*\s+диск|солнечная панель/.test(nm)
        && !/монтажная коробка|распаечная коробка|montaj\s*qut|paylayıcı\s*qut|кронштейн|kronşteyn|bracket|шввп|кабель питания|qida\s*kabel|коммутатор|kommutator|switch|кабель-?канал|kabel\s*kanal|гофра|qofra/.test(nm)) return 'cctv';
    if (/сигнализац|siqnalizasiya|ajax|ax pro|скуд|skud|электромагнитн|электромеханическ|замок|kilid|контроллер доступ|считывател|кнопка выхода|брелок|сирена|sirena|\bsiren\b|kontroller|controller|oxuyucu|reader|detektor|detector|hərəkət\s*sensor|açılma\s*sensor|motion\s*sensor|ds-k1|ds-pwa|motionprotect|doorprotect|streetsiren|homesiren|spacecontrol/.test(nm)) return 'alarm';
    if (/монитор|monitor|телевизор|televizor|(?:^|[^a-zа-яёəöüşçğı0-9])тв(?=$|[^a-zа-яёəöüşçğı0-9])|\btv\b|видеостен|videodivar|video\s*wall|проектор|proyektor|projector|дисплей|display|ekran/.test(nm)
        && !/кронштейн|kronşteyn|bracket|кабель|kabel|cable/.test(nm)) return 'monitors';
    if (/колонк|усилител|аудиосистем|динамик|ресивер|сабвуфер|громкоговорител|gücləndirici|səsucaldan|mikşer|mixer|amplifier|speaker|sabvufer|subwoofer/.test(nm)
        && !/wi-?fi|gsm|siqnal|сигнал/.test(nm)) return 'audio';
    if (/умный дом|ağıllı ev|умн(ое|ая|ый)\s|ağıllı\s*(?:rele|açar|şlüz|ev|panel)|zigbee|tuya|aqara|датчик протечк|датчик дыма|su\s*sızma|tüstü\s*sensor|термостат|şlüz|\bgateway\b|\brelay\b/.test(nm) || cat === 'smarthome') return 'smarthome';
    if (/автоматическ.*выключат|avtomat(?:ik)?\s+açar|avtomat(?!ik)|(?:^|[^a-zа-яёəöüşçğı0-9])(?:узо|uzo)(?=$|[^a-zа-яёəöüşçğı0-9])|дифавтомат|difavtomat|реле напряж|gərginlik\s*relesi|электрическ.*щит|elektrik\s*şit|щиток|(?:^|[^a-zа-яёəöüşçğı0-9])şit(?:i|lər)?(?=$|[^a-zа-яёəöüşçğı0-9])|розетк.*220|220.*rozetk|rozetk.*220|блок розеток|\bpdu\b|светильн|çıraq|освещ|силовой кабель|nym|ввгнг|шввп|zubr|elektrik/.test(nm)) return 'electrical';
    if (/телекоммуникационн.*шкаф|серверн.*шкаф|telekommunikasiya\s*şkaf|\brack\b|стойк|dayaq|монтажн.*коробк|распаечн.*коробк|распред.*коробк|montaj\s*qut|paylayıcı\s*qut|junction\s*box|mounting\s*box|кронштейн|kronşteyn|bracket|патч-?панел|patch-?panel|органайзер|orqanayzer|кабель-?канал|kabel\s*kanal|гофра|qofra|ds-1280|ds-1273|pfa13|şkaf|qutu/.test(nm)) return 'racks';
    if (cat === 'network' || /роутер|маршрутизатор|marşrutlaşdırıcı|\brouter\b|коммутатор|kommutator|switch|poe|точк.*доступ|giriş\s*nöqtə|access\s*point|wi-fi|wifi|mesh|unifi|mikrotik|cudy|keenetic|tp-link|teltonika|starlink|utp|ftp|sftp|патч-?корд|patch-?kord|patch-?cord|коннектор.*rj45|интернет-розетк|rozetka|şəbəkə/.test(nm)) return 'network';
  }
  if (cat === 'network') return 'network';
  if (cat === 'security') return 'cctv';
  if (cat === 'access') return 'alarm';
  if (cat === 'smarthome') return 'smarthome';
  if (cat === 'av') return 'monitors';
  if (cat === 'cable') return 'racks';
  if (cat === 'other') return 'other';
  return 'other';
}

/* CCTV Math Helpers */
export function wizCamCount(ans = {}) {
  const c = typeof ans === 'string' ? ans : ans.cams;
  switch (c) {
    case '1-4': return 4;
    case '4-8': return 8;
    case '8-16': return 16;
    case '16-32': return 32;
    case '32-64': return 64;
    case '64+': {
      const n = Math.round(Number(ans && ans.camsCustom));
      return Number.isFinite(n) && n > 0 ? n : 64;
    }
    default: return 4;
  }
}

export function wizNvrChannels(ans = {}) {
  const n = wizCamCount(ans);
  if (n <= 4) return 4;
  if (n <= 8) return 8;
  if (n <= 16) return 16;
  if (n <= 32) return 32;
  if (n <= 64) return 64;
  return Math.ceil(n / 64) * 64;
}

export function wizMpNum(ans = {}) {
  const m = typeof ans === 'string' ? ans : ans.mp;
  if (m === '1') return 1;
  if (m === '2') return 2;
  if (m === '4') return 4;
  if (m === '5') return 5;
  if (m === '6') return 6;
  if (m === '8+') return 8;
  return 4;
}

export function calcArchiveDays(tb, camsArg = 4, mpArg = 4) {
  const cams = typeof camsArg === 'object' && camsArg !== null ? wizCamCount(camsArg) : (Number(camsArg) || 4);
  const mp = typeof camsArg === 'object' && camsArg !== null ? wizMpNum(camsArg) : (Number(mpArg) || 4);
  const gbPerDayMap = { 1: 7.5, 2: 13, 4: 22, 5: 26, 6: 30, 8: 41 };
  const perCam = gbPerDayMap[mp] || 22;
  const usableGb = (Number(tb) || 0) * 930;
  return Math.floor(usableGb / (cams * perCam));
}

function daysLabel(d, lang) {
  if (lang === 'ru') return d >= 1 ? `~${d} дн.` : '< 1 дн.';
  return d >= 1 ? `~${d} gün` : '< 1 gün';
}

/* Declarative Bilingual Schemas for all 11 categories */
export const WIZ_SCHEMAS = {
  cctv: [
    {
      k: 'obj', ico: 'home', cols2: true,
      ru: {
        t: 'Куда требуется установить камеры?',
        h: 'От типа объекта зависит тип корпуса камер и средний расход кабеля.',
        sum: 'Объект',
        ph: 'Например, автомойка, магазин, кафе…',
        opts: [
          ['house', 'Частный дом + территория', 'Улица + периметр, защита IP67'],
          ['apt', 'Квартира', 'Внутренние компактные камеры'],
          ['office', 'Офис', 'Контроль помещений и входа'],
          ['enterprise', 'Предприятие / склад', 'Большая площадь и периметр'],
          ['transport', 'Транспорт', 'Спец. мобильные камеры'],
          ['other', 'Другое', 'Указать вручную']
        ]
      },
      az: {
        t: 'Kameralar harada quraşdırılacaq?',
        h: 'Obyektin növündən kamera korpusu və orta kabel sərfi asılıdır.',
        sum: 'Obyekt',
        ph: 'Məsələn, avtoyuma, mağaza, kafe…',
        opts: [
          ['house', 'Fərdi ev + həyət', 'Çöl + perimetr, IP67 qoruma'],
          ['apt', 'Mənzil', 'Daxili kompakt kameralar'],
          ['office', 'Ofis', 'Otaqların və girişin nəzarəti'],
          ['enterprise', 'Müəssisə / anbar', 'Geniş sahə və perimetr'],
          ['transport', 'Nəqliyyat', 'Xüsusi mobil kameralar'],
          ['other', 'Digər', 'Əl ilə qeyd et']
        ]
      }
    },
    {
      k: 'cams', ico: 'cam', cols2: true, isNumOther: true, otherKey: 'camsCustom',
      ru: {
        t: 'Сколько камер вы планируете установить?',
        h: 'По количеству камер мы определим подходящий регистратор и число портов.',
        sum: 'Камеры',
        ph: 'Введите точное количество камер, например 80',
        opts: [
          ['1-4', '1–4 камеры', '', 'Рег. 4 кан.'],
          ['4-8', '4–8 камер', '', 'Рег. 8 кан.'],
          ['8-16', '8–16 камер', '', 'Рег. 16 кан.'],
          ['16-32', '16–32 камеры', '', 'Рег. 32 кан.'],
          ['32-64', '32–64 камеры', '', 'Рег. 64 кан.'],
          ['64+', '64+ (указать вручную)', '', 'Другое']
        ]
      },
      az: {
        t: 'Neçə kamera quraşdırmağı planlaşdırırsınız?',
        h: 'Kamera sayına görə uyğun qeydiyyatçı və port sayı müəyyən edilir.',
        sum: 'Kameralar',
        ph: 'Dəqiq kamera sayını yazın, məsələn 80',
        opts: [
          ['1-4', '1–4 kamera', '', '4 kanallı'],
          ['4-8', '4–8 kamera', '', '8 kanallı'],
          ['8-16', '8–16 kamera', '', '16 kanallı'],
          ['16-32', '16–32 kamera', '', '32 kanallı'],
          ['32-64', '32–64 kamera', '', '64 kanallı'],
          ['64+', '64+ (əl ilə daxil et)', '', 'Digər']
        ]
      }
    },
    {
      k: 'sys', ico: 'signal',
      ru: {
        t: 'Какую систему видеонаблюдения вы выбираете?',
        h: 'От типа системы зависят кабель, питание и коммутационное оборудование.',
        sum: 'Система',
        opts: [
          ['ip', 'IP-видеонаблюдение (цифровое)', 'Кабель UTP + PoE, высокая чёткость и аналитика', 'Рекомендуем'],
          ['analog', 'Аналоговое (HD-TVI / CVI)', 'Коаксиальный кабель + питание 12В, бюджетное решение'],
          ['unsure', 'Не знаю — подскажите при осмотре', 'Рассчитаем универсальный вариант (IP)']
        ]
      },
      az: {
        t: 'Hansı videomüşahidə sistemini seçirsiniz?',
        h: 'Sistem növündən kabel, qidalanma və şəbəkə avadanlığı asılıdır.',
        sum: 'Sistem',
        opts: [
          ['ip', 'IP videomüşahidə (rəqəmsal)', 'UTP kabel + PoE, yüksək keyfiyyət və analitika', 'Tövsiyə'],
          ['analog', 'Analoq (HD-TVI / CVI)', 'Koaksial kabel + 12V qidalanma, sərfəli həll'],
          ['unsure', 'Bilmirəm — baxış zamanı məsləhət verin', 'Universal variant (IP) hesablanacaq']
        ]
      }
    },
    {
      k: 'mp', ico: 'focus', cols2: true,
      ru: {
        t: 'Какое разрешение камер (МП) вы хотите?',
        h: 'Чем выше мегапиксели, тем лучше детализация лиц и номеров.',
        sum: 'Разрешение',
        note: 'При осмотре объекта специалист поможет точно определить нужное разрешение для каждой зоны.',
        opts: [
          ['1', '1 МП (HD 720p)', 'Базовый обзор'],
          ['2', '2 МП (Full HD 1080p)', 'Стандарт для помещений'],
          ['4', '4 МП (2K)', 'Оптимально для дома и офиса', 'Популярный'],
          ['5', '5 МП', 'Повышенная чёткость'],
          ['6', '6 МП', 'Высокая детализация'],
          ['8+', '8+ МП (4K)', 'Максимальная детализация, номера авто'],
          ['specialist', 'Определить при осмотре специалиста', 'Подберём под каждую зону отдельно']
        ]
      },
      az: {
        t: 'Kameraların keyfiyyəti (MP) neçə olsun?',
        h: 'Meqapiksel yüksək olduqca üzlər və nömrələr daha aydın görünür.',
        sum: 'Keyfiyyət',
        note: 'Obyektə baxış zamanı mütəxəssis hər zona üçün dəqiq tələbatı müəyyən edəcək.',
        opts: [
          ['1', '1 MP (HD 720p)', 'Əsas görüntü'],
          ['2', '2 MP (Full HD 1080p)', 'Daxili məkanlar üçün standart'],
          ['4', '4 MP (2K)', 'Ev və ofis üçün optimal', 'Populyar'],
          ['5', '5 MP', 'Yüksək aydınlıq'],
          ['6', '6 MP', 'Güclü detallıq'],
          ['8+', '8+ MP (4K)', 'Maksimal detallıq, avtomobil nömrələri'],
          ['specialist', 'Mütəxəssis baxışında müəyyən edilsin', 'Hər zona üçün ayrıca seçəcəyik']
        ]
      }
    },
    {
      k: 'arch', ico: 'hdd', cols2: true,
      buildOpts(ans, lang) {
        const cams = wizCamCount(ans);
        const mp = wizMpNum(ans);
        const isRu = lang === 'ru';
        const tbs = [1, 2, 4, 6, 8, 16];
        const opts = tbs.map(tb => {
          const days = calcArchiveDays(tb, cams, mp);
          const tbLbl = tb <= 8 ? `${tb} ${isRu ? 'ТБ' : 'TB'}` : `16 ${isRu ? 'ТБ' : 'TB'} (2 × 8 ${isRu ? 'ТБ' : 'TB'})`;
          const sub = tb <= 2 ? 'WD Purple / SkyHawk' : (isRu ? 'Увеличенный архив' : 'Genişləndirilmiş arxiv');
          return [String(tb), tbLbl, sub, daysLabel(days, lang)];
        });
        opts.push(['other', isRu ? 'Другое (указать желаемые дни / объём)' : 'Digər (gün / həcm əl ilə qeyd et)', '']);
        return opts;
      },
      buildNote(ans, lang) {
        const cams = wizCamCount(ans);
        const mp = wizMpNum(ans);
        return lang === 'ru'
          ? `Подсказка рассчитана для ${cams} камер (${mp} МП, запись 24/7 H.265). При записи по движению архив хранится в 1.5–2 раза дольше.`
          : `Hesablama ${cams} kamera (${mp} MP, 24/7 H.265) üçün təxmini göstərilib. Hərəkətə görə çəkilişdə arxiv 1.5–2 dəfə uzun saxlanılır.`;
      },
      ru: {
        t: 'Какой объём архива записи вам нужен?',
        h: 'Справа показана ориентировочная длительность хранения для ваших камер.',
        sum: 'Архив',
        ph: 'Например, нужно хранение ровно 60 дней',
        opts: [
          ['1', '1 ТБ', 'WD Purple / SkyHawk', '~10 дн.'],
          ['2', '2 ТБ', 'WD Purple / SkyHawk', '~21 дн.'],
          ['4', '4 ТБ', 'Увеличенный архив', '~42 дн.'],
          ['6', '6 ТБ', 'Увеличенный архив', '~63 дн.'],
          ['8', '8 ТБ', 'Увеличенный архив', '~84 дн.'],
          ['16', '16 ТБ (2 × 8 ТБ)', 'Увеличенный архив', '~169 дн.'],
          ['other', 'Другое (указать желаемые дни / объём)', '']
        ]
      },
      az: {
        t: 'Arxiv yaddaşı nə qədər lazımdır?',
        h: 'Sağda seçdiyiniz kameralar üçün təxmini saxlama müddəti göstərilib.',
        sum: 'Arxiv',
        ph: 'Məsələn, dəqiq 60 gün arxiv lazımdır',
        opts: [
          ['1', '1 TB', 'WD Purple / SkyHawk', '~10 gün'],
          ['2', '2 TB', 'WD Purple / SkyHawk', '~21 gün'],
          ['4', '4 TB', 'Genişləndirilmiş arxiv', '~42 gün'],
          ['6', '6 TB', 'Genişləndirilmiş arxiv', '~63 gün'],
          ['8', '8 TB', 'Genişləndirilmiş arxiv', '~84 gün'],
          ['16', '16 TB (2 × 8 TB)', 'Genişləndirilmiş arxiv', '~169 gün'],
          ['other', 'Digər (gün / həcm əl ilə qeyd et)', '']
        ]
      }
    },
    {
      k: 'cab', ico: 'cable',
      ru: {
        t: 'Проведены ли кабели к точкам установки камер?',
        h: 'От этого зависит, нужно ли включать в расчёт кабель и монтаж линий.',
        sum: 'Кабели',
        ph: 'Например, объект на этапе ремонта…',
        opts: [
          ['turnkey', 'Нет — спроектировать и проложить с нуля «под ключ»', 'Включим средний расчёт кабеля и монтажных расходников'],
          ['partial', 'Проведены частично', 'Включим половину расчётного кабеля на дотяжку'],
          ['done', 'Да, кабели уже проведены к точкам', 'Кабель не добавляем — только коробки и разъёмы'],
          ['other', 'Другое', 'Указать вручную']
        ]
      },
      az: {
        t: 'Kamera nöqtələrinə kabellər çəkilibmi?',
        h: 'Bundan kabel və montaj xərcinin hesablamaya daxil edilməsi asılıdır.',
        sum: 'Kabel',
        ph: 'Məsələn, obyekt təmir mərhələsindədir…',
        opts: [
          ['turnkey', 'Xeyr — sıfırdan «açar təhvil» layihələndirib çəkmək lazımdır', 'Orta kabel sərfi və materiallar əlavə ediləcək'],
          ['partial', 'Qismən çəkilib', 'Hesablanmış kabelin yarısı əlavə ediləcək'],
          ['done', 'Bəli, kabellər artıq çəkilib', 'Kabel əlavə edilmir — yalnız qutu və başlıqlar'],
          ['other', 'Digər', 'Əl ilə qeyd et']
        ]
      }
    },
    {
      k: 'brand', ico: 'shield', cols2: true,
      ru: {
        t: 'Какой бренд оборудования вы предпочитаете?',
        h: 'Покажем в первую очередь модели выбранного производителя.',
        sum: 'Бренд',
        ph: 'Введите желаемый бренд…',
        opts: [
          ['Hikvision', 'Hikvision', 'Мировой лидер, приложение Hik-Connect', 'Топ'],
          ['Dahua', 'Dahua', 'Надёжная альтернатива, DMSS'],
          ['EZVIZ', 'EZVIZ', 'Удобные решения для дома и квартиры'],
          ['Uniview', 'Uniview', 'Профессиональные IP-системы'],
          ['any', 'Любой — по рекомендации мастера', 'Покажем лучшие модели всех брендов'],
          ['other', 'Другое', 'Указать свой бренд']
        ]
      },
      az: {
        t: 'Hansı brendə üstünlük verirsiniz?',
        h: 'İlk növbədə seçdiyiniz istehsalçının modelləri göstəriləcək.',
        sum: 'Brend',
        ph: 'İstədiyiniz brendi yazın…',
        opts: [
          ['Hikvision', 'Hikvision', 'Dünya lideri, Hik-Connect tətbiqi', 'Top'],
          ['Dahua', 'Dahua', 'Etibarlı alternativ, DMSS'],
          ['EZVIZ', 'EZVIZ', 'Ev və mənzil üçün rahat həllər'],
          ['Uniview', 'Uniview', 'Peşəkar IP sistemlər'],
          ['any', 'Fərqi yoxdur — ustanın tövsiyəsi ilə', 'Bütün brendlərin ən yaxşı modelləri'],
          ['other', 'Digər', 'Öz brendinizi yazın']
        ]
      }
    }
  ],
  intercom: [
    { k: 'obj', ico: 'home', cols2: true,
      ru: { t: 'Куда устанавливается домофон?', h: 'От объекта зависят влагозащита панели и схема подключения.', sum: 'Объект', ph: 'Например, ворота склада…',
        opts: [['house','Частный дом / калитка','Уличная панель IP65 + открытие замка'],['apt','Квартира','Домофон у двери или в подъезд'],['office','Офис / ресепшн','Контроль входа сотрудников и гостей'],['multi','Многоквартирный подъезд','Многоабонентская система'],['other','Другое','Указать вручную']] },
      az: { t: 'Domofon harada quraşdırılacaq?', h: 'Obyektdən çağırış panelinin qoruması və qoşulma sxemi asılıdır.', sum: 'Obyekt', ph: 'Məsələn, anbar qapısı…',
        opts: [['house','Fərdi ev / həyət qapısı','Çöl paneli IP65 + kilid açma'],['apt','Mənzil','Qapı önü və ya blok girişi'],['office','Ofis / resepşn','İşçilərin və qonaqların girişi'],['multi','Çoxmənzilli bina','Çoxabonentli sistem'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'cfg', ico: 'intercom', cols2: true,
      ru: { t: 'Сколько мониторов и вызывных панелей нужно?', h: 'Определим базовую комплектацию системы.', sum: 'Комплект', ph: 'Например, 2 калитки и 4 экрана',
        opts: [['1_1','1 панель + 1 монитор','Классический комплект','Популярный'],['1_2','1 панель + 2–3 монитора','Для дома в 2–3 этажа'],['2_1','2 панели + 1–2 монитора','Два входа / калитка + дверь'],['peep','Умный видеоглазок','Вместо обычного дверного глазка'],['other','Другое','Указать вручную']] },
      az: { t: 'Neçə monitor və çağırış paneli lazımdır?', h: 'Sistemin əsas komplektasiyasını müəyyən edək.', sum: 'Dəst', ph: 'Məsələn, 2 qapı və 4 ekran',
        opts: [['1_1','1 panel + 1 monitor','Klassik dəst','Populyar'],['1_2','1 panel + 2–3 monitor','2–3 mərtəbəli ev üçün'],['2_1','2 panel + 1–2 monitor','İki giriş üçün'],['peep','Ağıllı videogözcük','Adi qapı gözcüyü əvəzinə'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'sys', ico: 'signal',
      ru: { t: 'Тип подключения и управление со смартфона', h: 'IP-домофон позволяет отвечать и открывать дверь с телефона.', sum: 'Тип',
        opts: [['ip','IP-домофон (Wi-Fi / PoE + приложение)','Звонок и открытие со смартфона','Рекомендуем'],['analog','Аналоговый видеодомофон (4-проводной)','Простое и бюджетное решение'],['unsure','Не знаю — подскажите при осмотре','Подберём оптимальный вариант']] },
      az: { t: 'Qoşulma növü və telefondan idarəetmə', h: 'IP domofon telefonla cavab verməyə və qapını açmağa imkan verir.', sum: 'Növ',
        opts: [['ip','IP domofon (Wi-Fi / PoE + tətbiq)','Zəng və qapı açma telefondan','Tövsiyə'],['analog','Analoq videodomofon (4 naqilli)','Sadə və sərfəli həll'],['unsure','Bilmirəm — baxış zamanı məsləhət verin','Optimal variant seçək']] } },
    { k: 'lock', ico: 'cable',
      ru: { t: 'Нужен ли электрозамок и прокладка кабеля?', h: 'Сразу включим замок, блок питания и кабель в расчёт.', sum: 'Замок / кабель', ph: 'Опишите текущую ситуацию…',
        opts: [['lock_cab','Нужен электрозамок + кабель «под ключ»','Полный комплект с монтажом'],['cab_only','Замок не нужен — только кабель и монтаж','Только вызов и просмотр'],['ready','Замок и кабели уже установлены','Нужен только сам домофон'],['other','Другое','Указать вручную']] },
      az: { t: 'Elektron kilid və kabel çəkilişi lazımdırmı?', h: 'Kilid, qida bloku və kabeli hesablamaya daxil edək.', sum: 'Kilid / kabel', ph: 'Hazırkı vəziyyəti qeyd edin…',
        opts: [['lock_cab','Elektron kilid + kabel «açar təhvil»','Tam montaj dəsti'],['cab_only','Kilid lazım deyil — yalnız kabel və montaj','Yalnız zəng və görüntü'],['ready','Kilid və kabellər artıq hazırdır','Yalnız domofon lazımdır'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Покажем в первую очередь модели выбранного бренда.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Hikvision','Hikvision','Работает в приложении Hik-Connect','Топ'],['Dahua','Dahua','Надёжные IP-комплекты, DMSS'],['EZVIZ','EZVIZ','Умные Wi-Fi домофоны и глазки'],['any','Любой (рекомендация мастера)','Подберём лучший по бюджету'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Seçdiyiniz brendin modellərini göstərəcəyik.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Hikvision','Hikvision','Hik-Connect tətbiqi ilə işləyir','Top'],['Dahua','Dahua','Etibarlı IP dəstlər, DMSS'],['EZVIZ','EZVIZ','Ağıllı Wi-Fi domofon və gözcüklər'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Büdcəyə ən uyğun variant'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  network: [
    { k: 'obj', ico: 'home', cols2: true,
      ru: { t: 'На каком объекте нужна сеть?', h: 'От стен и планировки зависит выбор роутера и точек доступа.', sum: 'Объект', ph: 'Например, фитнес-зал…',
        opts: [['apt','Квартира','Стабильный Wi-Fi во всех комнатах'],['house','Частный дом (2+ этажа / двор)','Бесшовный роуминг + улица'],['office','Офис','Много устройств, VPN, стабильность'],['horeca','Кафе / ресторан / отель','Гостевой Wi-Fi + кассы'],['warehouse','Склад / предприятие','Большая площадь и линии связи'],['other','Другое','Указать вручную']] },
      az: { t: 'Şəbəkə hansı obyekt üçün lazımdır?', h: 'Divarlar və planlamadan router və Wi-Fi nöqtələri asılıdır.', sum: 'Obyekt', ph: 'Məsələn, fitnes zalı…',
        opts: [['apt','Mənzil','Bütün otaqlarda stabil Wi-Fi'],['house','Fərdi ev (2+ mərtəbə / həyət)','Kəsintisiz Wi-Fi + həyət'],['office','Ofis','Çoxlu cihaz, VPN, stabillik'],['horeca','Kafe / restoran / otel','Qonaq Wi-Fi + kassa'],['warehouse','Anbar / müəssisə','Geniş ərazi və xətlər'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'area', ico: 'wifi', cols2: true,
      ru: { t: 'Примерная площадь покрытия', h: 'Рассчитаем нужное количество Wi-Fi точек доступа.', sum: 'Площадь', ph: 'Укажите площадь и этажность…',
        opts: [['s','До 80 м²','1 роутер / 1 точка доступа','1 точка'],['m','80–150 м²','1–2 точки доступа / Mesh','2 точки'],['l','150–300 м²','Дом 2–3 этажа / средний офис','3–4 точки'],['xl','300+ м²','Большой объект / территория','5+ точек'],['other','Другое','Указать вручную']] },
      az: { t: 'Təxmini əhatə sahəsi', h: 'Lazım olan Wi-Fi giriş nöqtələrinin sayını hesablayaq.', sum: 'Sahə', ph: 'Sahəni və mərtəbə sayını yazın…',
        opts: [['s','80 m²-ə qədər','1 router / 1 giriş nöqtəsi','1 nöqtə'],['m','80–150 m²','1–2 giriş nöqtəsi / Mesh','2 nöqtə'],['l','150–300 m²','2–3 mərtəbəli ev / ofis','3–4 nöqtə'],['xl','300+ m²','Böyük obyekt / ərazi','5+ nöqtə'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'task', ico: 'signal',
      ru: { t: 'Что именно требуется организовать?', h: 'Определим нужен ли PoE-коммутатор, роутер или 4G/Starlink.', sum: 'Задача', ph: 'Опишите задачу…',
        opts: [['combo','Комплекс: Wi-Fi + проводная сеть LAN «под ключ»','Роутер, PoE-коммутатор, точки и розетки','Популярный'],['wifi','Бесшовный Wi-Fi (Mesh / точки доступа)','Убрать «мёртвые зоны» без обрывов'],['lan','Проводная сеть LAN (коммутатор + розетки)','Для ПК, ТВ, камер, серверов'],['lte','Мобильный 4G/5G интернет или Starlink','Для дачи / без оптики'],['other','Другое','Указать вручную']] },
      az: { t: 'Dəqiq nə təşkil etmək lazımdır?', h: 'PoE kommutator, router və ya 4G/Starlink ehtiyacını müəyyən edək.', sum: 'Məqsəd', ph: 'Tələbi yazın…',
        opts: [['combo','Kompleks: Wi-Fi + kabelli LAN «açar təhvil»','Router, PoE kommutator, nöqtələr, rozetkalar','Populyar'],['wifi','Kəsintisiz Wi-Fi (Mesh / giriş nöqtələri)','Ölü zonaları aradan qaldırmaq'],['lan','Kabelli LAN şəbəkəsi (kommutator + rozetkalar)','PC, TV, kamera və serverlər üçün'],['lte','Mobil 4G/5G internet və ya Starlink','Bağ evi / optikasız ərazi üçün'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'cab', ico: 'cable',
      ru: { t: 'Проложены ли сетевые кабели (UTP)?', h: 'Поймём, включать ли кабель Cat6 и розетки в расчёт.', sum: 'Кабели', ph: 'Уточните состояние кабелей…',
        opts: [['turnkey','Нет — проложить с нуля «под ключ»','Включим расчёт кабеля Cat6 и розеток'],['partial','Частично проложены','Нужно дотянуть часть линий'],['done','Да, кабели уже выведены в щиток/стойку','Только оборудование и обжим RJ-45'],['other','Другое','Указать вручную']] },
      az: { t: 'Şəbəkə kabelləri (UTP) çəkilibmi?', h: 'Cat6 kabel və rozetkaların əlavə olunacağını müəyyən edək.', sum: 'Kabellər', ph: 'Kabel vəziyyətini yazın…',
        opts: [['turnkey','Xeyr — sıfırdan «açar təhvil» çəkmək lazımdır','Cat6 kabel və rozetkalar hesablanacaq'],['partial','Qismən çəkilib','Bəzi xətləri əlavə çəkmək lazımdır'],['done','Bəli, kabellər artıq şkafa/şitə çıxarılıb','Yalnız avadanlıq və RJ-45 montajı'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Отфильтруем каталог по вашему выбору.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Ubiquiti','Ubiquiti (UniFi)','Премиум Wi-Fi для домов и офисов','Топ'],['MikroTik','MikroTik','Мощная маршрутизация и VPN'],['Keenetic','Keenetic','Стабильный Wi-Fi и Mesh для дома'],['TP-Link','TP-Link / Omada','Популярное и надёжное решение'],['Cudy','Cudy','Отличное соотношение цена/скорость'],['any','Любой (рекомендация мастера)','Подберём оптимально под задачу'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Kataloqu seçiminizə uyğun göstərək.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Ubiquiti','Ubiquiti (UniFi)','Ev və ofislər üçün premium Wi-Fi','Top'],['MikroTik','MikroTik','Güclü marşrutlaşdırma və VPN'],['Keenetic','Keenetic','Ev üçün stabil Wi-Fi və Mesh'],['TP-Link','TP-Link / Omada','Populyar və etibarlı həll'],['Cudy','Cudy','Qiymət və sürət balansı'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Optimal seçim edək'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  alarm: [
    { k: 'obj', ico: 'home', cols2: true,
      ru: { t: 'Какой объект нужно защитить?', h: 'Подберём нужные типы датчиков и сирен.', sum: 'Объект', ph: 'Например, аптека, гараж…',
        opts: [['apt','Квартира','Дверь, движение, защита от протечки'],['house','Частный дом / дача','Внутренний и уличный периметр'],['office','Офис / магазин','Охрана + контроль входа сотрудников'],['warehouse','Склад / предприятие','Много зон и контроль доступа'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı obyekti qorumaq lazımdır?', h: 'Uyğun sensor və sirena növlərini seçək.', sum: 'Obyekt', ph: 'Məsələn, aptek, qaraj…',
        opts: [['apt','Mənzil','Qapı, hərəkət, su sızmasına qarşı'],['house','Fərdi ev / bağ','Daxili və çöl perimetr'],['office','Ofis / mağaza','Mühafizə + girişə nəzarət'],['warehouse','Anbar / müəssisə','Çoxlu zona və SKUD'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'task', ico: 'lock',
      ru: { t: 'Какая система безопасности нужна?', h: 'Можно выбрать сигнализацию, СКУД или всё вместе.', sum: 'Задача', ph: 'Опишите задачу…',
        opts: [['alarm','Охранная сигнализация (датчики + сирена + телефон)','Уведомления на смартфон и охрану','Популярный'],['skud','СКУД — контроль доступа (карты / отпечаток / лица)','Терминалы, замки, учёт времени'],['leak','Защита от протечки воды / дыма / газа','Умные датчики + перекрытие крана'],['combo','Комплекс: сигнализация + СКУД','Полная безопасность объекта'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı təhlükəsizlik sistemi lazımdır?', h: 'Siqnalizasiya, SKUD və ya kompleks seçə bilərsiniz.', sum: 'Sistem', ph: 'Tələbi yazın…',
        opts: [['alarm','Mühafizə siqnalizasiyası (sensor + sirena + telefon)','Telefona bildiriş və mühafizə','Populyar'],['skud','SKUD — girişə nəzarət (kart / barmaq izi / üz)','Terminallar, kilidlər, vaxt uçotu'],['leak','Su sızması / tüstü / qaz mühafizəsi','Ağıllı sensorlar + klapan'],['combo','Kompleks: siqnalizasiya + SKUD','Tam təhlükəsizlik'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'scale', ico: 'signal', cols2: true,
      ru: { t: 'Примерное количество зон или дверей', h: 'Рассчитаем комплект датчиков и замков.', sum: 'Масштаб', ph: 'Укажите число датчиков/дверей…',
        opts: [['s','Базовый (1–4 датчика / 1 дверь)','Квартира или малый офис'],['m','Средний (5–10 датчиков / 2–3 двери)','Дом или магазин'],['l','Большой (11–20 датчиков / 4–6 дверей)','Крупный дом или офис'],['xl','Крупный объект (20+ зон)','Предприятие / бизнес-центр'],['other','Другое','Указать вручную']] },
      az: { t: 'Təxmini zona və ya qapı sayı', h: 'Sensor və kilid dəstini hesablayaq.', sum: 'Miqyas', ph: 'Sensor/qapı sayını yazın…',
        opts: [['s','Baza (1–4 sensor / 1 qapı)','Mənzil və ya kiçik ofis'],['m','Orta (5–10 sensor / 2–3 qapı)','Ev və ya mağaza'],['l','Böyük (11–20 sensor / 4–6 qapı)','Geniş ev və ya ofis'],['xl','İri obyekt (20+ zona)','Müəssisə / biznes mərkəzi'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'wire', ico: 'cable',
      ru: { t: 'Беспроводная или проводная система?', h: 'Беспроводная ставится за пару часов без порчи ремонта.', sum: 'Исполнение',
        opts: [['wireless','Беспроводная (без штробления, быстрый монтаж)','Идеально после ремонта','Рекомендуем'],['wired','Проводная (на этапе ремонта)','Закладка кабеля заранее'],['unsure','По рекомендации специалиста','Подскажем на осмотре']] },
      az: { t: 'Simsiz yoxsa kabelli sistem?', h: 'Simsiz sistem təmirə zərər vermədən bir neçə saata qurulur.', sum: 'Bağlantı',
        opts: [['wireless','Simsiz (divar qazmadan sürətli montaj)','Təmirdən sonra ideal','Tövsiyə'],['wired','Kabelli (təmir mərhələsində)','Kabelin əvvəlcədən çəkilməsi'],['unsure','Mütəxəssis tövsiyəsi ilə','Baxış zamanı məsləhət verək']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Оба лидера рынка доступны со склада и под заказ.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Ajax','Ajax','Премиум беспроводная сигнализация','Топ'],['Hikvision','Hikvision (AX PRO / MinMoe)','Сигнализация + СКУД по лицу в Hik-Connect'],['EZVIZ','EZVIZ','Умные замки и домашние датчики'],['any','Любой (рекомендация мастера)','Подберём лучший вариант'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Bazar liderləri anbardan və sifarişlə mövcuddur.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Ajax','Ajax','Premium simsiz siqnalizasiya','Top'],['Hikvision','Hikvision (AX PRO / MinMoe)','Siqnalizasiya + üzlə SKUD, Hik-Connect'],['EZVIZ','EZVIZ','Ağıllı kilidlər və ev sensorları'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Ən uyğun variantı seçək'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  smarthome: [
    { k: 'obj', ico: 'home', cols2: true,
      ru: { t: 'Тип объекта для «Умного дома»', h: 'Определим масштаб сценариев и оборудования.', sum: 'Объект', ph: 'Например, пентхаус…',
        opts: [['apt','Квартира','Освещение, климат, протечка'],['house','Частный дом / вилла','Весь дом + участок и ворота'],['office','Офис / переговорная','Свет, климат, сценарии доступа'],['other','Другое','Указать вручную']] },
      az: { t: '«Ağıllı ev» üçün obyekt növü', h: 'Ssenari və avadanlıq miqyasını müəyyən edək.', sum: 'Obyekt', ph: 'Məsələn, penthaus…',
        opts: [['apt','Mənzil','İşıqlandırma, iqlim, su sızması'],['house','Fərdi ev / villa','Bütün ev + həyət və darvaza'],['office','Ofis / iclas otağı','İşıq, iqlim, giriş ssenariləri'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'scope', ico: 'smart', cols2: true,
      ru: { t: 'Что хотите автоматизировать?', h: 'Выберите главный приоритет системы.', sum: 'Функции', ph: 'Опишите желаемые сценарии…',
        opts: [['light','Умное освещение и выключатели','Сценарии «Я ушёл», диммеры, LED'],['climate','Климат, кондиционеры и шторы','Температура по расписанию'],['safety','Безопасность (протечка, дым, умный замок)','Автоперекрытие воды и оповещения'],['full','Всё в комплексе + настенная панель','Полный «Умный дом»','Топ'],['other','Другое','Указать вручную']] },
      az: { t: 'Nəyi avtomatlaşdırmaq istəyirsiniz?', h: 'Əsas prioriteti seçin.', sum: 'Funksiyalar', ph: 'İstədiyiniz ssenariləri yazın…',
        opts: [['light','Ağıllı işıqlandırma və açarlar','Ssenarilər, dimmer, LED'],['climate','İqlim, kondisioner və pərdələr','Cədvəl üzrə temperatur'],['safety','Təhlükəsizlik (su sızması, tüstü, kilid)','Suyun avtomatik kəsilməsi'],['full','Hamısı birlikdə + divar paneli','Tam «Ağıllı ev»','Top'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'stage', ico: 'cable',
      ru: { t: 'На какой стадии ремонт на объекте?', h: 'Важно для выбора реле с нулевой линией или без неё.', sum: 'Стадия ремонта', ph: 'Уточните этап…',
        opts: [['repair','Идёт ремонт (можно заложить кабели)','Максимум надёжности и вариантов'],['done','Ремонт уже завершён','Беспроводные реле, розетки и датчики'],['plan','Проектирование с нуля','Спроектируем электрику сразу под умный дом'],['other','Другое','Указать вручную']] },
      az: { t: 'Obyektdə təmir hansı mərhələdədir?', h: 'Rele və kabel seçimini buna görə edəcəyik.', sum: 'Təmir mərhələsi', ph: 'Mərhələni qeyd edin…',
        opts: [['repair','Təmir gedir (kabel çəkmək mümkündür)','Maksimal etibarlılıq'],['done','Təmir artıq bitib','Simsiz rele, rozetka və sensorlar'],['plan','Sıfırdan layihələndirmə','Elektriki ağıllı evə uyğun planlayaq'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'ctrl', ico: 'signal',
      ru: { t: 'Как удобнее управлять системой?', h: 'Подберём шлюз и интерфейс управления.', sum: 'Управление',
        opts: [['app_voice','Смартфон + голос (Siri / Алиса / Google)','Удобно дома и удалённо','Популярный'],['panel','Настенная сенсорная панель + смартфон','Единый центр управления на стене'],['auto','По рекомендации мастера','Подберём оптимальный протокол Zigbee / Wi-Fi']] },
      az: { t: 'Sistemi necə idarə etmək rahatdır?', h: 'Uyğun şlüz və idarəetmə panelini seçək.', sum: 'İdarəetmə',
        opts: [['app_voice','Smartfon + səs (Siri / Google / Alisa)','Evdən və uzaqdan rahat','Populyar'],['panel','Divar sensor paneli + smartfon','Divarda vahid idarəetmə mərkəzi'],['auto','Ustanın tövsiyəsi ilə','Optimal Zigbee / Wi-Fi protokolu']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемая экосистема / бренд', h: 'Совместимость всех датчиков в одном приложении.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Tuya','Tuya / Smart Life','Огромный выбор устройств, доступно','Популярный'],['Aqara','Aqara (Zigbee / Apple Home)','Быстрый отклик, премиум-качество'],['EZVIZ','EZVIZ','Единое приложение с камерами'],['any','Любой (рекомендация мастера)','Подберём надёжную связку'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı ekosistem / brendə üstünlük verirsiniz?', h: 'Bütün sensorların bir tətbiqdə işləməsi üçün.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Tuya','Tuya / Smart Life','Geniş cihaz seçimi, sərfəli','Populyar'],['Aqara','Aqara (Zigbee / Apple Home)','Sürətli reaksiya, premium keyfiyyət'],['EZVIZ','EZVIZ','Kameralarla vahid tətbiq'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Etibarlı dəst seçək'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  electrical: [
    { k: 'obj', ico: 'home', cols2: true,
      ru: { t: 'На каком объекте требуются работы?', h: 'Определим требования к щиту и защите.', sum: 'Объект', ph: 'Например, гараж, салон…',
        opts: [['apt','Квартира','Щиток, защита напряжения, свет'],['house','Частный дом','Ввод, стабилизация, уличный свет'],['office','Офис / магазин','Линии питания, LED-освещение'],['warehouse','Склад / цех','Силовые линии 380В, прожекторы'],['other','Другое','Указать вручную']] },
      az: { t: 'İşlər hansı obyektdə aparılacaq?', h: 'Şit və qoruma tələblərini müəyyən edək.', sum: 'Obyekt', ph: 'Məsələn, qaraj, salon…',
        opts: [['apt','Mənzil','Şit, gərginlik qoruması, işıq'],['house','Fərdi ev','Giriş xətti, stabillik, çöl işığı'],['office','Ofis / mağaza','Güc xətləri, LED işıqlandırma'],['warehouse','Anbar / sex','380V xətlər, projektorlar'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'task', ico: 'bolt', cols2: true,
      ru: { t: 'Что именно требуется?', h: 'Подберём автоматику, кабель и освещение.', sum: 'Задача', ph: 'Опишите задачу…',
        opts: [['panel','Сборка / замена электрощита и автоматики','Автоматы, УЗО, реле напряжения','Популярный'],['led','LED-освещение (ленты, светильники, блоки)','Подсветка, треки, уличный свет'],['protect','Защита от скачков + розетки / выключатели','Реле Zubr, замена фурнитуры'],['turnkey','Электромонтаж и кабель «под ключ»','Полная разводка кабеля и щит'],['other','Другое','Указать вручную']] },
      az: { t: 'Dəqiq nə lazımdır?', h: 'Avtomatika, kabel və işıqlandırmanı seçək.', sum: 'İş növü', ph: 'Tələbi yazın…',
        opts: [['panel','Elektrik şitinin yığılması / yenilənməsi','Avtomatlar, UZO, gərginlik relesi','Populyar'],['led','LED işıqlandırma (lent, çıraq, qida bloku)','Daxili və çöl LED həlləri'],['protect','Gərginlik qoruması + rozetka / açarlar','Zubr relesi, furnitura'],['turnkey','Sıfırdan elektrik montajı «açar təhvil»','Tam kabel çəkilişi və şit'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'scale', ico: 'rack', cols2: true,
      ru: { t: 'Масштаб / площадь объекта', h: 'Рассчитаем размер щита и количество автоматов.', sum: 'Масштаб', ph: 'Укажите площадь или число линий…',
        opts: [['s','До 70 м²','Щит 12 модулей'],['m','70–150 м²','Щит 18–24 модуля'],['l','150–300 м²','Щит 36 модулей'],['xl','300+ м²','Большой щит / несколько щитов'],['other','Другое','Указать вручную']] },
      az: { t: 'Obyektin sahəsi / miqyası', h: 'Şitin ölçüsünü və avtomat sayını hesablayaq.', sum: 'Miqyas', ph: 'Sahəni və ya xətt sayını yazın…',
        opts: [['s','70 m²-ə qədər','12 modulluq şit'],['m','70–150 m²','18–24 modulluq şit'],['l','150–300 m²','36 modulluq şit'],['xl','300+ m²','Böyük şit / bir neçə şit'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'phase', ico: 'bolt',
      ru: { t: 'Тип электросети на объекте', h: 'Нужно для подбора вводного автомата и реле напряжения.', sum: 'Сеть',
        opts: [['1p','Однофазная (220В)','Стандарт для квартир и большинства домов'],['3p','Трёхфазная (380В)','Крупные дома, офисы, предприятия'],['unsure','Не знаю — проверите при осмотре','Определим на месте']] },
      az: { t: 'Elektrik şəbəkəsinin növü', h: 'Giriş avtomatı və gərginlik relesi üçün vacibdir.', sum: 'Şəbəkə',
        opts: [['1p','Birfazalı (220V)','Mənzil və evlərin əksəriyyəti'],['3p','Üçfazalı (380V)','Böyük evlər, ofislər, müəssisələr'],['unsure','Bilmirəm — baxışda yoxlayarsınız','Yerində müəyyən edək']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд автоматики', h: 'Работаем с проверенными сертифицированными брендами.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Schneider','Schneider Electric','Надёжная автоматика и щиты','Топ'],['Legrand','Legrand','Автоматы, розетки, выключатели'],['Zubr','Zubr','Лучшая защита от скачков напряжения'],['any','Любой (рекомендация мастера)','Оптимально по цене и качеству'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Yalnız sınanmış sertifikatlı brendlərlə işləyirik.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Schneider','Schneider Electric','Etibarlı avtomatika və şitlər','Top'],['Legrand','Legrand','Avtomatlar, rozetka və açarlar'],['Zubr','Zubr','Gərginlik dəyişməsinə qarşı qoruma'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Qiymət və keyfiyyət balansı'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  monitors: [
    { k: 'use', ico: 'monitor', cols2: true,
      ru: { t: 'Для какой задачи нужен экран?', h: 'Мониторы 24/7, ТВ и видеостены сильно отличаются по ресурсу.', sum: 'Назначение', ph: 'Например, витрина магазина…',
        opts: [['cctv','Монитор для видеонаблюдения 24/7','Рассчитан на круглосуточную работу','Популярный'],['tv','Телевизор / Smart TV','Для дома, офиса, переговорной'],['proj','Проектор + экран','Для конференц-зала или кинотеатра'],['wall','Видеостена / рекламный LED-экран','Большой формат для бизнеса'],['other','Другое','Указать вручную']] },
      az: { t: 'Ekran hansı məqsəd üçün lazımdır?', h: '24/7 monitorlar, TV və videodivarlar fərqli resursa malikdir.', sum: 'Məqsəd', ph: 'Məsələn, vitrin ekranı…',
        opts: [['cctv','Videomüşahidə monitoru (24/7)','Fasiləsiz iş üçün nəzərdə tutulub','Populyar'],['tv','Televizor / Smart TV','Ev, ofis və iclas otağı üçün'],['proj','Proyektor + ekran','Konfrans zalı və ya ev kinoteatrı'],['wall','Videodivar / reklam LED ekranı','Biznes üçün böyük format'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'size', ico: 'focus', cols2: true,
      ru: { t: 'Желаемая диагональ экрана', h: 'Подберём оптимальный размер под расстояние просмотра.', sum: 'Диагональ', ph: 'Укажите размер в дюймах…',
        opts: [['22_27','22"–27"','Пост охраны / рабочий стол'],['32_43','32"–43"','Комната / кабинет / до 16 камер'],['50_65','50"–65"','Гостиная / переговорная / 16–32 камеры'],['75p','75"+ / видеостена / проектор','Большой зал или диспетчерская'],['other','Другое','Указать вручную']] },
      az: { t: 'Ekran diaqonalı nə qədər olsun?', h: 'Baxış məsafəsinə uyğun ölçü seçək.', sum: 'Diaqonal', ph: 'Ölçünü düymlə yazın…',
        opts: [['22_27','22"–27"','Mühafizə postu / iş masası'],['32_43','32"–43"','Otaq / kabinet / 16 kameraya qədər'],['50_65','50"–65"','Qonaq otağı / iclas otağı'],['75p','75"+ / videodivar / proyektor','Böyük zal və ya dispetçer mərkəzi'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'qty', ico: 'monitor', cols2: true,
      ru: { t: 'Сколько экранов требуется?', h: 'Рассчитаем количество кронштейнов и кабелей.', sum: 'Количество', ph: 'Укажите количество…',
        opts: [['1','1 экран','Базовый вариант'],['2','2 экрана','Два поста или зоны'],['3_4','3–4 экрана','Диспетчерская / торговый зал'],['5p','5+ экранов / видеостена','Матрица 2×2, 3×3 и более'],['other','Другое','Указать вручную']] },
      az: { t: 'Neçə ekran lazımdır?', h: 'Kronşteyn və kabel sayını hesablayaq.', sum: 'Say', ph: 'Sayı qeyd edin…',
        opts: [['1','1 ekran','Əsas variant'],['2','2 ekran','İki post və ya zona'],['3_4','3–4 ekran','Dispetçer / satış zalı'],['5p','5+ ekran / videodivar','2×2, 3×3 və daha böyük'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'mount', ico: 'cable',
      ru: { t: 'Нужен ли кронштейн и подключение HDMI?', h: 'Добавим правильный кронштейн и кабель нужной длины.', sum: 'Крепление / HDMI', ph: 'Укажите длину линии…',
        opts: [['wall_hdmi','Да — настенный кронштейн + кабель HDMI','Полный комплект для монтажа','Рекомендуем'],['ext','Передача HDMI на расстояние >15 м (удлинитель)','По витой паре Cat6 без потерь'],['stand','Только экран (установка на подставку)','Без настенного крепления'],['other','Другое','Указать вручную']] },
      az: { t: 'Kronşteyn və HDMI qoşulması lazımdırmı?', h: 'Uyğun kronşteyn və kabel əlavə edək.', sum: 'Montaj / HDMI', ph: 'Xəttin uzunluğunu yazın…',
        opts: [['wall_hdmi','Bəli — divar kronşteyni + HDMI kabel','Tam montaj dəsti','Tövsiyə'],['ext','15 m-dən uzun HDMI ötürülməsi (uzadıcı)','Cat6 kabel üzərindən itkisiz'],['stand','Yalnız ekran (masaüstü dayağa)','Divar montajı olmadan'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Подберём доступные модели.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Hikvision','Hikvision','Профессиональные мониторы 24/7 и видеостены','Топ'],['Dahua','Dahua','Надёжные мониторы для CCTV'],['Samsung','Samsung / LG','Smart TV и коммерческие панели'],['any','Любой (рекомендация мастера)','Лучший вариант под задачу'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Mövcud modelləri seçək.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Hikvision','Hikvision','Peşəkar 24/7 monitor və videodivarlar','Top'],['Dahua','Dahua','CCTV üçün etibarlı monitorlar'],['Samsung','Samsung / LG','Smart TV və kommersiya panelləri'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Ən uyğun variant'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  ups: [
    { k: 'load_type', ico: 'home', cols2: true,
      ru: { t: 'Что нужно защитить от отключения света?', h: 'Для роутера, камер, серверов и котла нужны разные типы ИБП.', sum: 'Оборудование', ph: 'Например, кассовый терминал…',
        opts: [['cctv','Видеонаблюдение и регистратор','Непрерывная запись при отключении света'],['net','Роутер, Wi-Fi и сетевой шкаф','Интернет не пропадает при скачках'],['pc','Компьютер / сервер / рабочая станция','Защита данных и дисков'],['home','Котёл отопления / бытовая техника / дом','Чистая синусоида + внешние АКБ'],['other','Другое','Указать вручную']] },
      az: { t: 'İşıq sönəndə nəyi qorumaq lazımdır?', h: 'Router, kamera, server və kombi üçün fərqli UPS növləri lazımdır.', sum: 'Avadanlıq', ph: 'Məsələn, kassa aparatı…',
        opts: [['cctv','Videomüşahidə və qeydiyyatçı','İşıq söndükdə fasiləsiz çəkiliş'],['net','Router, Wi-Fi və şəbəkə şkafı','İnternetin kəsilməməsi üçün'],['pc','Kompüter / server / iş yeri','Məlumatların və disklərin qoruması'],['home','Kombi / məişət texnikası / ev','Təmiz sinusoida + xarici akkumulyator'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'power', ico: 'battery', cols2: true,
      ru: { t: 'Примерная нагрузка (мощность)', h: 'Справа — ориентировочная мощность нужного ИБП.', sum: 'Нагрузка',
        opts: [['300','До 300 Вт','Роутер + 4–8 камер','600–1000VA'],['600','300–600 Вт','ПК / 8–16 камер + NVR','1000–1500VA'],['1200','600–1200 Вт','Стойка / 16–32 камеры','2000–3000VA'],['1500p','1500+ Вт','Серверная / дом / котёл','Online 3kVA+'],['unsure','Не знаю — рассчитаете вы','Подберём по списку техники']] },
      az: { t: 'Təxmini güc yükü', h: 'Sağda uyğun UPS gücü göstərilib.', sum: 'Güc',
        opts: [['300','300 Vt-a qədər','Router + 4–8 kamera','600–1000VA'],['600','300–600 Vt','PC / 8–16 kamera + NVR','1000–1500VA'],['1200','600–1200 Vt','Şkaf / 16–32 kamera','2000–3000VA'],['1500p','1500+ Vt','Server otağı / ev / kombi','Online 3kVA+'],['unsure','Bilmirəm — siz hesablayın','Avadanlıq siyahısına görə seçək']] } },
    { k: 'time', ico: 'bolt', cols2: true,
      ru: { t: 'Сколько времени нужно работать без света?', h: 'Для долгой автономии требуются внешние аккумуляторы AGM/LiFePO4.', sum: 'Автономность', ph: 'Укажите желаемое время…',
        opts: [['15m','15–30 минут','Стандартный встроенный ИБП','Базовый'],['1_2h','1–2 часа','Усиленный ИБП или Mini-UPS'],['3_6h','3–6 часов','ИБП + внешние АКБ 12В'],['8hp','8+ часов','Инвертор + батареи высокой ёмкости'],['other','Другое','Указать вручную']] },
      az: { t: 'İşıqsız nə qədər işləməlidir?', h: 'Uzun müddət üçün xarici AGM/LiFePO4 akkumulyatorlar lazımdır.', sum: 'İş müddəti', ph: 'İstədiyiniz müddəti yazın…',
        opts: [['15m','15–30 dəqiqə','Standart daxili UPS','Baza'],['1_2h','1–2 saat','Gücləndirilmiş UPS və ya Mini-UPS'],['3_6h','3–6 saat','UPS + xarici 12V akkumulyatorlar'],['8hp','8+ saat','İnvertor + böyük tutumlu batareyalar'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'form', ico: 'rack',
      ru: { t: 'Форм-фактор (куда ставится ИБП)', h: 'Подберём правильный корпус и кабели.', sum: 'Исполнение',
        opts: [['tower','Напольный / настольный','Обычная установка рядом с техникой'],['rack','В телекоммуникационный шкаф 19" (Rackmount)','Для аккуратной стойки'],['mini','Мини-UPS 12В (компактный для роутера/камер)','Малый размер, долгая работа от 12В'],['unsure','По рекомендации мастера','Подберём по месту']] },
      az: { t: 'Quraşdırma forması', h: 'Uyğun korpus və kabelləri seçək.', sum: 'Forma',
        opts: [['tower','Döşəmə / masaüstü','Avadanlığın yanında adi quraşırma'],['rack','19" telekommunikasiya şkafına (Rackmount)','Səliqəli server şkafı üçün'],['mini','Mini-UPS 12V (router / kameralar üçün)','Kompakt ölçü, 12V uzun iş'],['unsure','Ustanın tövsiyəsi ilə','Yerinə görə seçək']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Работаем с проверенными ИБП и свежими АКБ.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Shturmann','Shturmann','Надёжные ИБП и батареи в наличии','Топ'],['APC','APC / Schneider','Премиум-класс для серверов'],['SVC','SVC / Eaton','Надёжные решения для дома и офиса'],['any','Любой (рекомендация мастера)','Подберём оптимальный вариант'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Etibarlı UPS və yeni akkumulyatorlarla işləyirik.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Shturmann','Shturmann','Anbarda olan etibarlı UPS-lər','Top'],['APC','APC / Schneider','Serverlər üçün premium sinif'],['SVC','SVC / Eaton','Ev və ofis üçün etibarlı həllər'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Optimal variant seçək'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  audio: [
    { k: 'obj', ico: 'home', cols2: true,
      ru: { t: 'Где будет установлена аудиосистема?', h: 'От помещения зависят мощность усилителя и тип акустики.', sum: 'Объект', ph: 'Например, фитнес-клуб, клиника…',
        opts: [['cafe','Кафе / ресторан / лаунж','Чистый фоновый звук + зоны громкости'],['shop','Магазин / салон / офис','Фоновая музыка и объявления'],['house','Частный дом / двор / терраса','Мультирум или уличная акустика'],['hall','Конференц-зал / учебный класс','Чёткая речь, микрофоны'],['other','Другое','Указать вручную']] },
      az: { t: 'Audio sistem harada quraşdırılacaq?', h: 'Məkandan gücləndirici və səsucaldan növü asılıdır.', sum: 'Obyekt', ph: 'Məsələn, fitnes klub, klinika…',
        opts: [['cafe','Kafe / restoran / lounge','Təmiz fon səsi + səs zonaları'],['shop','Mağaza / salon / ofis','Fon musiqisi və elanlar'],['house','Fərdi ev / həyət / terras','Multirum və ya çöl akustikası'],['hall','Konfrans zalı / sinif','Aydın nitq, mikrofonlar'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'area', ico: 'audio', cols2: true,
      ru: { t: 'Площадь и количество зон звука', h: 'Рассчитаем количество колонок и мощность усилителя.', sum: 'Площадь / зоны', ph: 'Укажите площадь и число зон…',
        opts: [['s','До 60 м² (1 зона)','2–4 колонки'],['m','60–150 м² (1–2 зоны)','4–6 колонок'],['l','150–300 м² (2–4 зоны)','6–10 колонок'],['xl','300+ м² (многозонная)','10+ колонок, матричный усилитель'],['other','Другое','Указать вручную']] },
      az: { t: 'Sahə və səs zonalarının sayı', h: 'Səsucaldan sayını və gücləndiricini hesablayaq.', sum: 'Sahə / zona', ph: 'Sahə və zona sayını yazın…',
        opts: [['s','60 m²-ə qədər (1 zona)','2–4 səsucaldan'],['m','60–150 m² (1–2 zona)','4–6 səsucaldan'],['l','150–300 m² (2–4 zona)','6–10 səsucaldan'],['xl','300+ m² (çoxzonalı)','10+ səsucaldan, matris sistem'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'spk', ico: 'audio',
      ru: { t: 'Какой тип колонок подходит под интерьер?', h: 'Учтём способ монтажа и влагозащиту.', sum: 'Колонки',
        opts: [['ceil','Потолочные встраиваемые','Аккуратно, не видны на стенах','Популярный'],['wall','Настенные (в т.ч. уличные всепогодные)','Поворотные кронштейны, мощный звук'],['sub','Сателлиты + сабвуфер','Насыщенный бас для лаунжа/дома'],['unsure','Не знаю — подскажите под интерьер','Предложим лучший вариант']] },
      az: { t: 'İnteryerə hansı səsucaldan növü uyğundur?', h: 'Montaj üsulunu və nəmə davamlılığı nəzərə alaq.', sum: 'Səsucaldanlar',
        opts: [['ceil','Tavan daxili (quraşdırılan)','Səliqəli, divarda görünmür','Populyar'],['wall','Divarüstü (həmçinin çöl üçün)','Dönən kronşteyn, güclü səs'],['sub','Satellitlər + sabvufer','Lounge və ev üçün dolğun bas'],['unsure','Bilmirəm — interyerə görə məsləhət verin','Ən yaxşı variantı təklif edək']] } },
    { k: 'cab', ico: 'cable',
      ru: { t: 'Микрофон и прокладка акустического кабеля', h: 'Определим источник звука и объём кабельных работ.', sum: 'Опции / кабель', ph: 'Уточните пожелания…',
        opts: [['bt_cab','Фоновая музыка (Bluetooth/Wi-Fi) + прокладка кабеля','Полный монтаж с нуля'],['mic_cab','Нужен микрофон + прокладка кабеля «под ключ»','Для объявлений или мероприятий'],['ready','Акустические кабели уже проведены','Нужны только колонки и усилитель'],['other','Другое','Указать вручную']] },
      az: { t: 'Mikrofon və akustik kabel çəkilişi', h: 'Səs mənbəyini və kabel işlərini müəyyən edək.', sum: 'Seçim / kabel', ph: 'İstəklərinizi yazın…',
        opts: [['bt_cab','Fon musiqisi (Bluetooth/Wi-Fi) + kabel çəkilişi','Sıfırdan tam montaj'],['mic_cab','Mikrofon + kabel çəkilişi «açar təhvil»','Elanlar və tədbirlər üçün'],['ready','Akustik kabellər artıq çəkilib','Yalnız səsucaldan və gücləndirici'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Подберём под ваш бюджет и акустику.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['JBL','JBL / Bose','Премиум звучание для кафе и дома','Топ'],['ITC','ITC / DSPPA','Проф. трансляционный звук (100V)'],['Sonos','Sonos / Yamaha','Умный мультирум по Wi-Fi'],['any','Любой (рекомендация мастера)','Оптимальный комплект'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Büdcəyə və akustikaya uyğun seçək.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['JBL','JBL / Bose','Kafe və ev üçün premium səs','Top'],['ITC','ITC / DSPPA','Peşəkar 100V translyasiya səsi'],['Sonos','Sonos / Yamaha','Wi-Fi ağıllı multirum'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Optimal dəst seçək'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  racks: [
    { k: 'kind', ico: 'rack', cols2: true,
      ru: { t: 'Что именно вам требуется?', h: 'Подберём точный размер и совместимые комплектующие.', sum: 'Тип товара', ph: 'Например, уличный термошкаф…',
        opts: [['rack','Телекоммуникационный шкаф 19" / стойка','Для роутеров, коммутаторов, NVR, ИБП','Популярный'],['boxes','Монтажные и распаечные коробки','IP65 герметичные и коробки под камеры'],['duct','Кабель-каналы и гофра-труба (ПВХ / ПНД)','Аккуратная и защищённая прокладка'],['parts','Патч-панели, органайзеры, полки, PDU','Наполнение для готовой 19" стойки'],['other','Другое','Указать вручную']] },
      az: { t: 'Dəqiq nə lazımdır?', h: 'Dəqiq ölçü və uyğun hissələri seçək.', sum: 'Məhsul növü', ph: 'Məsələn, çöl termoşkafı…',
        opts: [['rack','19" telekommunikasiya şkafı / dayaq','Router, kommutator, NVR, UPS üçün','Populyar'],['boxes','Montaj və paylayıcı qutular','IP65 germetik və kamera qutuları'],['duct','Kabel kanalları və qofra boru (PVX / PND)','Səliqəli və qorunan çəkiliş'],['parts','Patch-panel, orqanayzer, rəf, PDU','Hazır 19" şkafın komplektləşdirilməsi'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'size', ico: 'focus', cols2: true,
      ru: { t: 'Размер шкафа или объём комплектующих', h: 'Учтём запас места для вентиляции и укладки кабелей.', sum: 'Размер / объём', ph: 'Укажите высоту (U) или количество…',
        opts: [['s','Компактный (4U–6U / до 10 коробок)','Квартира или небольшой офис'],['m','Средний (9U–12U / 10–25 коробок)','Дом или средний офис','Популярный'],['l','Большой (15U–22U / 25–50 коробок)','Серверная или крупный объект'],['xl','Напольная стойка 27U–42U / опт','Бизнес-центр / предприятие'],['other','Другое','Указать вручную']] },
      az: { t: 'Şkafın ölçüsü və ya material həcmi', h: 'Soyutma və kabel yığımı üçün ehtiyat yeri nəzərə alaq.', sum: 'Ölçü / həcm', ph: 'Hündürlüyü (U) və ya sayı yazın…',
        opts: [['s','Kompakt (4U–6U / 10 qutuya qədər)','Mənzil və ya kiçik ofis'],['m','Orta (9U–12U / 10–25 qutu)','Ev və ya orta ofis','Populyar'],['l','Böyük (15U–22U / 25–50 qutu)','Server otağı və ya böyük obyekt'],['xl','Döşəmə şkafı 27U–42U / topdan','Biznes mərkəzi / müəssisə'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'env', ico: 'home',
      ru: { t: 'Условия установки', h: 'Для улицы нужны УФ-стойкая ПНД-гофра и герметичность IP65.', sum: 'Условия',
        opts: [['in','В помещении (офис / дом / серверная)','Стандартное исполнение IP20/IP30'],['out','На улице (влага, пыль, солнце)','Защита IP65, УФ-стойкие материалы'],['mix','Смешанные (улица + помещение)','Скомбинируем материалы']] },
      az: { t: 'Quraşdırma şəraiti', h: 'Çöl üçün UV davamlı PND qofra və IP65 qoruma lazımdır.', sum: 'Şərait',
        opts: [['in','Daxili məkan (ofis / ev / server otağı)','Standart IP20/IP30'],['out','Çöl şəraiti (yağış, toz, günəş)','IP65 qoruma, UV davamlı material'],['mix','Qarışıq (çöl + daxili)','Materialları kombinə edək']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Покажем доступные модели в наличии.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['Shturmann','Shturmann','Шкафы 19", патч-панели, органайзеры','Топ'],['Hikvision','Hikvision','Оригинальные коробки и кронштейны'],['any','Любой (рекомендация мастера)','Подберём всё совместимое'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Anbarda olan modelləri göstərək.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['Shturmann','Shturmann','19" şkaflar, patch-panel, orqanayzerlər','Top'],['Hikvision','Hikvision','Orijinal qutular və kronşteynlər'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','Uyğun dəsti seçək'],['other','Digər','Əl ilə qeyd et']] } }
  ],
  barriers: [
    { k: 'kind', ico: 'barrier', cols2: true,
      ru: { t: 'Что требуется установить?', h: 'Определим тип автоматики и пропускной системы.', sum: 'Система', ph: 'Например, боллард или калитка…',
        opts: [['barrier','Автоматический шлагбаум (для авто)','Парковка, двор ЖК, въезд на объект','Популярный'],['turnstile','Турникет (трипод / калитка)','Проходная офиса, фитнеса, завода'],['gate','Автоматика для ворот (откатные / распашные)','Привод для частного дома или склада'],['anpr','Шлагбаум + распознавание номеров (ANPR)','Автоматический въезд по госномеру','Топ'],['other','Другое','Указать вручную']] },
      az: { t: 'Nə quraşdırmaq lazımdır?', h: 'Avtomatika və buraxılış sistemini müəyyən edək.', sum: 'Sistem', ph: 'Məsələn, bollard və ya qapı…',
        opts: [['barrier','Avtomatik şlaqbaum (avtomobil üçün)','Parkinq, həyət, obyekt girişi','Populyar'],['turnstile','Turniket (tripod / sürətli keçid)','Ofis, fitnes, zavod buraxılışı'],['gate','Darvaza avtomatikası (sürüşən / açılan)','Fərdi ev və ya anbar üçün motor'],['anpr','Şlaqbaum + nömrə tanıma (ANPR)','Dövlət nömrəsi ilə avtomatik giriş','Top'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'width', ico: 'focus', cols2: true,
      ru: { t: 'Ширина проезда или число проходов', h: 'От ширины зависят длина стрелы и опора.', sum: 'Ширина / поток', ph: 'Укажите ширину в метрах…',
        opts: [['3_4','До 3–4 м (или 1 турникет)','Стандартный въезд'],['4_6','4–6 м (или 2 турникета)','Широкий проезд + опора стрелы'],['6p','6+ м (двойной въезд / 3+ турникета)','Встречная установка или широкая проходная'],['measure','Уточнить при замере мастера','Сделаем точный замер на месте'],['other','Другое','Указать вручную']] },
      az: { t: 'Keçid eni və ya keçid sayı', h: 'Enindən oxun uzunluğu və dayağı asılıdır.', sum: 'En / axın', ph: 'Eni metrlə yazın…',
        opts: [['3_4','3–4 m-ə qədər (və ya 1 turniket)','Standart giriş'],['4_6','4–6 m (və ya 2 turniket)','Geniş keçid + ox dayağı'],['6p','6+ m (ikiqat giriş / 3+ turniket)','Qarşı-qarşıya və ya geniş buraxılış'],['measure','Ustanın ölçməsində dəqiqləşsin','Yerində dəqiq ölçək'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'access', ico: 'lock', cols2: true,
      ru: { t: 'Как будет открываться доступ?', h: 'Сразу заложим нужные считыватели, пульты или камеру.', sum: 'Открытие', ph: 'Укажите способ…',
        opts: [['remote','Пульты-брелоки','Просто и надёжно для жильцов/сотрудников'],['anpr','Камера распознавания номеров (ANPR)','Открывается сам по базе номеров'],['skud','Карты / отпечаток / распознавание лиц','Учёт проходов и сотрудников'],['phone','Звонок с телефона / приложение / кнопка охраны','GSM-модуль или Wi-Fi управление'],['other','Другое','Указать вручную']] },
      az: { t: 'Keçid necə açılacaq?', h: 'Lazımi oxuyucu, pult və ya kameranı əlavə edək.', sum: 'Açılış üsulu', ph: 'Üsulu qeyd edin…',
        opts: [['remote','Pult-breloklar','Sakinlər və işçilər üçün sadə'],['anpr','Nömrə tanıma kamerası (ANPR)','Baza üzrə avtomatik açılış'],['skud','Kart / barmaq izi / üz tanıma','Keçid və iş vaxtı uçotu'],['phone','Telefon zəngi / tətbiq / mühafizə düyməsi','GSM modul və ya Wi-Fi idarəetmə'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'site', ico: 'cable',
      ru: { t: 'Подготовка площадки и питание 220В', h: 'Нужны ли бетонирование тумбы и прокладка силового кабеля?', sum: 'Площадка', ph: 'Опишите состояние въезда…',
        opts: [['ready','Основание и кабель 220В уже готовы','Только монтаж и пусконаладка'],['turnkey','Нужно сделать фундамент и кабель «под ключ»','Включим бетонирование, кабель и гофру ПНД'],['inspect','Оцените на месте при осмотре','Согласуем смету после выезда'],['other','Другое','Указать вручную']] },
      az: { t: 'Meydançanın hazırlığı və 220V xətti', h: 'Beton bünövrə və güc kabeli çəkilişi lazımdırmı?', sum: 'Hazırlıq', ph: 'Girişin vəziyyətini yazın…',
        opts: [['ready','Bünövrə və 220V kabel artıq hazırdır','Yalnız quraşdırma və sazlama'],['turnkey','Bünövrə və kabel «açar təhvil» lazımdır','Betonlama, kabel və PND qofra daxil'],['inspect','Yerində baxışda qiymətləndirin','Baxışdan sonra smeta təqdim edək'],['other','Digər','Əl ilə qeyd et']] } },
    { k: 'brand', ico: 'shield', cols2: true,
      ru: { t: 'Предпочитаемый бренд', h: 'Работаем с проверенной европейской и азиатской автоматикой.', sum: 'Бренд', ph: 'Введите бренд…',
        opts: [['CAME','CAME (Италия)','Классика для интенсивных въездов','Топ'],['Nice','Nice / BFT','Надёжная автоматика для шлагбаумов и ворот'],['Hikvision','Hikvision','Шлагбаумы + ANPR камеры + турникеты'],['ZKTeco','ZKTeco','Турникеты и шлагбаумы с СКУД'],['any','Любой (рекомендация мастера)','Оптимально по интенсивности и бюджету'],['other','Другое','Указать вручную']] },
      az: { t: 'Hansı brendə üstünlük verirsiniz?', h: 'Etibarlı Avropa və Asiya avtomatikası ilə işləyirik.', sum: 'Brend', ph: 'Brendi yazın…',
        opts: [['CAME','CAME (İtaliya)','İntensiv girişlər üçün klassika','Top'],['Nice','Nice / BFT','Şlaqbaum və darvaza üçün etibarlı avtomatika'],['Hikvision','Hikvision','Şlaqbaum + ANPR kamera + turniketlər'],['ZKTeco','ZKTeco','Turniket və SKUD şlaqbaumları'],['any','Fərqi yoxdur (ustanın tövsiyəsi)','İntensivlik və büdcəyə uyğun'],['other','Digər','Əl ilə qeyd et']] } }
  ]
};

export const TASK_QUESTIONS = {
  ...WIZ_SCHEMAS,
  other: [
    {
      k: 'desc', ico: 'shield', type: 'text',
      az: {
        t: 'Layihə və ya tələbinizi qısa təsvir edin',
        h: 'Usta baxışdan əvvəl hansı sistem və ya işlərin lazım olduğunu bilsin.',
        sum: 'Təsvir',
        ph: 'Məsələn, server otağının köçürülməsi, xüsusi təhlükəsizlik sistemi və s.'
      },
      ru: {
        t: 'Кратко опишите вашу задачу',
        h: 'Чтобы мастер понимал, какая система или работы требуются до выезда.',
        sum: 'Описание',
        ph: 'Например, перенос серверной стойки, нестандартная система и т.д.'
      }
    }
  ]
};

export function getTaskQuestions(catId, { skipObj = false } = {}) {
  const list = TASK_QUESTIONS[catId] || TASK_QUESTIONS.other;
  return skipObj ? list.filter(q => q.k !== 'obj') : list;
}

export function mapObjectTypeToWizObj(catId, objectType) {
  const o = objectType || 'flat';
  if (catId === 'audio') {
    if (o === 'flat' || o === 'house') return 'house';
    if (o === 'office') return 'shop';
    if (o === 'enterprise') return 'hall';
    return 'other';
  }
  if (catId === 'intercom') {
    if (o === 'flat') return 'apt';
    if (o === 'enterprise') return 'multi';
    return o;
  }
  if (catId === 'smarthome') {
    if (o === 'flat') return 'apt';
    if (o === 'enterprise') return 'office';
    return o;
  }
  if (catId === 'network' || catId === 'alarm' || catId === 'electrical') {
    if (o === 'flat') return 'apt';
    if (o === 'enterprise') return 'warehouse';
    return o;
  }
  if (o === 'flat') return 'apt';
  return o;
}

export function mapWizObjToObjectType(wizObj) {
  const v = String(wizObj || '').toLowerCase();
  if (v === 'apt' || v === 'flat') return 'flat';
  if (v === 'house') return 'house';
  if (v === 'office' || v === 'shop' || v === 'cafe' || v === 'horeca') return 'office';
  if (v === 'enterprise' || v === 'warehouse' || v === 'hall' || v === 'multi') return 'enterprise';
  if (v === 'transport' || v === 'other') return 'other';
  return 'flat';
}

export function doesNeedInspection(serviceIntent, answers = {}) {
  if (serviceIntent !== 'buy') return true;
  const unsureTokens = new Set(['unsure', 'specialist', 'measure', 'inspect', 'auto']);
  for (const val of Object.values(answers || {})) {
    if (unsureTokens.has(String(val))) return true;
  }
  return false;
}

export function formatQuizSummary(catId, answers = {}, lang = 'az') {
  const steps = TASK_QUESTIONS[catId] || [];
  const a = answers || {};
  const isRu = lang === 'ru';
  const lines = [];
  for (const st of steps) {
    const loc = st[isRu ? 'ru' : 'az'] || st.az;
    if (st.type === 'text') {
      const txt = String(a[st.k] || '').trim();
      lines.push({ label: loc.sum, value: txt || '—' });
      continue;
    }
    const v = a[st.k] || '';
    if (!v) {
      lines.push({ label: loc.sum, value: '—' });
      continue;
    }
    const otherKey = st.otherKey || (st.k + 'Other');
    if (v === 'other' || v === '64+') {
      const custom = String(a[otherKey] || '').trim();
      const optsList = st.buildOpts ? st.buildOpts(a, lang) : (loc.opts || []);
      const found = optsList.find(o => o[0] === v);
      const fallbackLbl = found ? found[1] : v;
      if (catId === 'cctv' && st.k === 'cams' && v === '64+') {
        const cnt = wizCamCount(a);
        const ch = wizNvrChannels(a);
        lines.push({ label: loc.sum, value: `${cnt} (${ch} ${isRu ? 'кан.' : 'kan.'})` });
      } else {
        lines.push({ label: loc.sum, value: custom || fallbackLbl });
      }
      continue;
    }
    const optsList = st.buildOpts ? st.buildOpts(a, lang) : (loc.opts || []);
    const found = optsList.find(o => o[0] === v);
    let valText = found ? found[1] : (v === 'inspect' ? (isRu ? 'Определить при осмотре' : 'Baxış zamanı dəqiqləşsin') : v);
    if (catId === 'cctv' && st.k === 'cams' && v !== 'inspect') {
      valText = `${valText} (${wizNvrChannels(a)} ${isRu ? 'кан.' : 'kan.'})`;
    } else if (catId === 'cctv' && st.k === 'arch' && found && found[3]) {
      valText = `${valText} (${found[3]})`;
    }
    lines.push({ label: loc.sum, value: valText });
  }
  return lines;
}

/* Catalog Matching & Indicative AZN Estimator */
function roundClean(n) {
  const num = Number(n) || 0;
  if (num <= 0) return 0;
  if (num < 10) return Math.round(num * 10) / 10;
  if (num < 100) return Math.round(num);
  return Math.round(num / 5) * 5;
}

function classifyIntercomRole(hay) {
  const s = String(hay || '').toLowerCase();
  // 1. Hardware kits (explicit kit codes or kit noun + intercom context, excluding mounting/lock kits)
  const isKitCode = /ds-kis|\b(?:ktv|kto)\d/.test(s);
  const isKitWord = /(?:комплект|dəsti?(?=$|[^a-zа-яёəöüşçğı0-9])|\bkit\b|\bbundle\b)/.test(s)
    && /(?:домофон|domofon|intercom|ds-kis|монитор.*панел|панел.*монитор|monitor.*panel|panel.*monitor)/.test(s)
    && !/(?:монтажн\S*\s+комплект|комплект\s+для\s+монтажа|креп[её]ж|montaj\s+(?:üçün\s+)?dəst|замок|kilid|кабел|kabel|провод)/.test(s);
  if (isKitCode || isKitWord) return 'kit';

  // 2. Smart door peepholes (RU/AZ/EN + EZVIZ codes)
  if (/видеоглазок|глазок|videogözcük|gözcük|peephole|door\s*viewer|dp2c|cp4/.test(s)) return 'peep';

  // 3. Mounting/accessory phrases (before device model fallback so mounting kits never fall into 'mon')
  if (/(?:монтажн\S*\s+комплект|комплект\s+для\s+монтажа|montaj\s+(?:üçün\s+)?dəst)/.test(s) && !/монитор|monitor|ds-kh|ds-kv|vth|vto/.test(s)) return 'acc';

  // Strip prepositional target clauses ("для вызывной панели", "для домофона", "domofon üçün", "çağırış paneli üçün")
  const coreS = s
    .replace(/(?:для|for)\s+(?:(?:ip|айпи|видео|video|вызывн\S*|уличн\S*|абонентск\S*)\s+)*(?:(?:видео)?домофон\S*|панел\S*|монитор\S*|intercom\S*|panel\S*|monitor\S*|ds-k\S*|vth\S*|vto\S*|akuvox\S*)/g, ' ')
    .replace(/(?:(?:ip|video|çağırış|çöl|qapı|sensor\S*)\s+)*(?:(?:video)?domofon\S*|panel\S*|monitor\S*|ds-k\S*|vth\S*|vto\S*|akuvox\S*)\s+üçün/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // 4. Explicit unambiguous model families (evaluated on coreS so "Козырёк для DS-KV6113" isn't treated as panel)
  const isMonModel = /ds-kh|\bvth|\bc31[357]|\bx933|\bs532|\bit88/.test(coreS);
  const isPanModel = /ds-kv|ds-kb|ds-kd|\bvto|\be12|\br2[079]/.test(coreS);
  if (isMonModel && !isPanModel) return 'mon';
  if (isPanModel && !isMonModel) return 'panel';

  // 5. Standalone accessories (locks, PSUs, exit buttons, rain visors, cables, brackets, supports)
  const hasDeviceCore = /монитор|monitor|экран|ekran|screen|абонентск|abonent|панел|panel|вызывн|çağırış|внутренн\S*\s+станц|indoor|дисплей|display|трубк|handset/.test(coreS);
  if (/(?:электрозамок|замок|kilid|lock|кронштейн|kronşteyn|bracket|козыр[её]к|yağış\s*qoruyucu|visor|блок\s*питан|qida\s*bloku|кнопка\s*выход|çıxış\s*düymə|exit\s*button|монтажн\S*\s*короб|montaj\s*qut|кабел|kabel|cable|(?:^|[^a-zа-яёəöüşçğı0-9])dəstə[ky](?=$|[^a-zа-яёəöüşçğı0-9]))/.test(coreS) && !hasDeviceCore) {
    return 'acc';
  }

  // 6. Semantic device role precedence (AZ/RU/EN)
  const hasCallPhrase = /(?:вызывн\S*\s+панел|вызывн\S*\s+бло[кч]|çağırış\s+panel|qapı\s+panel|call\s*(?:panel|station)|door\s*(?:station|panel)|outdoor\s*(?:station|panel)|уличн\S*\s+панел|çöl\s+panel)/.test(coreS);
  const hasMonNoun = /(?:монитор|monitor|экран|ekran|screen|абонентск|abonent|внутренн\S*\s+станц|indoor\s*(?:station|monitor)|дисплей|display|трубк|handset)/.test(coreS);
  const hasTouch = /(?:сенсорн|sensor|touch)/.test(coreS);
  const hasPanelNoun = /(?:панел|panel)/.test(coreS);
  const hasCallModifier = /(?:вызывн|çağırış|doorbell|qapı\s*zəngi|outdoor|çöl|уличн)/.test(coreS);

  if (hasCallPhrase) return 'panel';
  if (hasMonNoun) return 'mon';
  if (hasTouch && hasPanelNoun && !hasCallModifier) return 'mon';
  if (hasPanelNoun || hasCallModifier) return 'panel';
  if (/домофон|domofon|intercom/.test(coreS)) return 'mon';
  return '';
}

function classifyUpsRole(hay) {
  const s = String(hay || '').toLowerCase();
  const isForUps = /(?:(?:для|for)\s*(?:ups|ибп)|(?:ups|ибп)\s*üçün)/.test(s);
  const isUpsAcc = /кабел|kabel|cable|шнур|cord|фильтр|filter|snmp|карт|card|rozetk|pdu/.test(s);
  const isBattery = /аккумулятор|батаре|akkumulyator|batarey|battery|\b(?:agm|lifepo4|gel)\b|(?:^|[^a-zа-яёəöüşçğı0-9])(?:akb|акб)(?=$|[^a-zа-яёəöüşçğı0-9])/.test(s);
  const isUpsPower = /\b\d+\s*(?:va|ва|kva|ква)\b|online\s*(?:ups|ибп)|mini[\s-]?ups|инвертор|inverter/.test(s);
  if (isUpsPower && !isForUps && !/кабел|kabel|cable|шнур|cord/.test(s)) return 'ups';
  if (isBattery) return 'bat';
  if (!isForUps && !isUpsAcc && /\bups\b|ибп|бесперебойн|ehtiyat\s*qida/.test(s)) return 'ups';
  return '';
}

function matchCatalog(catId, catalogItems, { cats, regex, excludeRegex, filter, scoreFn, brand, mp, ch } = {}) {
  if (!Array.isArray(catalogItems) || !catalogItems.length) return null;
  const br = (brand && brand !== 'any' && brand !== 'other') ? String(brand).toLowerCase() : '';
  const allowedCats = Array.isArray(cats) && cats.length ? cats : [catId];
  let best = null;
  let bestScore = -1;
  for (const p of catalogItems) {
    if (!p || p.active === false) continue;
    const price = Number(p.price);
    if (!Number.isFinite(price) || price <= 0) continue;
    const hay = `${p.name || ''} ${p.sku || ''}`.toLowerCase();
    const pCat = normalizeShopCat(p.cat, hay);
    if (!allowedCats.includes(pCat) && !(catId === 'racks' && pCat === 'other')) continue;
    if (regex && !regex.test(hay)) continue;
    if (excludeRegex && excludeRegex.test(hay)) continue;
    if (filter && !filter(p, hay, pCat)) continue;

    let score = 2;
    if (p.inStock !== false) score += 1;
    if (br && hay.includes(br)) score += 4;
    if (mp) {
      const mpRx = new RegExp(`(?:^|[^a-zа-яёəöüşçğı0-9])${mp}\\s?(?:mp|мп)(?=$|[^a-zа-яёəöüşçğı0-9])`, 'i');
      if (mpRx.test(hay)) score += 2;
    }
    if (ch) {
      const chRx = new RegExp(`(\\b${ch}[\\s-]?(?:кан|kan)|[-/]${ch}[pq]?\\b|\\b${ch}ch\\b)`, 'i');
      if (chRx.test(hay)) score += 3;
    }
    if (scoreFn) score += Number(scoreFn(p, hay)) || 0;
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  }
  return best;
}

export function computeEstimate(rawCatId, rawAnswers = {}, catalogItems = [], lang = 'az', opts = {}) {
  const isRu = lang === 'ru';
  const catId = normalizeShopCat(rawCatId);
  const a = rawAnswers || {};
  const serviceIntent = opts.serviceIntent || 'turnkey';
  const isBuyOnly = serviceIntent === 'buy';
  const pcs = isRu ? 'шт.' : 'əd.';
  const m = isRu ? 'м' : 'm';

  if (catId === 'other') {
    const desc = String(a.desc || '').trim();
    const summaryLines = desc ? [{ label: isRu ? 'Описание' : 'Təsvir', value: desc }] : [];
    return {
      catId: 'other',
      equipItems: [],
      accItems: [],
      kitItems: [],
      equipMin: 0,
      equipMax: 0,
      accMin: 0,
      accMax: 0,
      workMin: 0,
      workMax: 0,
      totalMin: 0,
      totalMax: 0,
      currency: 'AZN',
      summaryLines,
      isIndicative: true
    };
  }

  const equipItems = [];
  const accItems = [];
  let workBand = [0, 0];

  const makeLine = (isAcc, key, ruN, azN, ruD, azD, qty, unit, fallbackBand, matchOpts) => {
    const q = Math.max(1, Number(qty) || 1);
    const matched = matchOpts ? matchCatalog(catId, catalogItems, matchOpts) : null;
    let unitPriceMin, unitPriceMax, unitPrice, isIndicative, catalogId = '', matchedName = '', matchedSku = '';
    if (matched) {
      const mp = Number(matched.price);
      unitPriceMin = mp;
      unitPriceMax = mp;
      unitPrice = mp;
      isIndicative = false;
      catalogId = matched.id || '';
      matchedName = matched.name || '';
      matchedSku = matched.sku || '';
    } else {
      unitPriceMin = Number(fallbackBand[0]) || 1;
      unitPriceMax = Number(fallbackBand[1]) || unitPriceMin;
      unitPrice = roundClean((unitPriceMin + unitPriceMax) / 2);
      isIndicative = true;
    }
    const baseName = isRu ? ruN : azN;
    const displayName = matched ? matchedName : baseName;
    return {
      key,
      id: `wiz_${catId}_${key}`,
      catalogId,
      name: displayName,
      desc: isRu ? ruD : azD,
      qty: q,
      unit,
      unitPriceMin,
      unitPriceMax,
      unitPrice,
      totalMin: Math.round(unitPriceMin * q),
      totalMax: Math.round(unitPriceMax * q),
      fromCatalog: Boolean(matched),
      isIndicative,
      matchedName,
      matchedSku,
      on: true,
      isKit: !isAcc,
      isAcc: Boolean(isAcc)
    };
  };

  const addEq = (key, ruN, azN, ruD, azD, qty, unit, band, matchOpts) =>
    equipItems.push(makeLine(false, key, ruN, azN, ruD, azD, qty, unit, band, matchOpts));
  const addAcc = (key, ruN, azN, ruD, azD, qty, unit, band, matchOpts) =>
    accItems.push(makeLine(true, key, ruN, azN, ruD, azD, qty, unit, band, matchOpts));

  if (catId === 'cctv') {
    const cams = wizCamCount(a);
    const ch = wizNvrChannels(a);
    const mpNum = wizMpNum(a);
    const isAnalog = a.sys === 'analog';
    const br = a.brand;
    const avgMMap = { flat: 15, apt: 15, house: 25, office: 20, enterprise: 35, transport: 8, other: 20 };
    const perCamM = avgMMap[a.obj || opts.objectType] || 20;
    const cabFactor = a.cab === 'done' ? 0 : (a.cab === 'partial' ? 0.5 : 1);
    const totalM = Math.ceil((cams * perCamM * cabFactor) / 10) * 10;

    const camBand = isAnalog
      ? (mpNum <= 2 ? [45, 75] : mpNum <= 5 ? [65, 105] : [110, 160])
      : (mpNum <= 2 ? [85, 125] : mpNum <= 5 ? [120, 175] : mpNum === 6 ? [165, 230] : [210, 320]);

    addEq(
      'cam',
      `${isAnalog ? 'HD-TVI/CVI' : 'IP'} камера ${mpNum} МП`,
      `${isAnalog ? 'HD-TVI/CVI' : 'IP'} kamera ${mpNum} MP`,
      isAnalog ? 'Аналоговая камера высокой чёткости' : 'Цифровая IP-камера с ночной ИК/ColorVu подсветкой',
      isAnalog ? 'Yüksək aydınlıqlı analoq kamera' : 'Gecə çəkilişli rəqəmsal IP kamera',
      cams,
      pcs,
      camBand,
      {
        regex: isAnalog ? /turbo hd|hd-tvi|hdtvi|hd-cvi|hdcvi|ahd|ds-2ce|hac-|аналог.*камер|analoq.*kamera/ : /камер|kamera|camera|ds-2cd|ipc-|bullet|turret|dome|ptz|colorvu|acusense/,
        excludeRegex: isAnalog ? /видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|recorder|\bnvr\b|\bdvr\b|\bxvr\b|коробк|qutu|box|кронштейн|kronşteyn|bracket|кабел|kabel|cable|блок\s*питан|qida|psu/ : /видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|recorder|\bnvr\b|\bdvr\b|\bxvr\b|turbo hd|hd-tvi|hdtvi|hd-cvi|hdcvi|ahd|ds-2ce|hac-|коробк|qutu|box|кронштейн|kronşteyn|bracket|коммутатор|kommutator|switch|qida|psu|кабел|kabel|cable|anpr/,
        brand: br,
        mp: mpNum
      }
    );

    const nvrBands = isAnalog
      ? { 4: [110, 160], 8: [160, 240], 16: [260, 380], 32: [450, 680], 64: [900, 1300] }
      : { 4: [170, 250], 8: [280, 380], 16: [420, 620], 32: [720, 1100], 64: [1350, 2100] };
    const nvrQty = Math.max(1, Math.ceil(cams / 64));
    const nvrBand = nvrBands[ch >= 64 ? 64 : ch] || nvrBands[8];

    addEq(
      'nvr',
      `${isAnalog ? 'Видеорегистратор DVR/XVR' : 'Сетевой видеорегистратор NVR'} (${ch} кан.)`,
      `${isAnalog ? 'DVR/XVR videoqeydiyyatçı' : 'IP NVR videoqeydiyyatçı'} (${ch} kan.)`,
      'Запись архива и удалённый просмотр со смартфона',
      'Arxiv yazısı və telefondan canlı izləmə',
      nvrQty,
      pcs,
      nvrBand,
      {
        regex: isAnalog ? /\bdvr\b|\bxvr\b|hqhi|huhi|ids-72|(?:tvi|cvi|ahd|аналог|analoq).*(?:видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|recorder)/ : /видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|recorder|\bnvr\b|ds-7[67]/,
        excludeRegex: isAnalog ? /\bnvr\b|камер|kamera|camera/ : /\bdvr\b|\bxvr\b|hqhi|камер|kamera|camera/,
        brand: br,
        ch
      }
    );

    addAcc('acc_box', 'Монтажные распределительные коробки', 'Montaj paylayıcı qutular', `По 1 коробке на каждую из ${cams} камер`, `Hər ${cams} kameraya 1 qutu`, cams, pcs, [5, 9], { cats: ['racks', 'cctv'], regex: /монтажная коробка|распаечная коробка|montaj\s*(?:paylayıcı\s*)?qut|paylayıcı\s*qut|junction\s*box|mounting\s*box|ds-1280|ds-1273|pfa13/ });
    if (!isAnalog) {
      addAcc('acc_rj45', 'Разъёмы RJ-45 (коннекторы Cat5e/6)', 'RJ-45 başlıqlar (Cat5e/6)', 'По 2 разъёма на камеру + запас', 'Hər kameraya 2 başlıq + ehtiyat', cams * 2 + 4, pcs, [0.5, 1]);
      const swPorts = cams <= 4 ? 4 : (cams <= 8 ? 8 : 16);
      const swQty = Math.ceil(cams / swPorts);
      const swBand = swPorts <= 4 ? [65, 95] : (swPorts <= 8 ? [115, 165] : [220, 320]);
      addAcc('acc_poe', `PoE-коммутатор ${swPorts}-портовый`, `${swPorts}-portlu PoE kommutator`, 'Питание и передача данных для IP-камер по одному кабелю', 'IP kameralar üçün bir kabellə qidalanma və data', swQty, pcs, swBand, { cats: ['network', 'cctv'], regex: /poe.*(коммутатор|kommutator|switch)|(коммутатор|kommutator|switch).*poe|sg108pe/, excludeRegex: /видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|\bnvr\b|\bdvr\b|\bxvr\b|камер|kamera|camera|ds-2c|точк.*доступ|giriş\s*nöqtə|access\s*point/ });
      if (totalM > 0) {
        addAcc('acc_utp', 'Кабель UTP Cat5e / Cat6 (витая пара)', 'UTP Cat5e / Cat6 kabel', `Средний расчёт ~${Math.round(perCamM * cabFactor)} м на камеру (${cams} камер)`, `Orta hesabla ~${Math.round(perCamM * cabFactor)} m / kamera (${cams} kamera)`, totalM, m, [1.2, 1.8], { cats: ['network', 'racks', 'cctv'], regex: /utp|cat6|cat5e|витая\s*пара/, excludeRegex: /коммутатор|kommutator|switch|роутер|router|маршрутизатор|marşrutlaşdırıcı|камер|kamera|camera|патч-?панел|patch-?panel|патч-?корд|patch-?kord|patch-?cord|розетк|rozetka|коннектор|konnektor|connector|başlıq/ });
      }
    } else {
      addAcc('acc_bnc', 'BNC-разъёмы (видеосигнал)', 'BNC başlıqlar (video)', 'По 2 разъёма на каждую аналоговую камеру', 'Hər analoq kameraya 2 başlıq', cams * 2, pcs, [1.5, 2.5]);
      addAcc('acc_dc', 'Разъёмы питания DC 12В', 'DC 12V qidalanma başlıqları', 'Для подключения питания камер и блока', 'Kamera və qida blokunun qoşulması üçün', cams * 2, pcs, [1, 2]);
      addAcc('acc_psu', 'Блок питания 12В (распределительный бокс)', '12V qida bloku (paylayıcı qutu)', 'Питание аналоговых камер с запасом по току', 'Analoq kameralar üçün ehtiyat güclü qidalanma', Math.max(1, Math.ceil(cams / 8)), pcs, [35, 65]);
      if (totalM > 0) {
        addAcc('acc_coax', 'Комбинированный кабель (коаксиальный + питание)', 'Kombinə edilmiş kabel (koaksial + qida)', `Средний расчёт ~${Math.round(perCamM * cabFactor)} м на камеру (${cams} камер)`, `Orta hesabla ~${Math.round(perCamM * cabFactor)} m / kamera (${cams} kamera)`, totalM, m, [1.1, 1.7]);
      }
    }

    const archTb = Number(a.arch);
    if (Number.isFinite(archTb) && archTb > 0) {
      const hddUnit = archTb > 8 ? 8 : archTb;
      const hddQty = archTb > 8 ? Math.ceil(archTb / 8) : 1;
      const hddBands = { 1: [95, 125], 2: [135, 175], 4: [215, 275], 6: [310, 390], 8: [410, 510] };
      const hddBand = hddBands[hddUnit] || [135, 175];
      const approxD = daysLabel(calcArchiveDays(hddUnit * hddQty, cams, mpNum), lang);
      addAcc('acc_hdd', `Жёсткий диск для видеонаблюдения (WD Purple / SkyHawk ${hddUnit} ТБ)`, `Videomüşahidə sərt diski (WD Purple / SkyHawk ${hddUnit} TB)`, `Ориентировочно ${approxD} записи`, `Təxminən ${approxD} arxiv`, hddQty, pcs, hddBand, { regex: /wd purple|skyhawk|hdd|ж[её]стк\S*\s+диск|sərt\s*disk/, excludeRegex: /видеорегистратор|videoqeydiyyatçı|qeydiyyatçı|\bnvr\b|\bdvr\b|\bxvr\b/ });
    }
    addAcc('acc_patch', 'HDMI-кабель и патч-корд для подключения регистратора', 'HDMI kabel və patch-kord (qeydiyyatçı üçün)', 'Подключение регистратора к монитору и роутеру', 'Qeydiyyatçının monitora və routerə qoşulması', 1, pcs, [12, 22]);
    workBand = a.cab === 'done' ? [25 * cams + 40, 40 * cams + 75] : [35 * cams + 40, 55 * cams + 80];
  } else if (catId === 'intercom') {
    const isIp = a.sys !== 'analog';
    const isPeep = a.cfg === 'peep';
    if (isPeep) {
      addEq('peep', 'Умный видеоглазок Wi-Fi', 'Ağıllı Wi-Fi videogözcük', 'Установка в дверь с просмотром со смартфона', 'Qapıya quraşdırma və telefondan izləmə', 1, pcs, [190, 290], { filter: (_, hay) => classifyIntercomRole(hay) === 'peep', brand: a.brand });
    } else {
      const kitOpts = { filter: (_, hay) => classifyIntercomRole(hay) === 'kit', brand: a.brand };
      const kitMatch = a.cfg === '1_1' ? matchCatalog(catId, catalogItems, kitOpts) : null;
      if (kitMatch) {
        addEq('kit', kitMatch.name, kitMatch.name, 'Готовый комплект домофона (панель + монитор)', 'Hazır domofon dəsti (panel + monitor)', 1, pcs, [340, 460], kitOpts);
      } else {
        const panQty = a.cfg === '2_1' ? 2 : 1;
        const monQty = a.cfg === '1_2' ? 2 : 1;
        const panBand = a.obj === 'multi' ? [450, 850] : (isIp ? [170, 250] : [85, 130]);
        const monBand = isIp ? [210, 300] : [130, 200];
        addEq('panel', isIp ? 'IP вызывная панель (IP65)' : 'Вызывная панель видеодомофона', isIp ? 'IP çağırış paneli (IP65)' : 'Analoq çağırış paneli', 'Влагозащищённый корпус с ИК-подсветкой', 'Yağışa davamlı korpus və gecə görünüşü', panQty, pcs, panBand, {
          filter: (_, hay) => classifyIntercomRole(hay) === 'panel',
          scoreFn: (_, hay) => (isIp ? (/\bip\b|poe|wi-?fi|ds-kv|vto|akuvox|e12/.test(hay) ? 1 : 0) : (/аналог|analog|4-провод|4 naqil/.test(hay) ? 1 : 0)),
          brand: a.brand
        });
        addEq('mon', isIp ? 'IP-монитор домофона (Wi-Fi / PoE)' : 'Монитор видеодомофона 7"', isIp ? 'IP domofon monitoru (Wi-Fi / PoE)' : '7" videodomofon monitoru', 'Сенсорный экран, переадресация на телефон', 'Sensor ekran, telefona yönləndirmə', monQty, pcs, monBand, {
          filter: (_, hay) => classifyIntercomRole(hay) === 'mon',
          scoreFn: (_, hay) => (isIp ? (/\bip\b|poe|wi-?fi|ds-kh|vth|akuvox|c31/.test(hay) ? 1 : 0) : (/аналог|analog|4-провод|4 naqil/.test(hay) ? 1 : 0)),
          brand: a.brand
        });
      }
    }
    if (a.lock === 'lock_cab') {
      addAcc('lock', 'Электрозамок (магнитный / механический) + кронштейн', 'Elektron kilid (maqnit / mexaniki) + kronşteyn', 'Для удалённого открытия калитки или двери', 'Qapının uzaqdan açılması üçün', 1, pcs, [75, 130]);
      addAcc('psu', 'Блок питания 12В + кнопка выхода', '12V qida bloku + çıxış düyməsi', 'Питание замка и выход изнутри', 'Kilidin qidalanması və daxildən çıxış', 1, pcs, [35, 60]);
    }
    if (a.lock !== 'ready') {
      addAcc('cab', isIp ? 'Кабель UTP Cat6 (витая пара)' : 'Кабель 4-жильный для домофона + питание', isIp ? 'UTP Cat6 kabel' : 'Domofon üçün 4 naqilli kabel', 'Средний расчёт линии от панели до монитора', 'Paneldən monitora orta məsafə', a.obj === 'house' ? 30 : 15, m, [1.2, 1.8]);
    }
    addAcc('mnt', 'Козырёк / монтажный короб и крепёж', 'Yağış qoruyucu / montaj qutusu və bərkidici', 'Защита вызывной панели и аккуратный монтаж', 'Çağırış panelinin qorunması və səliqəli montaj', 1, pcs, [15, 30]);
    workBand = [60 + (a.lock === 'lock_cab' ? 45 : 0) + (a.cfg === '1_2' ? 30 : 0), 110 + (a.lock === 'lock_cab' ? 80 : 0) + (a.cfg === '1_2' ? 50 : 0)];
  } else if (catId === 'network') {
    const apCnt = a.area === 'xl' ? 5 : (a.area === 'l' ? 3 : (a.area === 'm' ? 2 : 1));
    const rBand = a.task === 'lte' ? [180, 350] : (a.area === 'xl' || a.area === 'l' ? [210, 360] : (a.area === 'm' ? [140, 230] : [95, 160]));
    addEq('router', a.task === 'lte' ? '4G/5G роутер / маршрутизатор' : 'Маршрутизатор (роутер)', a.task === 'lte' ? '4G/5G router' : 'Əsas router (marşrutlaşdırıcı)', 'Стабильное распределение интернета и VPN', 'Stabil internet paylanması və VPN', 1, pcs, rBand, {
      regex: /роутер|router|маршрутизатор|marşrutlaşdırıcı|mikrotik|keenetic|cudy/,
      excludeRegex: /коммутатор|kommutator|switch|точк.*доступ|giriş\s*nöqtə|access\s*point|mesh|\bap\b|\beap\d|\bcap\b|u6|utp|кабел|kabel|cable/,
      brand: a.brand
    });
    if (a.task !== 'lan' && a.task !== 'lte') {
      addEq('ap', 'Wi-Fi точка доступа / Mesh-узел', 'Wi-Fi giriş nöqtəsi / Mesh', 'Рассчитано под выбранную площадь без мёртвых зон', 'Ölü zonalar olmadan seçilmiş sahəyə uyğun', apCnt, pcs, [160, 260], {
        regex: /точк.*доступ|giriş\s*nöqtə|access\s*point|u6|unifi|mesh|\bap\b|\beap\d|\bcap\b/,
        excludeRegex: /коммутатор|kommutator|switch|роутер|router|маршрутизатор|marşrutlaşdırıcı|dream\s*router|кабел|kabel|cable|utp/,
        brand: a.brand
      });
    }
    if (apCnt >= 2 || a.task === 'combo' || a.task === 'lan') {
      const ports = apCnt >= 4 ? 16 : 8;
      addAcc('sw', `PoE-коммутатор ${ports}-портовый`, `${ports}-portlu PoE kommutator`, 'Питание точек доступа и проводных розеток', 'Giriş nöqtələri və LAN rozetkaları üçün', 1, pcs, apCnt >= 4 ? [220, 330] : [115, 165], {
        regex: /poe.*(коммутатор|kommutator|switch)|(коммутатор|kommutator|switch).*poe|коммутатор|kommutator|switch|sg108pe/,
        excludeRegex: /точк.*доступ|giriş\s*nöqtə|access\s*point|роутер|router|маршрутизатор|marşrutlaşdırıcı/
      });
    }
    if (a.cab !== 'done') {
      const baseM = a.area === 'xl' ? 200 : (a.area === 'l' ? 120 : (a.area === 'm' ? 70 : 40));
      const cabM = a.cab === 'partial' ? Math.round(baseM / 2) : baseM;
      addAcc('utp', 'Кабель UTP Cat6 (100% медь)', 'UTP Cat6 kabel (100% mis)', 'Прокладка линий до точек доступа и розеток', 'Giriş nöqtələri və rozetkalara xətlər', cabM, m, [1.2, 1.8], {
        regex: /utp|cat6|cat5e|витая\s*пара/,
        excludeRegex: /коммутатор|kommutator|switch|роутер|router|маршрутизатор|marşrutlaşdırıcı|камер|kamera|camera|патч-?панел|patch-?panel|патч-?корд|patch-?kord|patch-?cord|розетк|rozetka|коннектор|konnektor|connector|başlıq/
      });
    }
    addAcc('rj', 'Коннекторы RJ-45 + патч-корды', 'RJ-45 başlıqlar + patch-kordlar', 'Обжим и подключение оборудования', 'Qoşulma və sıxma üçün', apCnt * 4 + 4, pcs, [1.5, 2.5]);
    if (a.task === 'combo' || a.task === 'lan') {
      addAcc('sock', 'Интернет-розетки RJ-45 Cat6', 'RJ-45 Cat6 internet rozetkaları', 'Для стационарных ПК, ТВ и рабочих мест', 'PC, TV və iş masaları üçün', apCnt * 2, pcs, [10, 18]);
    }
    const apWorkMin = (a.task === 'lan' || a.task === 'lte') ? 0 : apCnt * 30;
    const apWorkMax = (a.task === 'lan' || a.task === 'lte') ? 0 : apCnt * 50;
    workBand = [50 + apWorkMin + (a.cab === 'done' ? 0 : 40), 90 + apWorkMax + (a.cab === 'done' ? 0 : 110)];
  } else if (catId === 'alarm') {
    const zones = a.scale === 'xl' ? 20 : (a.scale === 'l' ? 12 : (a.scale === 'm' ? 6 : 3));
    const doors = a.scale === 'xl' ? 6 : (a.scale === 'l' ? 4 : (a.scale === 'm' ? 2 : 1));
    if (a.task !== 'skud') {
      addEq('hub', 'Централь сигнализации (Hub)', 'Siqnalizasiya mərkəzi (Hub)', 'Мозг системы с GSM/Ethernet оповещением', 'GSM/Ethernet bildirişli əsas blok', 1, pcs, [220, 360], {
        regex: /hub|ax pro|ds-pwa|централь|siqnalizasiya\s*mərkəz|mərkəz|control\s*panel|alarm\s*panel/,
        excludeRegex: /датчик|sensor|detektor|detector|сирена|sirena|\bsiren\b|замок|kilid|контроллер|kontroller|терминал|terminal/,
        brand: a.brand
      });
      addEq('sens', 'Комплект датчиков (движение / открытие / протечка)', 'Sensor dəsti (hərəkət / açılma / su sızması)', 'Ориентировочно по выбранному числу зон', 'Seçilmiş zona sayına uyğun təxmini', zones, pcs, [55, 90], {
        regex: /датчик|motionprotect|doorprotect|сенсор|sensor|detektor|detector/,
        excludeRegex: /контроллер|kontroller|controller|терминал|terminal|сирена|sirena|\bsiren\b|\bhub\b|централь|mərkəz/,
        brand: a.brand
      });
      addAcc('sir', 'Сирена оповещения (внутренняя / уличная)', 'Xəbərdarlıq sirenası (daxili / çöl)', 'Звуковое и световое оповещение при тревоге', 'Həyəcan zamanı səs və işıq siqnalı', 1, pcs, [65, 110], { regex: /сирена|sirena|\bsiren\b/, brand: a.brand });
    }
    if (a.task === 'skud' || a.task === 'combo') {
      addEq('ctrl', 'Контроллер / терминал СКУД', 'SKUD kontroller / terminal', 'Распознавание лиц, отпечатка или карт', 'Üz, barmaq izi və ya kartla keçid', doors, pcs, [160, 280], { regex: /контроллер|kontroller|controller|терминал|terminal|ds-k1|считывател|oxuyucu|reader/, brand: a.brand });
      addAcc('lk', 'Электрозамок + кнопка выхода + блок питания 12В', 'Elektron kilid + çıxış düyməsi + 12V qida bloku', 'Комплект на каждую точку прохода', 'Hər keçid qapısı üçün dəst', doors, pcs, [95, 155]);
      addAcc('crd', 'Карты / брелоки доступа (комплект)', 'Keçid kartları / breloklar', 'Для сотрудников и пользователей', 'İşçilər və istifadəçilər üçün', doors * 10, pcs, [1.5, 3]);
    }
    addAcc('bat', 'Резервный аккумулятор 12В 7А·ч', 'Ehtiyat akkumulyator 12V 7Ah', 'Автономная работа при отключении света', 'İşıq söndükdə avtonom iş üçün', 1, pcs, [25, 45]);
    workBand = [
      70 + (a.task !== 'skud' ? zones * 15 : 0) + (a.task === 'skud' || a.task === 'combo' ? doors * 65 : 0),
      120 + (a.task !== 'skud' ? zones * 25 : 0) + (a.task === 'skud' || a.task === 'combo' ? doors * 110 : 0)
    ];
  } else if (catId === 'smarthome') {
    const rooms = a.obj === 'house' ? 8 : (a.obj === 'office' ? 5 : 4);
    addEq('hub', 'Умный шлюз (Zigbee / Wi-Fi Hub)', 'Ağıllı şlüz (Zigbee / Wi-Fi Hub)', 'Связывает все датчики и сценарии', 'Bütün sensorları və ssenariləri birləşdirir', 1, pcs, [90, 160], {
      regex: /шлюз|şlüz|hub|gateway|zigbee/,
      excludeRegex: /реле|rele|relay|выключател|açar|switch|датчик|sensor|панель|panel/,
      brand: a.brand
    });
    addEq('rel', 'Умные реле / выключатели света', 'Ağıllı relelər / işıq açarları', 'По основным зонам объекта', 'Obyektin əsas zonalarına uyğun', rooms, pcs, [38, 68], {
      regex: /реле|rele|relay|выключател|açar|switch|dimmer|tuya|aqara/,
      excludeRegex: /шлюз|şlüz|hub|gateway|панель|panel|датчик|sensor|detektor|detector|tüstü|sızma|дым|протеч|kilid|замок|lock|motor|pərdə|штор/,
      brand: a.brand
    });
    if (a.ctrl === 'panel' || a.scope === 'full') {
      addEq('pnl', 'Настенная сенсорная панель управления', 'Divar sensor idarəetmə paneli', 'Быстрый доступ ко всем сценариям', 'Bütün ssenarilərə sürətli giriş', 1, pcs, [210, 350], { regex: /панель|panel|ekran|screen/, brand: a.brand });
    }
    if (a.scope === 'safety' || a.scope === 'full') {
      addAcc('leak', 'Датчики протечки / дыма', 'Su sızması / tüstü sensorları', 'Контроль безопасности 24/7', '24/7 təhlükəsizlik nəzarəti', Math.max(2, Math.round(rooms / 2)), pcs, [40, 75]);
    }
    if (a.scope === 'climate' || a.scope === 'full') {
      addAcc('clim', 'Умные термостаты / ИК-пульты', 'Ağıllı termostatlar / İQ pultlar', 'Управление кондиционерами и отоплением', 'Kondisioner və istilik idarəetməsi', Math.max(1, Math.round(rooms / 2)), pcs, [55, 95]);
    }
    addAcc('cons', 'Клеммы, кабель и монтажный крепёж', 'Klemmalar, kabel və montaj materialları', 'Для аккуратного подключения модулей', 'Modulların səliqəli qoşulması üçün', 1, pcs, [25, 50]);
    workBand = [80 + rooms * 20, 140 + rooms * 35];
  } else if (catId === 'electrical') {
    const mods = a.scale === 'xl' ? 36 : (a.scale === 'l' ? 36 : (a.scale === 'm' ? 24 : 12));
    const lines = a.scale === 'xl' ? 18 : (a.scale === 'l' ? 14 : (a.scale === 'm' ? 10 : 6));
    addEq('box', `Электрический щит (${mods} модулей)`, `Elektrik şiti (${mods} modul)`, 'Под расчётное количество линий с запасом', 'Ehtiyat yerlə xətt sayına uyğun', 1, pcs, mods <= 12 ? [35, 60] : (mods <= 24 ? [60, 100] : [95, 150]), { regex: /щит|şit|qutu|enclosure|panel/, excludeRegex: /реле|rele|relay/, brand: a.brand });
    addEq('rel', a.phase === '3p' ? 'Реле напряжения 3-фазное (380В)' : 'Реле напряжения Zubr (220В, 63A)', a.phase === '3p' ? '3 fazalı gərginlik relesi (380V)' : 'Zubr gərginlik relesi (220V, 63A)', 'Защита техники от скачков и обрыва нуля', 'Texnikanı gərginlik sıçrayışından qoruyur', 1, pcs, a.phase === '3p' ? [110, 170] : [55, 85], { regex: /реле|rele|relay|zubr|gərginlik/, brand: a.brand });
    addEq('brk', 'Автоматические выключатели + УЗО', 'Avtomatik açarlar + UZO', '16A на свет, 25A на розетки и защита от утечки', 'İşıq 16A, rozetka 25A və sızma qoruması', lines, pcs, [12, 24], { regex: /автомат|avtomat|узо|uzo|выключат|rcd|mcb|rcbo|breaker|difavtomat/, excludeRegex: /щит|şit|qutu|enclosure|avtomatlar\s+üçün|для\s+автомат/, brand: a.brand });
    if (a.task === 'led') {
      addEq('led', 'LED-светильники / лента + блоки питания', 'LED çıraqlar / lent + qida blokları', 'Освещение по зонам объекта', 'Obyekt zonaları üzrə işıqlandırma', lines, pcs, [28, 55]);
    }
    if (a.task === 'turnkey') {
      addAcc('cab', 'Силовой кабель NYM / ВВГнг (3×1.5 + 3×2.5)', 'Güc kabeli NYM / VVGng (3×1.5 + 3×2.5)', 'Ориентировочный метраж с гофрой', 'Qofra ilə təxmini metraj', lines * 15, m, [2.2, 3.5]);
    }
    addAcc('cons', 'Клеммы, шины, наконечники и крепёж', 'Klemmalar, şinlər və montaj materialları', 'Для безопасной и аккуратной сборки щита', 'Təhlükəsiz və səliqəli yığım üçün', 1, pcs, [25, 50]);
    workBand = [80 + lines * 15 + (a.task === 'turnkey' ? 150 : 0), 150 + lines * 30 + (a.task === 'turnkey' ? 350 : 0)];
  } else if (catId === 'monitors') {
    const q = a.qty === '5p' ? 4 : (a.qty === '3_4' ? 3 : (a.qty === '2' ? 2 : 1));
    const scrBand = a.use === 'wall' ? [1400, 2800]
      : a.use === 'proj' ? [650, 1200]
      : a.size === '22_27' ? [210, 350]
      : a.size === '32_43' ? [360, 590]
      : a.size === '50_65' ? [680, 1150]
      : [1350, 2300];
    addEq('screen', a.use === 'proj' ? 'Проектор + экран' : (a.use === 'wall' ? 'Дисплей видеостены / LED' : 'Профессиональный монитор / экран'), a.use === 'proj' ? 'Proyektor + ekran' : (a.use === 'wall' ? 'Videodivar / LED ekran' : 'Peşəkar monitor / ekran'), 'Подобран под выбранную диагональ и режим работы', 'Seçilmiş diaqonala və iş rejiminə uyğun', q, pcs, scrBand, {
      regex: /монитор|monitor|телевизор|televizor|\btv\b|(?:^|[^a-zа-яёəöüşçğı0-9])тв(?=$|[^a-zа-яёəöüşçğı0-9])|дисплей|display|ekran|screen|проектор|proyektor|projector|видеостен|videodivar|video\s*wall/,
      excludeRegex: /кронштейн|kronşteyn|bracket|кабель|kabel|cable|hdmi|удлинитель|uzadıcı|extender/,
      brand: a.brand
    });
    if (a.mount !== 'stand') {
      addAcc('mnt', 'Кронштейн для экрана (настенный / потолочный)', 'Ekran üçün kronşteyn (divar / tavan)', 'Под выбранную диагональ VESA', 'Seçilmiş VESA ölçüsünə uyğun', q, pcs, [30, 65]);
    }
    if (a.mount === 'ext') {
      addAcc('ext', 'HDMI-удлинитель по витой паре Cat6 (до 50–100 м)', 'Cat6 üzərindən HDMI uzadıcı (50–100 m)', 'Передача изображения без потерь на большое расстояние', 'Uzaq məsafəyə itkisiz görüntü ötürülməsi', q, pcs, [85, 150]);
    } else {
      addAcc('hdmi', 'Кабель HDMI 2.0 (4K) + силовой фильтр', 'HDMI 2.0 (4K) kabel + gərginlik filtri', 'Качественное подключение без помех', 'Keyfiyyətli qoşulma üçün', q, pcs, [18, 35]);
    }
    workBand = a.mount === 'stand' ? [20 * q, 35 * q] : [45 * q, 80 * q];
  } else if (catId === 'ups') {
    const va = a.power === '1500p' ? '3000VA Online' : (a.power === '1200' ? '2000VA' : (a.power === '600' ? '1500VA' : '1000VA'));
    const upsBand = a.form === 'mini' ? [75, 130]
      : a.power === '1500p' ? [680, 1150]
      : a.power === '1200' ? [340, 560]
      : a.power === '600' ? [210, 340]
      : a.power === '300' ? [115, 185]
      : [180, 300];
    addEq('ups', `ИБП (${va})`, `UPS (${va})`, 'Рассчитан под выбранную нагрузку с запасом', 'Seçilmiş yükə ehtiyatla hesablanıb', 1, pcs, upsBand, { filter: (_, hay) => classifyUpsRole(hay) === 'ups', brand: a.brand });
    if (a.time === '3_6h' || a.time === '8hp') {
      addAcc('bat', 'Внешние аккумуляторы AGM / LiFePO4 12В', 'Xarici AGM / LiFePO4 12V akkumulyatorlar', 'Для длительной автономной работы без света', 'Uzunmüddətli avtonom iş üçün', a.time === '8hp' ? 4 : 2, pcs, [130, 240], { filter: (_, hay) => classifyUpsRole(hay) === 'bat' });
    }
    if (a.form === 'rack') {
      addAcc('pdu', 'Блок розеток PDU 19" 1U + кабели IEC', 'PDU 19" 1U rozetka bloku + IEC kabellər', 'Аккуратное распределение питания в шкафу', 'Şkafda səliqəli enerji paylanması', 1, pcs, [55, 95]);
    }
    workBand = (a.time === '3_6h' || a.time === '8hp') ? [60, 120] : [30, 65];
  } else if (catId === 'audio') {
    const spkCnt = a.area === 'xl' ? 10 : (a.area === 'l' ? 8 : (a.area === 'm' ? 4 : 2));
    const ampBand = spkCnt >= 8 ? [480, 820] : (spkCnt >= 4 ? [290, 480] : [180, 310]);
    addEq('amp', 'Усилитель / трансляционный микшер', 'Gücləndirici / translyasiya mikşeri', 'С Bluetooth / USB и регулировкой зон', 'Bluetooth / USB və zona tənzimləməsi ilə', 1, pcs, ampBand, { regex: /усилител|gücləndirici|amplifier|микшер|mikşer|mixer|ресивер|resiver|receiver/, brand: a.brand });
    addEq('spk', 'Комплект колонок', 'Səsucaldan dəsti', 'Ориентировочное число под выбранную площадь', 'Seçilmiş sahəyə uyğun təxmini say', spkCnt, pcs, a.spk === 'sub' ? [140, 240] : [75, 135], { regex: /колонк|səsucaldan|speaker|динамик|dinamik|акустик|akustik|сабвуфер|sabvufer|subwoofer/, brand: a.brand });
    if (a.cab !== 'ready') {
      addAcc('cab', 'Акустический кабель 2×1.5 мм² (медь)', 'Akustik kabel 2×1.5 mm² (mis)', 'Прокладка линий до каждой колонки', 'Hər səsucaldana xətt çəkilişi', spkCnt * 15, m, [1.5, 2.5]);
    }
    if (a.cab === 'mic_cab') {
      addAcc('mic', 'Микрофон (настольный или радиомикрофон)', 'Mikrofon (masaüstü və ya radiomikrofon)', 'Для объявлений и выступлений', 'Elanlar və çıxışlar üçün', 1, pcs, [95, 180]);
    }
    workBand = [60 + spkCnt * 25, 110 + spkCnt * 45];
  } else if (catId === 'racks') {
    const qty = a.size === 'xl' ? 30 : (a.size === 'l' ? 20 : (a.size === 'm' ? 12 : 6));
    if (a.kind === 'rack') {
      const rBand = a.size === 'xl' ? [680, 1150] : (a.size === 'l' ? [360, 560] : (a.size === 'm' ? [220, 340] : [130, 210]));
      addEq('rack_cab', 'Телекоммуникационный шкаф 19"', '19" telekommunikasiya şkafı', 'Для размещения активного оборудования и кабелей', 'Aktiv avadanlıq və kabellərin yığılması üçün', 1, pcs, rBand, {
        regex: /шкаф|şkaf|rack|стойк|dayaq|kabinet|cabinet/,
        excludeRegex: /полк|rəf|shelf|органайзер|orqanayzer|патч|patch|pdu|розетк|rozetka/,
        brand: a.brand
      });
    } else if (a.kind === 'parts') {
      addEq('rack_parts', 'Комплект наполнения стойки 19"', '19" şkaf komplektləşdirmə dəsti', 'Полки, органайзеры и элементы крепления', 'Rəf, orqanayzer və bərkidicilər', 1, pcs, [90, 160], { regex: /полк|rəf|shelf|органайзер|orqanayzer|organizer|патч-?панел|patch-?panel|pdu/, brand: a.brand });
    } else {
      addEq('rack_box', a.env === 'out' ? 'Герметичные коробки IP65 (УФ-стойкие)' : 'Монтажные коробки / кабель-канал', a.env === 'out' ? 'IP65 germetik qutular (UV davamlı)' : 'Montaj qutuları / kabel kanalı', 'Расчёт под указанный объём', 'Seçilmiş həcmə uyğun', qty, pcs, a.env === 'out' ? [12, 22] : [6, 12], { regex: /коробк|qutu|box|канал|kanal|duct|tray/, brand: a.brand });
    }
    if (a.kind === 'rack' || a.kind === 'parts') {
      addAcc('pp', 'Патч-панель Cat6 19" + кабельный органайзер 1U', 'Cat6 19" patch-panel + 1U kabel orqanayzeri', 'Для аккуратной коммутации кабелей в шкафу', 'Şkafda səliqəli kabel yığımı üçün', 1, pcs, [45, 80]);
      addAcc('pdu', 'Блок розеток PDU 19" 1U + полка', 'PDU 19" 1U rozetka bloku + rəf', 'Питание и размещение оборудования', 'Avadanlıqların qidalanması və yerləşdirilməsi', 1, pcs, [55, 95]);
      addAcc('kit', 'Комплект крепежа M6 (винты + гайки + стяжки)', 'M6 montaj dəsti (bolt + qayka + bağlayıcı)', 'Для фиксации оборудования в направляющих', 'Avadanlığın bərkidilməsi üçün', 1, pcs, [12, 22]);
    } else {
      addAcc('gof', a.env === 'out' ? 'Гофра-труба ПНД уличная с протяжкой' : 'Гофра-труба ПВХ с протяжкой', a.env === 'out' ? 'Çöl üçün PND qofra boru' : 'Daxili PVX qofra boru', 'Защита кабельных трасс', 'Kabel xətlərinin qoruması', qty * 5, m, a.env === 'out' ? [1.4, 2.2] : [0.8, 1.4]);
    }
    workBand = a.kind === 'rack' ? (a.size === 'xl' ? [160, 280] : [75, 140]) : [45, 95];
  } else if (catId === 'barriers') {
    const isTurn = a.kind === 'turnstile';
    const units = a.width === '6p' ? 2 : 1;
    const mainBand = isTurn ? [1400, 2400] : (a.kind === 'gate' ? [750, 1350] : [1150, 1950]);
    addEq('bar_main', isTurn ? 'Турникет-трипод с контроллером' : (a.kind === 'gate' ? 'Комплект автоматики для ворот' : 'Автоматический шлагбаум со стрелой'), isTurn ? 'Kontrollerli tripod turniket' : (a.kind === 'gate' ? 'Darvaza avtomatikası dəsti' : 'Oxu ilə avtomatik şlaqbaum'), 'Базовый блок с приводом и блоком управления', 'Mühərrik və idarəetmə bloku ilə əsas dəst', units, pcs, mainBand, {
      regex: isTurn ? /турникет|turniket|turnstile|tripod/ : (a.kind === 'gate' ? /ворот|привод|darvaza|\bgate\b|avtomatika|motor/ : /шлагбаум|şlaqbaum|barrier/),
      excludeRegex: /пульт|pult|remote|брелок|brelok|стрела|фотоэлемент|fotoelement|опора|dayaq|карт|card/,
      filter: (_, hay) => {
        const hasOxu = /(?:^|[^a-zа-яёəöüşçğı0-9])oxu(?=$|[^a-zа-яёəöüşçğı0-9])/.test(hay);
        if (hasOxu && !/avtomatik|oxu\s+ilə|комплект|dəst/.test(hay)) return false;
        return true;
      },
      brand: a.brand
    });
    if (!isTurn) {
      addAcc('photo', 'Фотоэлементы безопасности + сигнальная лампа', 'Təhlükəsizlik fotoelementləri + siqnal lampası', 'Защита автомобиля от случайного закрытия стрелы', 'Avtomobili təsadüfi bağlanmadan qoruyur', 1, pcs, [85, 140]);
      if (a.width === '4_6' || a.width === '6p') {
        addAcc('rest', 'Стационарная опора (подставка) для стрелы', 'Ox üçün sabit dayaq', 'Снижает нагрузку на редуктор при длинной стреле', 'Uzun oxda reduktorun yükünü azaldır', 1, pcs, [65, 110]);
      }
    }
    if (a.access === 'remote') {
      addAcc('rem', 'Пульты-брелоки управления', 'İdarəetmə pult-brelokları', 'Базовый комплект (можно увеличить)', 'Əsas dəst (artırmaq olar)', 5, pcs, [18, 30]);
    } else if (a.access === 'anpr' || a.kind === 'anpr') {
      addAcc('anpr', 'Камера распознавания номеров (ANPR) + стойка', 'Nömrə tanıma kamerası (ANPR) + dayaq', 'Автоматический въезд по базе номеров', 'Baza üzrə avtomatik giriş', 1, pcs, [420, 720]);
    } else if (a.access === 'skud') {
      addAcc('skud', 'Считыватель / терминал СКУД + карты доступа', 'SKUD oxuyucu / terminal + keçid kartları', 'Контроль прохода сотрудников', 'İşçilərin keçid nəzarəti', 1, pcs, [190, 340]);
    }
    if (a.site === 'turnkey') {
      addAcc('pwr', 'Силовой кабель 3×2.5 + гофра ПНД уличная', 'Güc kabeli 3×2.5 + çöl PND qofra', 'Подводка питания 220В к тумбе', '220V enerjinin çəkilməsi', 30, m, [2.5, 4.0]);
    }
    workBand = [
      220 + (a.site === 'turnkey' ? 150 : 0) + ((a.access === 'anpr' || a.kind === 'anpr') ? 90 : 0),
      380 + (a.site === 'turnkey' ? 260 : 0) + ((a.access === 'anpr' || a.kind === 'anpr') ? 150 : 0)
    ];
  }

  const equipMin = equipItems.reduce((s, it) => s + it.totalMin, 0);
  const equipMax = equipItems.reduce((s, it) => s + it.totalMax, 0);
  const accMin = accItems.reduce((s, it) => s + it.totalMin, 0);
  const accMax = accItems.reduce((s, it) => s + it.totalMax, 0);
  const workMin = isBuyOnly ? 0 : Math.round(workBand[0]);
  const workMax = isBuyOnly ? 0 : Math.round(workBand[1]);
  const totalMin = equipMin + accMin + workMin;
  const totalMax = equipMax + accMax + workMax;

  const kitItems = [...equipItems, ...accItems].map(it => ({
    id: it.catalogId || it.id,
    key: it.key,
    catalogId: it.catalogId,
    name: it.name,
    desc: it.desc,
    price: it.unitPrice,
    priceMin: it.unitPriceMin,
    priceMax: it.unitPriceMax,
    unit: it.unit,
    qty: it.qty,
    cat: catId,
    isKit: it.isKit,
    isAcc: it.isAcc,
    fromCatalog: it.fromCatalog,
    isIndicative: it.isIndicative
  }));

  const summaryLines = formatQuizSummary(catId, a, lang);

  return {
    catId,
    equipItems,
    accItems,
    kitItems,
    equipMin,
    equipMax,
    accMin,
    accMax,
    workMin,
    workMax,
    totalMin,
    totalMax,
    currency: 'AZN',
    summaryLines,
    isIndicative: true
  };
}

/* localStorage Helpers */
const KEY_LANG = 'tm-reg-lang';
const KEY_DRAFT = 'tm-client-draft';
const KEY_CART = 'tm-shop-cart';

export function getLang(defaultLang = 'az') {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'az' || q === 'ru') return q;
  } catch (e) {}
  try {
    const saved = localStorage.getItem(KEY_LANG);
    if (saved === 'az' || saved === 'ru') return saved;
  } catch (e) {}
  return defaultLang === 'ru' ? 'ru' : 'az';
}
export const loadLang = getLang;

export function setLang(l) {
  const v = l === 'ru' ? 'ru' : 'az';
  try { localStorage.setItem(KEY_LANG, v); } catch (e) {}
  return v;
}
export const saveLang = setLang;

export function loadClientDraft() {
  try {
    const raw = localStorage.getItem(KEY_DRAFT);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return obj && typeof obj === 'object' ? obj : null;
  } catch (e) {
    return null;
  }
}
export const loadDraft = loadClientDraft;

export function saveClientDraft(patch = {}) {
  try {
    const prev = loadClientDraft() || {};
    const next = { ...prev, ...patch, ts: Date.now() };
    localStorage.setItem(KEY_DRAFT, JSON.stringify(next));
    return next;
  } catch (e) {
    return null;
  }
}
export const saveDraft = saveClientDraft;

export function clearClientDraft() {
  try { localStorage.removeItem(KEY_DRAFT); } catch (e) {}
}
export const clearDraft = clearClientDraft;

export function loadShopCart() {
  try {
    const raw = localStorage.getItem(KEY_CART);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter(x => x && x.id && x.name && Number(x.qty) > 0)
      .map(x => ({ ...x, qty: Number(x.qty) }));
  } catch (e) {
    return [];
  }
}
export const loadCart = loadShopCart;

export function saveShopCart(cart) {
  try {
    localStorage.setItem(KEY_CART, JSON.stringify(Array.isArray(cart) ? cart : []));
  } catch (e) {}
}
export const saveCart = saveShopCart;

export function clearShopCart() {
  try { localStorage.removeItem(KEY_CART); } catch (e) {}
}
export const clearCart = clearShopCart;
