/* =====================================================================
   UPGrade — логика сайта. Данные (товары, цены, контакты) в assets/data.js
   ===================================================================== */
(() => {
'use strict';
const T = window.THREE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isMobile = matchMedia('(max-width: 820px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = window.CONFIG, P = window.PRODUCTS, B = window.BUILDER;
const byId = Object.fromEntries(P.map((p) => [p.id, p]));
const icon = (n, cls = 'i') => `<svg class="${cls}"><use href="#i-${n}"/></svg>`;

/* ---------------- состояние (сохраняется в браузере) ---------------- */
const KEY = 'upg-demo-v1';
const S = Object.assign({ lang: 'ru', cur: 'uzs', cart: [], favs: [], ach: [], sound: false, build: null }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
if (!S.build) S.build = Object.assign({}, B.presets[1].pick);

/* ---------------- тексты RU / UZ ---------------- */
const I = {
  ru: {
    'nav.home': 'Главная', 'nav.catalog': 'Каталог', 'nav.builder': 'Конфигуратор', 'nav.upgrade': 'Апгрейд', 'nav.clubs': 'Клубы', 'nav.stores': 'Магазины',
    inv: 'Инвентарь', 'search.ph': 'Найти: PS5, Razer, мышка, кресло…',
    'hero.t1': 'Прокачай', 'hero.t2': 'свой сетап',
    'hero.lead': 'Игровые ПК, консоли, периферия и кресла от официальных партнёров Logitech, HyperX, Razer, Sony и ASUS. Соберём компьютер под твои игры и бесплатно привезём по Ташкенту.',
    'hero.cta1': 'Собрать ПК', 'hero.cta2': 'В каталог',
    'st.since': 'на рынке с', 'st.clubs': 'игровых клубов', 'st.tour': 'турнира', 'st.rate': 'рейтинг',
    'hero.hint': 'Нажимай <kbd>U</kbd><kbd>P</kbd><kbd>G</kbd> на своей клавиатуре —<br>3D-клавиатура повторит',
    'modes.eb': 'Выбери режим', 'modes.h': 'Что прокачиваем?', 'modes.p': 'Двадцать категорий в магазине: от коврика до топовой сборки. Нажми на режим, и каталог откроется сразу на нём.',
    'ex.eb': 'Сборка UPG изнутри', 'ex.h': 'Разбери компьютер по деталям', 'ex.p': 'Крути колесо мыши: каждая деталь выезжает и рассказывает, зачем она нужна. Так мы собираем ПК для клубов и турниров.',
    'ex.s0': 'Собранный корпус', 'ex.s0d': 'Прокрути вниз, чтобы разобрать.', 'ex.prog': 'РАЗБОРКА',
    'cfg.eb': 'Конфигуратор', 'cfg.h': 'Собери свой ПК', 'cfg.p': 'Выбери детали, и сразу увидишь цену, нужную мощность блока питания и сколько FPS будет в твоих играх.',
    'cat.eb': 'Лут', 'cat.h': 'Каталог', 'cat.p': 'Цвет рамки показывает «редкость» по цене: обычный, редкий, эпический и легендарный. Цены как в магазине.',
    'sort.pop': 'Сначала хиты', 'sort.asc': 'Дешевле', 'sort.desc': 'Дороже', 'sort.sale': 'Скидка больше',
    'up.eb': 'Сервис', 'up.h': 'Квест «Апгрейд»', 'up.p': 'Старый ПК тормозит? Заберём его, найдём слабое место, заменим детали и вернём к порогу.',
    'up.skin.eb': 'Скины для ПК', 'up.skin.h': 'Сделаем корпус как в игре', 'up.skin.p': 'Покраска, винилография, аэрография и RGB-подсветка под твой стиль, клан или любимую игру.',
    'up.t1': 'Покраска', 'up.t2': 'Винилография', 'up.t3': 'Аэрография', 'up.cta': 'Заказать апгрейд',
    'cl.eb': 'Киберспорт', 'cl.h': 'Технический партнёр турниров Узбекистана', 'cl.p': 'Отборочные и финалы играют на компьютерах UPG. Оснащаем компьютерные клубы под ключ: железо, мониторы, кресла, сеть и обслуживание.',
    'cl.n1': 'клубов оснащено', 'cl.n2': 'турнира проведено', 'cl.cta': 'Оснастить клуб', 'cl.on': 'НА UPG',
    'sh.eb': 'Точки сохранения', 'sh.h': 'Магазины и доставка', 'sh.p': 'Приходи потрогать технику или закажи доставку. По Ташкенту привезём бесплатно.',
    'ft.soc': 'Мы в соцсетях', 'ft.shop': 'Магазин', 'ft.sale': 'Скидки', 'ft.serv': 'Услуги', 'ft.club': 'Оснащение клубов', 'ft.deliv': 'Доставка', 'ft.cont': 'Контакты',
    'ft.demo': 'Демо-концепт редизайна сайта UPGrade. Сделано ZED. Не официальный сайт: товары и цены взяты с upg.uz 15.12.2026, фото товаров принадлежат правообладателям.',
    'dock.build': 'Сборка', 'dock.search': 'Поиск',
    sum: 'сум', all: 'Все', sale: 'Скидки', items: 'товаров', add: 'В инвентарь', added: 'В инвентаре', more: 'Подробнее',
    r_common: 'Обычный', r_rare: 'Редкий', r_epic: 'Эпический', r_legend: 'Легендарный',
    t_hit: 'Хит', t_new: 'New', t_pro: 'Pro', t_upg: 'UPG', empty: 'Ничего не нашли. Попробуй другой запрос или режим.',
    srch_hint: 'Часто ищут:', srch_none: 'Ничего не нашли',
    qv1: 'Бесплатная доставка по Ташкенту', qv2: 'Самовывоз: Навои 37 или ТРЦ Malika', qv3: 'Официальный партнёр бренда',
    // конфигуратор
    s_cpu: 'Процессор', s_gpu: 'Видеокарта', s_ram: 'Оперативная память', s_ssd: 'Накопитель', s_cool: 'Охлаждение', s_case: 'Корпус', s_psu: 'Блок питания',
    own: 'Своя сборка', b_tot: 'Итого за сборку', b_note: 'Корпус, кулеры и БП — цены UPG. Процессор, видеокарта, память и SSD — ориентировочно, точную цену назовёт менеджер.',
    b_power: 'Потребление', b_need: 'Нужен БП от', b_add: 'Сборку в инвентарь', b_ask: 'Спросить менеджера',
    w_psu: 'Блока питания мало для этой сборки. Возьми мощнее.', w_cool: 'Кулер не справится с этим процессором под нагрузкой.', w_bn: 'В 1080p процессор будет сдерживать видеокарту. Играй в 1440p или возьми процессор мощнее.',
    w_ok: 'Сборка сбалансирована, все детали совместимы.', w_low: 'мало', fps_note: 'FPS ориентировочный: высокие настройки, без DLSS.', board: 'Плата',
    // инвентарь
    inv_empty_h: 'Инвентарь пуст', inv_empty: 'Добавь лут из каталога или собери ПК в конфигураторе.', inv_go: 'Открыть каталог',
    total: 'Итого', checkout: 'Оформить заказ', next: 'Дальше', back: 'Назад к инвентарю', remove: 'убрать',
    f_name: 'Имя', f_phone: 'Телефон', f_deliv: 'Получение', f_pay: 'Оплата', f_com: 'Комментарий', f_send: 'Отправить заказ',
    d_pick1: 'Самовывоз', d_pick1s: 'ул. Навои, 37', d_pick2: 'Самовывоз', d_pick2s: 'ТРЦ Malika, магазин 24', d_tash: 'Доставка по Ташкенту', d_tashs: 'бесплатно', d_reg: 'По Узбекистану', d_regs: 'стоимость индивидуально, предоплата 100%',
    p_cash: 'Наличными', p_card: 'Картой', p_online: 'Онлайн-оплата', p_credit: 'Рассрочка',
    xp_lvl: 'Уровень', xp_to: 'до уровня', xp_max: 'Максимальный уровень', slots: 'слотов',
    lvls: ['Новичок', 'Боец', 'Ветеран', 'Элита', 'Легенда'],
    done_h: 'Заказ принят!', done_p: 'Менеджер UPG перезвонит в течение 5 минут и подтвердит наличие.', done_demo: 'Демо-режим: заявка никуда не отправлена.', done_ok: 'Отлично', order: 'Заказ',
    lead_upgrade: 'Заказать апгрейд', lead_upgrade_p: 'Опиши, что не так с ПК. Мастер перезвонит и скажет, что можно улучшить.',
    lead_club: 'Оснастить клуб', lead_club_p: 'Сколько мест планируешь и в каком районе? Подготовим смету под ключ.',
    lead_build: 'Консультация по сборке', lead_build_p: 'Отправим твою сборку менеджеру: он проверит наличие и точную цену.',
    lead_send: 'Отправить заявку', lead_done: 'Заявка отправлена!',
    ach: 'Достижение открыто', toast_add: 'Добавлено в инвентарь',
    a_first: ['Первый лут', 'Первый товар в инвентаре'], a_setup: ['Полный сетап', 'Товары из трёх разных категорий'], a_legend: ['Легендарный дроп', 'В инвентаре легендарный товар'],
    a_builder: ['Инженер', 'Собрал свой ПК в конфигураторе'], a_fav: ['Вишлист', 'Первый товар в избранном'], a_mech: ['Механик', 'Разобрал ПК до последней детали'], a_egg: ['Пасхалка', 'Набрал U-P-G на клавиатуре'],
    fav_h: 'Избранное', fav_empty: 'Нажми ♡ на карточке, чтобы сохранить товар.',
    q: [['Заберём ПК', 'Курьер приедет домой или в офис. Ехать никуда не нужно.'], ['Диагностика', 'Проверим всё железо и найдём, что тормозит систему.'], ['Апгрейд и ТО', 'Заменим слабые детали, нанесём новую термопасту, сравним температуры до и после.'], ['Вернём к порогу', 'Привезём обратно уже прокачанный компьютер.']],
    perks: [['С 2009 года', 'Больше 15 лет продаём игровое железо в Узбекистане.'], ['Официальный партнёр', 'Работаем напрямую с десятками мировых брендов.'], ['95% рейтинг', 'Больше 800 оценок покупателей на Яндекс Картах.'], ['Доставка и оплата', 'Бесплатно по Ташкенту, по всей республике, все виды оплаты.']],
    st_hours: 'Часы работы', st_route: 'Маршрут', st_call: 'Позвонить', deliv_h: 'Доставка', st_store: 'Магазин',
    dl: [['Самовывоз', 'бесплатно'], ['По Ташкенту', 'бесплатно'], ['По Узбекистану', 'индивидуально'], ['Предоплата по республике', '100%']],
    boot: ['UPG//OS v26.12', '> Подключение к складу', '> Загрузка лута', '> Калибровка RGB', '> Добро пожаловать, игрок'],
    parts: [
      ['Закалённое стекло', 'Боковая панель 4 мм: видно подсветку, не царапается.'],
      ['Вентиляторы ARGB', 'Три 120-мм вертушки гонят холодный воздух внутрь.'],
      ['Башенный кулер', 'Шесть тепловых трубок держат процессор холодным и тихим.'],
      ['Видеокарта', 'Главная по FPS. RTX 5070 Ti тянет 1440p на ультра.'],
      ['Память DDR5', '32 ГБ хватает на игру, Discord и стрим одновременно.'],
      ['NVMe SSD', 'Игра загружается за секунды, а не минуты.'],
      ['Процессор', 'Ryzen 7 7800X3D — лучший игровой процессор для киберспорта.'],
      ['Материнская плата', 'Связывает всё вместе. AM5 — с запасом на будущий апгрейд.'],
      ['Блок питания', 'Стабильное питание с запасом даже для RTX 5080.'],
      ['Корпус', 'Продуваемый корпус с местом под большую видеокарту.']
    ]
  },
  uz: {
    'nav.home': 'Bosh sahifa', 'nav.catalog': 'Katalog', 'nav.builder': 'Konfigurator', 'nav.upgrade': 'Apgreyd', 'nav.clubs': 'Klublar', 'nav.stores': 'Do‘konlar',
    inv: 'Inventar', 'search.ph': 'Qidirish: PS5, Razer, sichqoncha, kreslo…',
    'hero.t1': 'Setapingni', 'hero.t2': 'kuchaytir',
    'hero.lead': 'Logitech, HyperX, Razer, Sony va ASUS rasmiy hamkorlaridan o‘yin kompyuterlari, konsollar, periferiya va kreslolar. O‘yinlaringga mos kompyuter yig‘amiz va Toshkent bo‘ylab bepul yetkazamiz.',
    'hero.cta1': 'Kompyuter yig‘ish', 'hero.cta2': 'Katalogga',
    'st.since': 'bozorda', 'st.clubs': 'o‘yin klubi', 'st.tour': 'turnir', 'st.rate': 'reyting',
    'hero.hint': 'Klaviaturangda <kbd>U</kbd><kbd>P</kbd><kbd>G</kbd> ni bos —<br>3D-klaviatura takrorlaydi',
    'modes.eb': 'Rejimni tanla', 'modes.h': 'Nimani kuchaytiramiz?', 'modes.p': 'Do‘konda yigirmata toifa: gilamchadan tortib top yig‘magacha. Rejimni bos, katalog darhol shu yerda ochiladi.',
    'ex.eb': 'UPG yig‘masi ichidan', 'ex.h': 'Kompyuterni qismlarga ajrat', 'ex.p': 'Sichqoncha g‘ildiragini aylantir: har bir qism chiqib, nima uchun kerakligini aytadi. Klublar va turnirlar uchun shunday yig‘amiz.',
    'ex.s0': 'Yig‘ilgan korpus', 'ex.s0d': 'Ajratish uchun pastga aylantir.', 'ex.prog': 'AJRATISH',
    'cfg.eb': 'Konfigurator', 'cfg.h': 'O‘z kompyuteringni yig‘', 'cfg.p': 'Qismlarni tanla: narx, quvvat bloki va o‘yinlaringda qancha FPS bo‘lishini darhol ko‘rasan.',
    'cat.eb': 'O‘lja', 'cat.h': 'Katalog', 'cat.p': 'Ramka rangi narx bo‘yicha «noyoblik»ni ko‘rsatadi: oddiy, noyob, epik va afsonaviy. Narxlar do‘kondagidek.',
    'sort.pop': 'Avval xitlar', 'sort.asc': 'Arzonroq', 'sort.desc': 'Qimmatroq', 'sort.sale': 'Chegirma kattaroq',
    'up.eb': 'Servis', 'up.h': '«Apgreyd» kvesti', 'up.p': 'Eski kompyuter sekinmi? Olib ketamiz, zaif joyini topamiz, qismlarni almashtirib, eshigingizgacha qaytaramiz.',
    'up.skin.eb': 'Kompyuter skinlari', 'up.skin.h': 'Korpusni o‘yindagidek qilamiz', 'up.skin.p': 'Bo‘yash, vinilografiya, aerografiya va RGB yoritish — uslubing, klaning yoki sevimli o‘yining uchun.',
    'up.t1': 'Bo‘yash', 'up.t2': 'Vinilografiya', 'up.t3': 'Aerografiya', 'up.cta': 'Apgreyd buyurtma qilish',
    'cl.eb': 'Kibersport', 'cl.h': 'O‘zbekiston turnirlarining texnik hamkori', 'cl.p': 'Saralash va finallar UPG kompyuterlarida o‘tadi. Kompyuter klublarini to‘liq jihozlaymiz: temir, monitor, kreslo, tarmoq va xizmat.',
    'cl.n1': 'klub jihozlangan', 'cl.n2': 'turnir o‘tkazilgan', 'cl.cta': 'Klubni jihozlash', 'cl.on': 'UPG’DA',
    'sh.eb': 'Saqlash nuqtalari', 'sh.h': 'Do‘konlar va yetkazish', 'sh.p': 'Texnikani ushlab ko‘rish uchun kel yoki yetkazib berishni buyurt. Toshkent bo‘ylab bepul.',
    'ft.soc': 'Ijtimoiy tarmoqlar', 'ft.shop': 'Do‘kon', 'ft.sale': 'Chegirmalar', 'ft.serv': 'Xizmatlar', 'ft.club': 'Klublarni jihozlash', 'ft.deliv': 'Yetkazib berish', 'ft.cont': 'Kontaktlar',
    'ft.demo': 'UPGrade sayti redizaynining demo-konsepti. ZED tomonidan yaratilgan. Rasmiy sayt emas: mahsulot va narxlar upg.uz saytidan 15.12.2026 da olingan, rasmlar egalariga tegishli.',
    'dock.build': 'Yig‘ma', 'dock.search': 'Qidiruv',
    sum: 'so‘m', all: 'Hammasi', sale: 'Chegirmalar', items: 'mahsulot', add: 'Inventarga', added: 'Inventarda', more: 'Batafsil',
    r_common: 'Oddiy', r_rare: 'Noyob', r_epic: 'Epik', r_legend: 'Afsonaviy',
    t_hit: 'Xit', t_new: 'New', t_pro: 'Pro', t_upg: 'UPG', empty: 'Hech narsa topilmadi. Boshqa so‘rov yoki rejimni sinab ko‘r.',
    srch_hint: 'Ko‘p qidirishadi:', srch_none: 'Hech narsa topilmadi',
    qv1: 'Toshkent bo‘ylab bepul yetkazish', qv2: 'Olib ketish: Navoiy 37 yoki Malika SRM', qv3: 'Brendning rasmiy hamkori',
    s_cpu: 'Protsessor', s_gpu: 'Videokarta', s_ram: 'Operativ xotira', s_ssd: 'Disk', s_cool: 'Sovutish', s_case: 'Korpus', s_psu: 'Quvvat bloki',
    own: 'O‘z yig‘mam', b_tot: 'Yig‘ma narxi', b_note: 'Korpus, kulerlar va quvvat bloki — UPG narxlari. Protsessor, videokarta, xotira va SSD — taxminiy, aniq narxni menejer aytadi.',
    b_power: 'Iste’mol', b_need: 'Quvvat bloki kamida', b_add: 'Yig‘mani inventarga', b_ask: 'Menejerdan so‘rash',
    w_psu: 'Bu yig‘ma uchun quvvat bloki yetmaydi. Kuchliroqini ol.', w_cool: 'Kuler yuklama ostida bu protsessorni sovuta olmaydi.', w_bn: '1080p da protsessor videokartani cheklaydi. 1440p da o‘yna yoki kuchliroq protsessor ol.',
    w_ok: 'Yig‘ma muvozanatli, barcha qismlar mos.', w_low: 'kam', fps_note: 'FPS taxminiy: yuqori sozlamalar, DLSS’siz.', board: 'Plata',
    inv_empty_h: 'Inventar bo‘sh', inv_empty: 'Katalogdan o‘lja qo‘sh yoki konfiguratorda kompyuter yig‘.', inv_go: 'Katalogni ochish',
    total: 'Jami', checkout: 'Buyurtma berish', next: 'Davom etish', back: 'Inventarga qaytish', remove: 'olib tashlash',
    f_name: 'Ism', f_phone: 'Telefon', f_deliv: 'Qabul qilish', f_pay: 'To‘lov', f_com: 'Izoh', f_send: 'Buyurtmani yuborish',
    d_pick1: 'Olib ketish', d_pick1s: 'Navoiy ko‘chasi, 37', d_pick2: 'Olib ketish', d_pick2s: 'Malika SRM, 24-do‘kon', d_tash: 'Toshkent bo‘ylab', d_tashs: 'bepul', d_reg: 'O‘zbekiston bo‘ylab', d_regs: 'narxi alohida, 100% oldindan to‘lov',
    p_cash: 'Naqd', p_card: 'Karta', p_online: 'Onlayn to‘lov', p_credit: 'Muddatli to‘lov',
    xp_lvl: 'Daraja', xp_to: 'darajagacha', xp_max: 'Maksimal daraja', slots: 'slot',
    lvls: ['Yangi o‘yinchi', 'Jangchi', 'Veteran', 'Elita', 'Afsona'],
    done_h: 'Buyurtma qabul qilindi!', done_p: 'UPG menejeri 5 daqiqada qo‘ng‘iroq qilib, mavjudligini tasdiqlaydi.', done_demo: 'Demo-rejim: ariza hech qayerga yuborilmadi.', done_ok: 'Zo‘r', order: 'Buyurtma',
    lead_upgrade: 'Apgreyd buyurtmasi', lead_upgrade_p: 'Kompyuterda nima muammo borligini yoz. Usta qo‘ng‘iroq qilib, nimani yaxshilash mumkinligini aytadi.',
    lead_club: 'Klubni jihozlash', lead_club_p: 'Nechta joy va qaysi tumanda? To‘liq smeta tayyorlaymiz.',
    lead_build: 'Yig‘ma bo‘yicha maslahat', lead_build_p: 'Yig‘mangni menejerga yuboramiz: mavjudlik va aniq narxni tekshiradi.',
    lead_send: 'Ariza yuborish', lead_done: 'Ariza yuborildi!',
    ach: 'Yutuq ochildi', toast_add: 'Inventarga qo‘shildi',
    a_first: ['Birinchi o‘lja', 'Inventardagi birinchi mahsulot'], a_setup: ['To‘liq setap', 'Uch xil toifadagi mahsulotlar'], a_legend: ['Afsonaviy o‘lja', 'Inventarda afsonaviy mahsulot'],
    a_builder: ['Muhandis', 'Konfiguratorda kompyuter yig‘di'], a_fav: ['Istaklar', 'Sevimlilarga birinchi mahsulot'], a_mech: ['Mexanik', 'Kompyuterni oxirgi qismigacha ajratdi'], a_egg: ['Pasxalka', 'Klaviaturada U-P-G terdi'],
    fav_h: 'Sevimlilar', fav_empty: 'Mahsulotni saqlash uchun kartadagi ♡ ni bos.',
    q: [['Olib ketamiz', 'Kuryer uyga yoki ofisga keladi. Hech qayerga borish shart emas.'], ['Diagnostika', 'Butun temirni tekshirib, tizimni nima sekinlashtirayotganini topamiz.'], ['Apgreyd va TX', 'Zaif qismlarni almashtiramiz, yangi termopasta surtamiz, haroratni oldin va keyin solishtiramiz.'], ['Eshikkacha qaytaramiz', 'Kuchaytirilgan kompyuterni qaytarib olib kelamiz.']],
    perks: [['2009 yildan', '15 yildan ortiq O‘zbekistonda o‘yin texnikasi sotamiz.'], ['Rasmiy hamkor', 'O‘nlab jahon brendlari bilan to‘g‘ridan-to‘g‘ri ishlaymiz.'], ['95% reyting', 'Yandex Xaritalarda 800 dan ortiq xaridor bahosi.'], ['Yetkazish va to‘lov', 'Toshkent bo‘ylab bepul, butun respublika bo‘ylab, barcha to‘lov turlari.']],
    st_hours: 'Ish vaqti', st_route: 'Yo‘nalish', st_call: 'Qo‘ng‘iroq', deliv_h: 'Yetkazib berish', st_store: 'Do‘kon',
    dl: [['Olib ketish', 'bepul'], ['Toshkent bo‘ylab', 'bepul'], ['O‘zbekiston bo‘ylab', 'alohida'], ['Respublika bo‘ylab oldindan to‘lov', '100%']],
    boot: ['UPG//OS v26.12', '> Omborga ulanish', '> O‘ljani yuklash', '> RGB kalibrlash', '> Xush kelibsan, o‘yinchi'],
    parts: [
      ['Toblangan shisha', '4 mm yon panel: yoritish ko‘rinadi, tirnalmaydi.'],
      ['ARGB ventilyatorlar', 'Uchta 120 mm parrak sovuq havoni ichkariga haydaydi.'],
      ['Minora kuler', 'Oltita issiqlik trubkasi protsessorni sovuq va jim saqlaydi.'],
      ['Videokarta', 'FPS uchun asosiy. RTX 5070 Ti 1440p ni ultrada tortadi.'],
      ['DDR5 xotira', '32 GB o‘yin, Discord va strim uchun bir vaqtda yetadi.'],
      ['NVMe SSD', 'O‘yin daqiqalarda emas, soniyalarda yuklanadi.'],
      ['Protsessor', 'Ryzen 7 7800X3D — kibersport uchun eng yaxshi o‘yin protsessori.'],
      ['Ona plata', 'Hammasini birlashtiradi. AM5 — kelajakdagi apgreyd uchun zaxira bilan.'],
      ['Quvvat bloki', 'RTX 5080 uchun ham zaxirali barqaror quvvat.'],
      ['Korpus', 'Katta videokarta uchun joyli, yaxshi shamollatiladigan korpus.']
    ]
  }
};
const t = (k) => (I[S.lang][k] ?? I.ru[k] ?? k);
const catName = (k) => (window.CATS.find((c) => c.k === k) || {})[S.lang] || k;

/* ---------------- цены ---------------- */
const fmtN = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const money = (n) => (S.cur === 'usd' ? '$' + fmtN(n / C.USD_RATE) : fmtN(n) + ' ' + t('sum'));
const rarity = (p) => (p < 500000 ? 'common' : p < 1500000 ? 'rare' : p < 5000000 ? 'epic' : 'legend');
const imgUrl = (p) => (p.img ? C.IMG_BASE + p.img : '');

/* ---------------- звук (выключен по умолчанию) ---------------- */
let AC = null;
function sfx(type) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { click: [[880, 0, .04]], key: [[300 + Math.random() * 80, 0, .03]], add: [[660, 0, .07], [990, .07, .09]], ach: [[523, 0, .1], [659, .09, .1], [784, .18, .1], [1047, .27, .18]], open: [[440, 0, .05], [560, .05, .06]], warp: [[220, 0, .08], [330, .07, .08], [495, .14, .08], [740, .5, .12]] }[type] || [];
    notes.forEach(([f, d, len]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type === 'key' ? 'triangle' : 'square'; o.frequency.value = f;
      g.gain.setValueAtTime(0, AC.currentTime + d); g.gain.linearRampToValueAtTime(type === 'key' ? .05 : .04, AC.currentTime + d + .005);
      g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d + len);
      o.connect(g).connect(AC.destination); o.start(AC.currentTime + d); o.stop(AC.currentTime + d + len + .02);
    });
  } catch (e) { /* без звука */ }
}

/* ================================================================
   ЗАГРУЗКА
   ================================================================ */
function boot(done) {
  const el = $('#boot');
  if (sessionStorage.getItem('upg-booted') || reduce) { el.classList.add('done'); done(); return; }
  const lines = t('boot');
  $('#bootLines').innerHTML = lines.map((l, i) => `<div>${l}${i && i < lines.length - 1 ? ' … <b>OK</b>' : ''}</div>`).join('');
  const divs = $$('#bootLines div');
  divs.forEach((d, i) => setTimeout(() => { d.classList.add('on'); $('#bootBar').style.width = ((i + 1) / divs.length * 100) + '%'; }, 120 + i * 190));
  setTimeout(() => { el.classList.add('done'); sessionStorage.setItem('upg-booted', '1'); done(); }, 120 + divs.length * 190 + 250);
}

/* ================================================================
   ЯЗЫК И ВАЛЮТА
   ================================================================ */
function applyLang() {
  document.documentElement.lang = S.lang;
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === S.lang));
  $$('[data-cur]').forEach((b) => b.classList.toggle('on', b.dataset.cur === S.cur));
}
function rerenderAll() {
  applyLang(); renderModes(); renderChips(); renderCatalog(); renderBuilder(); renderCart(); renderStatic(); updateXP();
  if (window.__ex) window.__ex.parts.forEach((p, i) => { const [n, d] = t('parts')[i]; p.el.querySelector('b').textContent = n; p.el.querySelector('span').textContent = d; });
  exStepUpdate(window.__exStep ?? -1);
}
document.addEventListener('click', (e) => {
  const l = e.target.closest('[data-lang]'); if (l) { S.lang = l.dataset.lang; save(); rerenderAll(); sfx('click'); }
  const c = e.target.closest('[data-cur]'); if (c) { S.cur = c.dataset.cur; save(); rerenderAll(); sfx('click'); }
});

/* ================================================================
   ШАПКА, МЕНЮ, ПОИСК
   ================================================================ */
function initHeader() {
  const top = $('#top'); let last = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    top.classList.toggle('scrolled', y > 30);
    top.classList.toggle('hide', y > last && y > 500 && !document.body.classList.contains('lock'));
    last = y;
  }, { passive: true });
  // активный пункт меню
  ['catalog', 'builder', 'upgrade', 'clubs', 'stores'].forEach((id) => {
    ScrollTrigger.create({ trigger: '#' + id, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => { $$('#nav a').forEach((a) => a.classList.toggle('on', s.isActive && a.getAttribute('href') === '#' + id)); } });
  });
  $('#burger').onclick = () => open($('#mmenu'));
  $$('#mmenu a').forEach((a) => a.addEventListener('click', () => close($('#mmenu'))));
  $('#sndBtn').onclick = () => { S.sound = !S.sound; save(); $('#sndBtn use').setAttribute('href', S.sound ? '#i-sound' : '#i-mute'); sfx('open'); };
  $('#sndBtn use').setAttribute('href', S.sound ? '#i-sound' : '#i-mute');
  $('#invBtn').onclick = $('#dockInv').onclick = () => openCart();
  $('#xpBtn').onclick = () => openCart();
  $('#favBtn').onclick = () => { favOnly = !favOnly; activeCat = 'all'; saleOnly = false; renderChips(); renderCatalog(); goTo('#catalog'); };
  $('#openSearch').onclick = $('#dockSearch').onclick = openSearch;
  $$('[data-sale-link]').forEach((a) => a.addEventListener('click', () => { saleOnly = true; activeCat = 'all'; renderChips(); renderCatalog(); }));
}
/* Переход к разделу. Близко: плавный проезд. Далеко: «быстрое перемещение» как в игре,
   экран закрывается шторками, страница переносится, шторки открываются. */
const SEC_KEY = { hero: 'nav.home', modes: 'nav.catalog', explode: 'nav.builder', builder: 'nav.builder', catalog: 'nav.catalog', upgrade: 'nav.upgrade', clubs: 'nav.clubs', why: 'nav.stores', stores: 'nav.stores' };
let warping = false;
function warpEl() {
  let w = $('#warp'); if (w) return w;
  w = document.createElement('div'); w.id = 'warp'; w.setAttribute('aria-hidden', 'true');
  w.innerHTML = '<i class="wp-a"></i><i class="wp-b"></i><div class="wp-mid"><div class="wp-k">FAST TRAVEL</div><div class="wp-t"></div><div class="wp-bar"><b></b></div><div class="wp-c">X 41.32 · Y 69.25 · TASHKENT</div></div><i class="wp-line"></i>';
  document.body.appendChild(w); return w;
}
function sectionOf(el) { return el.closest('section,footer') || el; }
function goTo(sel) {
  const el = typeof sel === 'string' ? $(sel) : sel; if (!el || warping) return;
  const L = ZED.lenis, off = -70;
  const y = el.getBoundingClientRect().top + scrollY + off, dist = Math.abs(y - scrollY), vh = innerHeight;
  if (!L || reduce) { scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); return; }
  const ease = (x) => (x < .5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2); // easeInOutQuart
  if (dist < vh * 1.8) { L.scrollTo(el, { offset: off, duration: Math.min(1.5, .9 + dist / 2500), easing: ease }); return; }
  // далеко: быстрое перемещение
  warping = true; sfx('warp');
  const w = warpEl(), a = $('.wp-a', w), b = $('.wp-b', w), mid = $('.wp-mid', w), bar = $('.wp-bar b', w), line = $('.wp-line', w);
  const sec = sectionOf(el), name = (t(SEC_KEY[sec.id] || '') !== (SEC_KEY[sec.id] || '') ? t(SEC_KEY[sec.id]) : (($('h2', sec) || {}).textContent || '')).trim();
  $('.wp-t', w).textContent = name;
  w.classList.add('on'); L.stop();
  const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
  tl.set([a, b], { scaleY: 0 }).set(mid, { opacity: 0, y: 10 }).set(bar, { scaleX: 0 }).set(line, { scaleX: 0, opacity: 1 })
    .to(line, { scaleX: 1, duration: .28, ease: 'power2.out' })
    .to([a, b], { scaleY: 1, duration: .42 }, '-=.1')
    .to(line, { opacity: 0, duration: .2 }, '-=.1')
    .to(mid, { opacity: 1, y: 0, duration: .25, ease: 'power2.out' }, '-=.15')
    .add(() => { if (ZED.scramble) ZED.scramble($('.wp-t', w), name, { duration: .5 }); })
    .to(bar, { scaleX: 1, duration: .55, ease: 'power1.inOut' }, '<')
    .add(() => { L.start(); L.scrollTo(el, { offset: off, immediate: true, force: true }); ScrollTrigger.update(); })
    .to(mid, { opacity: 0, y: -10, duration: .2, ease: 'power2.in' }, '+=.08')
    .to([a, b], { scaleY: 0, duration: .55, ease: 'power3.out' }, '-=.05')
    .set(line, { scaleX: 0 })
    .add(() => { w.classList.remove('on'); warping = false; arrive(sec); });
}
function arrive(sec) {
  sec.classList.remove('arrived'); void sec.offsetWidth; sec.classList.add('arrived');
  setTimeout(() => sec.classList.remove('arrived'), 1400);
}
ZED.goTo = goTo;
function open(el) { el.classList.add('open'); document.body.classList.add('lock'); ZED.lenis && ZED.lenis.stop(); }
function close(el) { el.classList.remove('open'); if (!$$('.open').some((x) => x.matches('.modal,.drawer,.search,.mmenu'))) { document.body.classList.remove('lock'); ZED.lenis && ZED.lenis.start(); } }
document.addEventListener('click', (e) => {
  const x = e.target.closest('[data-close]');
  if (x) { const box = x.closest('.modal,.drawer,.search,.mmenu'); if (box) { close(box); if (box.id === 'drawer') close($('#shade')); } }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { $$('.modal.open,.search.open,.mmenu.open').forEach(close); if ($('#drawer').classList.contains('open')) closeCart(); }
  if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});

function openSearch() {
  open($('#search')); const inp = $('#searchIn'); inp.value = ''; runSearch(''); setTimeout(() => inp.focus(), 50); sfx('open');
}
let srIdx = 0, srList = [];
function runSearch(q) {
  q = q.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  srList = !words.length ? [] : P.filter((p) => { const hay = (p.brand + ' ' + p.name + ' ' + catName(p.cat) + ' ' + window.CATS.find((c) => c.k === p.cat).ru + ' ' + window.CATS.find((c) => c.k === p.cat).uz).toLowerCase(); return words.every((w) => hay.includes(w)); }).slice(0, 8);
  srIdx = 0;
  $('#searchRes').innerHTML = srList.map((p, i) => `<button class="sr${i === 0 ? ' on' : ''}" data-qv="${p.id}">${p.img ? `<img src="${imgUrl(p)}" alt="" referrerpolicy="no-referrer" data-cat="${p.cat}">` : `<span class="ph">${icon(p.cat)}</span>`}<span><small>${p.brand} · ${catName(p.cat)}</small><b>${p.name}</b></span><span class="p">${money(p.price)}</span></button>`).join('') || (words.length ? `<div class="sr" style="justify-content:center;color:var(--mut)">${t('srch_none')}</div>` : '');
  $('#searchHint').innerHTML = words.length ? '' : `${t('srch_hint')} ${['PlayStation', 'Razer', 'HyperX', 'GTA VI', 'Logitech', '240'].map((w) => `<button data-sq="${w}">${w}</button>`).join('')}`;
  fixImgs($('#searchRes'));
}
$('#searchIn').addEventListener('input', (e) => runSearch(e.target.value));
$('#searchIn').addEventListener('keydown', (e) => {
  if (!srList.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); srIdx = (srIdx + (e.key === 'ArrowDown' ? 1 : -1) + srList.length) % srList.length; $$('#searchRes .sr').forEach((b, i) => b.classList.toggle('on', i === srIdx)); }
  if (e.key === 'Enter') { close($('#search')); quickView(srList[srIdx].id); }
});
document.addEventListener('click', (e) => { const b = e.target.closest('[data-sq]'); if (b) { $('#searchIn').value = b.dataset.sq; runSearch(b.dataset.sq); } });

/* если фото не загрузилось — рисуем иконку категории */
function fixImgs(root) {
  $$('img', root).forEach((img) => {
    const fail = () => {
      const ph = document.createElement('span'); ph.className = 'ph'; ph.innerHTML = icon(img.dataset.cat || 'parts');
      const shell = img.parentElement; if (shell && shell.classList.contains('img-shell')) shell.classList.add('noimg');
      img.replaceWith(ph);
    };
    if (img.complete && img.naturalWidth === 0 && img.src) fail(); else img.addEventListener('error', fail, { once: true });
  });
}

/* ================================================================
   БЕГУЩАЯ СТРОКА, РЕЖИМЫ
   ================================================================ */
function initTicker() {
  const tr = $('#ticker');
  const row = window.BRANDS.map((b) => `<span>${b}</span>`).join('');
  tr.innerHTML = row + row;
  if (!reduce) gsap.to(tr, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
}
function renderModes() {
  $('#modesGrid').innerHTML = window.CATS.map((c, i) => {
    const n = P.filter((p) => p.cat === c.k).length;
    return `<button class="mode hud rv" data-mode="${c.k}"><span class="top-row">${icon(c.k)}<small>${String(i + 1).padStart(2, '0')}</small></span><b>${c[S.lang]}</b><em>${n} ${t('items')}</em></button>`;
  }).join('') + `<button class="mode mode--sale hud rv" data-mode="sale"><span class="top-row"><span class="pct">%</span><small>14</small></span><b>${t('sale')}</b><em>${P.filter((p) => p.old).length} ${t('items')}</em></button>`;
}
document.addEventListener('click', (e) => {
  const m = e.target.closest('[data-mode]'); if (!m) return;
  if (m.dataset.mode === 'sale') { activeCat = 'all'; saleOnly = true; } else { activeCat = m.dataset.mode; saleOnly = false; } favOnly = false; renderChips(); renderCatalog(); goTo('#catalog'); sfx('click');
});

/* ================================================================
   КАТАЛОГ
   ================================================================ */
let activeCat = 'all', saleOnly = false, favOnly = false, sortMode = 'pop';
const tagRank = { hit: 0, pro: 1, new: 2, upg: 3, sale: 4, '': 5 };
function renderChips() {
  const cats = [{ k: 'all', n: t('all') }, ...window.CATS.map((c) => ({ k: c.k, n: c[S.lang] }))];
  $('#chips').innerHTML = `<button class="chip sale-chip${saleOnly ? ' on' : ''}" data-sale>% ${t('sale')}</button>` +
    (favOnly ? `<button class="chip on" data-favonly>♡ ${t('fav_h')}</button>` : '') +
    cats.map((c) => `<button class="chip${!saleOnly && !favOnly && activeCat === c.k ? ' on' : ''}" data-chip="${c.k}">${c.n}</button>`).join('');
  const on = $('#chips .chip.on'), box = $('#chips'); if (on) box.scrollTo({ left: on.offsetLeft - box.offsetLeft - box.clientWidth / 2 + on.offsetWidth / 2, behavior: 'smooth' });
}
$('#chips').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.sale !== undefined) { saleOnly = !saleOnly; favOnly = false; activeCat = 'all'; }
  else if (b.dataset.favonly !== undefined) { favOnly = false; }
  else { activeCat = b.dataset.chip; saleOnly = false; favOnly = false; }
  renderChips(); renderCatalog(true); sfx('click');
});
$('#sort').addEventListener('change', (e) => { sortMode = e.target.value; renderCatalog(true); });

function cardHTML(p) {
  const r = rarity(p.price), inCart = S.cart.some((c) => c.id === p.id), fav = S.favs.includes(p.id);
  const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const tag = p.old ? `<span class="tag sale">−${off}%</span>` : p.tag ? `<span class="tag ${p.tag}">${t('t_' + p.tag)}</span>` : '';
  return `<article class="card hud" data-id="${p.id}" data-r="${r}">
    <div class="pic" data-qv="${p.id}">${tag}
      <button class="fav${fav ? ' on' : ''}" data-fav="${p.id}" aria-label="♡">${icon('heart')}</button>
      <div class="img-shell">${p.img ? `<img src="${imgUrl(p)}" alt="${p.brand} ${p.name}" loading="lazy" referrerpolicy="no-referrer" data-cat="${p.cat}">` : `<span class="ph">${icon(p.cat)}</span>`}</div>
      <span class="rar-l">${t('r_' + r)}</span>
    </div>
    <div class="body"><span class="brand">${p.brand}</span><h3 data-qv="${p.id}">${p.name}</h3>
      <div class="buy"><div class="price">${p.old ? `<s>${money(p.old)}</s>` : ''}${money(p.price)}</div>
      <button class="add${inCart ? ' done' : ''}" data-add="${p.id}" aria-label="${t('add')}">${icon(inCart ? 'check' : 'plus')}</button></div>
    </div></article>`;
}
function renderCatalog(animate) {
  const grid = $('#grid');
  let list = P.filter((p) => (favOnly ? S.favs.includes(p.id) : saleOnly ? p.old : activeCat === 'all' || p.cat === activeCat));
  const sorters = { pop: (a, b) => tagRank[a.tag] - tagRank[b.tag] || b.price - a.price, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price, sale: (a, b) => (b.old ? 1 - b.price / b.old : 0) - (a.old ? 1 - a.price / a.old : 0) };
  list = list.slice().sort(sorters[sortMode]);
  grid.innerHTML = list.map(cardHTML).join('') || `<div class="empty">${favOnly ? t('fav_empty') : t('empty')}</div>`;
  $('#count').textContent = `${list.length} ${t('items')}`;
  fixImgs(grid); tiltCards();
  if (animate && !reduce) gsap.fromTo(grid.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out', stagger: .025, clearProps: 'transform,opacity' });
  updateFavN();
}
function tiltCards() {
  if (isMobile || reduce) return;
  $$('#grid .card').forEach((c) => {
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`; });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
}
document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-fav]');
  if (f) { e.stopPropagation(); const id = f.dataset.fav; S.favs = S.favs.includes(id) ? S.favs.filter((x) => x !== id) : [...S.favs, id]; save(); $$(`[data-fav="${id}"]`).forEach((b) => b.classList.toggle('on', S.favs.includes(id))); updateFavN(); if (S.favs.includes(id)) { unlock('fav'); sfx('click'); } if (favOnly) renderCatalog(true); return; }
  const a = e.target.closest('[data-add]');
  if (a) { addToCart(a.dataset.add, a); return; }
  const q = e.target.closest('[data-qv]');
  if (q) { if (q.closest('.search')) close($('#search')); quickView(q.dataset.qv); }
});
function updateFavN() { $('#favN').textContent = S.favs.length || ''; }

/* быстрый просмотр */
function quickView(id) {
  const p = byId[id]; if (!p) return; const r = rarity(p.price);
  const inCart = S.cart.some((c) => c.id === id);
  $('#qvBox').style.setProperty('--rc', `var(--${r})`); $('#qvBox').style.setProperty('--hc', `var(--${r})`);
  $('#qvBox').innerHTML = `<button class="ibtn" data-close aria-label="×">${icon('x')}</button><div class="qv">
    <div class="pic"><div class="img-shell">${p.img ? `<img src="${imgUrl(p)}" alt="${p.name}" referrerpolicy="no-referrer" data-cat="${p.cat}">` : `<span class="ph">${icon(p.cat)}</span>`}</div></div>
    <div class="info"><span class="eyebrow" style="color:var(--${r})">${t('r_' + r)} · ${catName(p.cat)}</span>
      <span class="brand mono" style="color:var(--mut)">${p.brand}</span><h3>${p.name}</h3>
      <div class="price">${p.old ? `<s>${money(p.old)}</s>` : ''}${money(p.price)}</div>
      <div class="feats"><div>${icon('truck')}${t('qv1')}</div><div>${icon('pin')}${t('qv2')}</div><div>${icon('shield')}${t('qv3')}</div></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto">
        <button class="btn" data-add="${p.id}" data-qvadd>${icon(inCart ? 'check' : 'plus')}<span>${inCart ? t('added') : t('add')}</span></button>
        <button class="btn btn--ghost fav-big${S.favs.includes(id) ? ' on' : ''}" data-fav="${p.id}">${icon('heart')}</button>
      </div></div></div>`;
  fixImgs($('#qvBox')); open($('#qv')); sfx('open');
}

/* ================================================================
   ИНВЕНТАРЬ (корзина) + опыт + достижения
   ================================================================ */
const lineTotal = (c) => (c.build ? c.price : byId[c.id].price) * c.qty;
const cartTotal = () => S.cart.reduce((s, c) => s + lineTotal(c), 0);
const cartCount = () => S.cart.reduce((s, c) => s + c.qty, 0);

function addToCart(id, srcEl) {
  const p = byId[id]; if (!p) return;
  const ex = S.cart.find((c) => c.id === id);
  if (ex) ex.qty++; else S.cart.push({ id, qty: 1 });
  save(); sfx('add');
  const pic = srcEl && (srcEl.closest('.card') || {}).querySelector ? srcEl.closest('.card').querySelector('.img-shell') : null;
  const target = isMobile ? $('#dockInv') : $('#invBtn');
  const after = () => { renderCart(); updateXP(); checkAch(p); };
  if (pic && !reduce) ZED.flyToCart(pic, target, after); else after();
  $$(`[data-add="${id}"]`).forEach((b) => { b.classList.add('done'); if (b.matches('.add')) b.innerHTML = icon('check'); if (b.dataset.qvadd !== undefined) b.innerHTML = icon('check') + `<span>${t('added')}</span>`; });
  toast(t('toast_add'), p.name, 'bag', true);
}
function checkAch(p) {
  unlock('first');
  if (new Set(S.cart.filter((c) => !c.build).map((c) => byId[c.id].cat)).size >= 3) unlock('setup');
  if (p && rarity(p.price) === 'legend') unlock('legend');
}
const LVL = [0, 100, 500, 1500, 4000];
function xpNow() { return Math.floor(cartTotal() / 10000) + S.ach.length * 50; }
function lvlOf(xp) { let l = 0; LVL.forEach((v, i) => { if (xp >= v) l = i; }); return l; }
let lastLvl = null;
function updateXP() {
  const xp = xpNow(), l = lvlOf(xp), next = LVL[l + 1];
  const k = next ? (xp - LVL[l]) / (next - LVL[l]) : 1;
  $('#xpLvl').textContent = `LVL ${l + 1}`; $('#xpBar').style.width = (k * 100) + '%';
  if (lastLvl !== null && l > lastLvl) { toast(`${t('xp_lvl')} ${l + 1}`, t('lvls')[l], 'star'); sfx('ach'); }
  lastLvl = l;
  const n = cartCount(); $('#invN').textContent = n; $('#dockN').textContent = n || '';
}
function unlock(k) {
  if (S.ach.includes(k)) return;
  S.ach.push(k); save();
  const [n, d] = t('a_' + k);
  setTimeout(() => { toast(t('ach'), n, 'trophy', false, d); sfx('ach'); if (window.confetti && !reduce) confetti({ particleCount: 40, spread: 50, origin: { x: .9, y: .15 }, colors: ['#ff0096', '#d4ff3a', '#ffffff'] }); updateXP(); }, 500);
}
function toast(head, title, ic, plain, sub) {
  const el = document.createElement('div');
  el.className = 'toast' + (plain ? ' plain' : '');
  el.innerHTML = `<span class="ic">${icon(ic)}</span><div><small>${head}</small><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
  $('#toasts').appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 600); }, plain ? 2200 : 3800);
  while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove();
}

let cartStep = 'list';
const order = { deliv: 'pick1', pay: 'cash' };
function openCart() { cartStep = 'list'; renderCart(); open($('#drawer')); $('#shade').classList.add('open'); sfx('open'); }
function closeCart() { close($('#drawer')); close($('#shade')); }
$('#shade').addEventListener('click', closeCart);

function renderCart() {
  const n = cartCount(), xp = xpNow(), l = lvlOf(xp), next = LVL[l + 1];
  $('#drCount').textContent = `${n} / 20 ${t('slots')}`;
  $('#drXp').innerHTML = `<div class="row"><span>${t('xp_lvl')} <b>${l + 1}</b> · ${t('lvls')[l]}</span><span>${next ? `${xp} / ${next} XP` : t('xp_max')}</span></div><div class="bar"><i style="width:${next ? (xp - LVL[l]) / (next - LVL[l]) * 100 : 100}%"></i></div>`;
  const body = $('#drBody'), foot = $('#drFoot');
  if (!S.cart.length) {
    body.innerHTML = `<div class="slots-grid">${'<i></i>'.repeat(20)}</div><div class="dr-empty"><b>${t('inv_empty_h')}</b>${t('inv_empty')}</div>`;
    foot.innerHTML = `<button class="btn btn--full" id="goCat">${t('inv_go')}</button>`;
    $('#goCat').onclick = () => { closeCart(); goTo('#catalog'); };
    return;
  }
  if (cartStep === 'list') {
    body.innerHTML = `<div class="slots-grid">${Array.from({ length: 20 }, (_, i) => `<i class="${i < n ? 'f' : ''}"></i>`).join('')}</div>` + S.cart.map((c, i) => {
      if (c.build) return `<div class="ci"><div class="th cfg">${icon('pc')}</div><div><small>${t('nav.builder')}</small><b>${c.name}</b><div class="sub">${c.parts.join(' · ')}</div><div class="qty"><button data-q="${i}" data-d="-1">${icon('minus')}</button><span>${c.qty}</span><button data-q="${i}" data-d="1">${icon('plus')}</button></div></div><div><div class="pr">${money(lineTotal(c))}</div><button class="rm" data-rm="${i}">${t('remove')}</button></div></div>`;
      const p = byId[c.id];
      return `<div class="ci"><div class="th">${p.img ? `<img src="${imgUrl(p)}" alt="" referrerpolicy="no-referrer" data-cat="${p.cat}">` : icon(p.cat)}</div><div><small>${p.brand}</small><b>${p.name}</b><div class="qty"><button data-q="${i}" data-d="-1">${icon('minus')}</button><span>${c.qty}</span><button data-q="${i}" data-d="1">${icon('plus')}</button></div></div><div><div class="pr">${money(lineTotal(c))}</div><button class="rm" data-rm="${i}">${t('remove')}</button></div></div>`;
    }).join('');
    fixImgs(body);
    foot.innerHTML = `<div class="sum"><span>${t('total')}</span><b>${money(cartTotal())}</b></div><button class="btn btn--full" id="toForm">${t('checkout')}${icon('arrow')}</button>`;
    $('#toForm').onclick = () => { cartStep = 'form'; renderCart(); sfx('click'); };
  } else {
    const dv = [['pick1', 'd_pick1', 'd_pick1s'], ['pick2', 'd_pick2', 'd_pick2s'], ['tash', 'd_tash', 'd_tashs'], ['reg', 'd_reg', 'd_regs']];
    const pv = ['cash', 'card', 'online', 'credit'];
    body.innerHTML = `<button class="back" id="toList">${icon('back')}${t('back')}</button>
      <form class="form" id="orderForm" novalidate>
        <label>${t('f_name')}<input name="name" autocomplete="name" required></label>
        <label>${t('f_phone')}<input name="phone" type="tel" autocomplete="tel" value="+998 " required></label>
        <label>${t('f_deliv')}<div class="radios" data-group="deliv">${dv.map(([k, a, b]) => `<button type="button" data-v="${k}" class="${order.deliv === k ? 'on' : ''}">${t(a)}<small>${t(b)}</small></button>`).join('')}</div></label>
        <label>${t('f_pay')}<div class="radios" data-group="pay">${pv.map((k) => `<button type="button" data-v="${k}" class="${order.pay === k ? 'on' : ''}">${t('p_' + k)}</button>`).join('')}</div></label>
        <label>${t('f_com')}<textarea name="comment"></textarea></label>
      </form>`;
    foot.innerHTML = `<div class="sum"><span>${t('total')}</span><b>${money(cartTotal())}</b></div><button class="btn btn--full" id="sendOrder">${t('f_send')}${icon('arrow')}</button>`;
    $('#toList').onclick = () => { cartStep = 'list'; renderCart(); };
    $$('.radios', body).forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; order[g.dataset.group] = b.dataset.v; $$('button', g).forEach((x) => x.classList.toggle('on', x === b)); sfx('click'); }));
    phoneMask($('[name=phone]', body));
    $('#sendOrder').onclick = submitOrder;
  }
}
$('#drBody').addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]'); const rm = e.target.closest('[data-rm]');
  if (q) { const c = S.cart[+q.dataset.q]; c.qty += +q.dataset.d; if (c.qty < 1) S.cart.splice(+q.dataset.q, 1); }
  else if (rm) S.cart.splice(+rm.dataset.rm, 1); else return;
  save(); renderCart(); updateXP(); renderCatalog(); sfx('click');
});
function phoneMask(inp) {
  inp.addEventListener('input', () => {
    let d = inp.value.replace(/\D/g, ''); if (!d.startsWith('998')) d = '998' + d.replace(/^998/, ''); d = d.slice(0, 12);
    const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)];
    inp.value = '+' + p[0] + (p[1] ? ' ' + p[1] : ' ') + (p[2] ? ' ' + p[2] : '') + (p[3] ? '-' + p[3] : '') + (p[4] ? '-' + p[4] : '');
  });
}
const validPhone = (v) => v.replace(/\D/g, '').length === 12;

async function send(payload) {
  if (!C.ORDER_ENDPOINT) return { demo: true };
  try { await fetch(C.ORDER_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); return { demo: false }; }
  catch (e) { return { demo: false, error: true }; }
}
async function submitOrder() {
  const f = $('#orderForm'); const name = f.name.value.trim(), phone = f.phone.value.trim();
  f.name.classList.toggle('err', !name); f.phone.classList.toggle('err', !validPhone(phone));
  if (!name || !validPhone(phone)) return;
  const num = 'UPG-' + Date.now().toString().slice(-6);
  const lines = S.cart.map((c) => c.build ? `${c.name} (${c.parts.join(', ')}) ×${c.qty} = ${fmtN(lineTotal(c))}` : `${byId[c.id].brand} ${byId[c.id].name} ×${c.qty} = ${fmtN(lineTotal(c))}`);
  const r = await send({ type: 'order', num, name, phone, delivery: order.deliv, payment: order.pay, comment: f.comment.value, items: lines, total: cartTotal(), lang: S.lang });
  S.cart = []; save(); closeCart(); renderCatalog(); updateXP(); showDone(t('done_h'), `${t('order')} ${num}`, r.demo);
}
function showDone(h, num, demo) {
  $('#doneBox').innerHTML = `<div class="lot" id="lot"></div><h3>${h}</h3><p>${t('done_p')}</p>${demo ? `<p style="font-size:12px;color:var(--mut2)">${t('done_demo')}</p>` : ''}<div class="num">${num}</div><button class="btn" data-close>${t('done_ok')}</button>`;
  open($('#doneM')); sfx('ach');
  ZED.success($('#lot'), { color: [1, 0, .59], colors: ['#ff0096', '#d4ff3a', '#ffffff', '#a463ff'] });
}

/* заявки (апгрейд, клуб, сборка) */
function openLead(kind, extra) {
  $('#leadBox').innerHTML = `<button class="ibtn" data-close aria-label="×" style="position:absolute;right:10px;top:10px">${icon('x')}</button><span class="eyebrow">UPGrade</span><h3 style="margin-top:14px">${t('lead_' + kind)}</h3><p>${t('lead_' + kind + '_p')}</p>
    <form class="form" id="leadForm" novalidate>
      <label>${t('f_name')}<input name="name" required></label>
      <label>${t('f_phone')}<input name="phone" type="tel" value="+998 " required></label>
      <label>${t('f_com')}<textarea name="comment">${extra || ''}</textarea></label>
      <button class="btn btn--full" type="submit">${t('lead_send')}${icon('arrow')}</button>
    </form>`;
  phoneMask($('#leadForm [name=phone]'));
  $('#leadForm').onsubmit = async (e) => {
    e.preventDefault(); const f = e.target; const ok = f.name.value.trim() && validPhone(f.phone.value);
    f.name.classList.toggle('err', !f.name.value.trim()); f.phone.classList.toggle('err', !validPhone(f.phone.value)); if (!ok) return;
    const r = await send({ type: kind, name: f.name.value.trim(), phone: f.phone.value, comment: f.comment.value, lang: S.lang });
    close($('#leadM')); showDone(t('lead_done'), 'UPG-' + Date.now().toString().slice(-6), r.demo);
  };
  open($('#leadM')); sfx('open');
}
document.addEventListener('click', (e) => { const l = e.target.closest('[data-lead]'); if (l) openLead(l.dataset.lead); });

/* ================================================================
   КОНФИГУРАТОР
   ================================================================ */
let resMode = '1080', presetOn = null;
const SLOTS = ['cpu', 'gpu', 'ram', 'ssd', 'cool', 'case', 'psu'];
const pick = (k) => B[k].find((o) => o.id === S.build[k]) || B[k][0];
function calcBuild() {
  const cpu = pick('cpu'), gpu = pick('gpu'), ram = pick('ram'), ssd = pick('ssd'), cool = pick('cool'), cas = pick('case'), psu = pick('psu');
  const board = B.board[cpu.socket];
  const total = cpu.price + gpu.price + ram.price + ssd.price + cool.price + cas.price + psu.price + board.price;
  const watt = cpu.w + gpu.w + 90;
  const need = Math.ceil(watt * 1.35 / 50) * 50;
  const resK = { '1080': 1, '1440': 1.45, '4k': 2.5 }[resMode];
  const fps = B.games.map((g) => {
    const gp = gpu.score * g.g / resK, cp = cpu.score * g.c;
    return { k: g.k, v: Math.round(1 / (1 / gp + 1 / cp) * ram.k) };
  });
  const warns = [];
  if (psu.w < need) warns.push(['', t('w_psu')]);
  if (cool.cap < cpu.w) warns.push(['', t('w_cool')]);
  if (resMode === '1080' && gpu.score > cpu.score * 1.3) warns.push(['', t('w_bn')]);
  if (!warns.length) warns.push(['ok', t('w_ok')]);
  const r = total < 20000000 ? 'common' : total < 35000000 ? 'rare' : total < 60000000 ? 'epic' : 'legend';
  return { cpu, gpu, ram, ssd, cool, cas, psu, board, total, watt, need, fps, warns, r };
}
function renderBuilder() {
  const b = calcBuild();
  $('#presets').innerHTML = B.presets.map((p) => `<button data-preset="${p.id}" class="${presetOn === p.id ? 'on' : ''}">${p[S.lang]}</button>`).join('');
  $('#slots').innerHTML = SLOTS.map((k, i) => `<div class="slot hud" style="--hc:transparent"><div class="slot-h"><small>${String(i + 1).padStart(2, '0')}</small><b>${t('s_' + k)}</b><em>${k === 'cpu' ? `${t('board')}: ${b.board.name.split(' ').slice(-2).join(' ')}` : ''}</em></div>
    <div class="opts">${B[k].map((o) => `<button class="opt${S.build[k] === o.id ? ' on' : ''}" data-slot="${k}" data-opt="${o.id}"><b>${o.name}</b><span>${money(o.price)}${k === 'psu' && o.w < b.need ? ` · <i class="bad">${t('w_low')}</i>` : ''}</span></button>`).join('')}</div></div>`).join('');
  const maxF = { CS2: 900, Valorant: 1000, 'Dota 2': 400, Fortnite: 400, 'GTA V': 350, 'Cyberpunk 2077': 220 };
  const name = presetOn ? B.presets.find((p) => p.id === presetOn)[S.lang] : t('own');
  $('#sheet').style.setProperty('--hc', `var(--${b.r})`);
  $('#sheet').innerHTML = `<span class="rar" style="color:var(--${b.r})">${icon('star')}${t('r_' + b.r)}</span>
    <h3>UPG ${name}</h3><div class="note mono">${b.cpu.name} · ${b.gpu.name.replace('GeForce ', '')}</div>
    <div class="res">${['1080', '1440', '4k'].map((r) => `<button data-res="${r}" class="${resMode === r ? 'on' : ''}">${r === '4k' ? '4K' : r + 'p'}</button>`).join('')}</div>
    <div class="fps">${b.fps.map((f) => `<div class="fps-row"><span>${f.k}</span><span class="bar"><i class="${f.v >= 144 ? 'hi' : ''}" style="width:${Math.min(100, f.v / maxF[f.k] * 100)}%"></i></span><b>${f.v}</b></div>`).join('')}</div>
    <div class="note" style="margin-top:8px">${t('fps_note')}</div>
    <div class="meter"><span>${t('b_power')} <b>~${b.watt} W</b></span><span>${t('b_need')} <b>${b.need} W</b></span></div>
    <div class="warns">${b.warns.map(([c, w]) => `<div class="warn ${c}">${w}</div>`).join('')}</div>
    <ul class="sheet-list">${[[t('s_cpu'), b.cpu], [t('s_gpu'), b.gpu], [t('board'), b.board], [t('s_ram'), b.ram], [t('s_ssd'), b.ssd], [t('s_cool'), b.cool], [t('s_case'), b.cas], [t('s_psu'), b.psu]].map(([l, o]) => `<li><span>${o.name}</span><span>${money(o.price)}</span></li>`).join('')}</ul>
    <div class="mono" style="color:var(--mut);font-size:12px">${t('b_tot')}</div>
    <div class="tot" id="bTot">${money(b.total)}</div>
    <div class="note" style="margin-bottom:16px">${t('b_note')}</div>
    <div class="btns"><button class="btn btn--full" id="bAdd">${icon('bag')}${t('b_add')}</button><button class="btn btn--ghost btn--full" id="bAsk">${t('b_ask')}</button></div>`;
  $('#bAdd').onclick = () => {
    const parts = [b.cpu.name, b.gpu.name.replace('GeForce ', ''), b.ram.name.split(' (')[0], b.ssd.name.replace('NVMe ', '')];
    const id = 'b-' + SLOTS.map((k) => S.build[k]).join('-');
    const ex = S.cart.find((c) => c.id === id);
    if (ex) ex.qty++; else S.cart.push({ id, qty: 1, build: true, name: 'UPG ' + name, price: b.total, parts });
    save(); sfx('add'); ZED.flyToCart($('#bTot'), isMobile ? $('#dockInv') : $('#invBtn'), () => { renderCart(); updateXP(); });
    toast(t('toast_add'), 'UPG ' + name, 'pc', true); unlock('builder'); if (b.r === 'legend') unlock('legend');
  };
  $('#bAsk').onclick = () => openLead('build', `UPG ${name}: ${[b.cpu, b.gpu, b.board, b.ram, b.ssd, b.cool, b.cas, b.psu].map((o) => o.name).join(', ')}. ${t('total')}: ${fmtN(b.total)}`);
}
$('#builder').addEventListener('click', (e) => {
  const o = e.target.closest('[data-opt]'), pr = e.target.closest('[data-preset]'), rs = e.target.closest('[data-res]');
  if (o) { S.build[o.dataset.slot] = o.dataset.opt; presetOn = null; }
  else if (pr) { presetOn = pr.dataset.preset; Object.assign(S.build, B.presets.find((p) => p.id === presetOn).pick); }
  else if (rs) resMode = rs.dataset.res; else return;
  save(); renderBuilder(); sfx('click');
  gsap.fromTo('#bTot', { scale: 1.06, color: '#ff0096' }, { scale: 1, color: '#f3f3f7', duration: .5 });
});
// какой пресет совпадает с текущей сборкой
presetOn = (B.presets.find((p) => SLOTS.every((k) => p.pick[k] === S.build[k])) || {}).id || null;

/* ================================================================
   СТАТИЧНЫЕ БЛОКИ: квест, клубы, плюсы, магазины, подвал
   ================================================================ */
function renderStatic() {
  $('#quest').innerHTML = t('q').map(([b, p], i) => `<div class="q hud rv"><span class="n">0${i + 1}</span><b>${b}</b><p>${p}</p><span class="xpg">+${(i + 1) * 25} XP</span></div>`).join('');
  $('#clubList').innerHTML = window.CLUBS.map((c, i) => `<div class="club rv"><small>${String(i + 1).padStart(2, '0')}</small>${c}<span class="st">${t('cl.on')}</span></div>`).join('');
  const pi = ['trophy', 'shield', 'star', 'truck'];
  $('#perks').innerHTML = t('perks').map(([b, p], i) => `<div class="perk hud rv">${icon(pi[i])}<b>${b}</b><p>${p}</p>${i === 2 ? `<a href="${C.REVIEWS_URL}" target="_blank" rel="noopener" class="mono" style="display:inline-block;margin-top:12px;color:var(--m);font-size:12px">Yandex →</a>` : ''}</div>`).join('');
  $('#storesGrid').innerHTML = C.STORES.map((s, i) => `<div class="store hud rv"><span class="eyebrow">${t('st_store')} 0${i + 1}</span><h3>${s[S.lang]}</h3><p>${t('st_hours')}: ${C.HOURS[S.lang]}</p><p class="mono">${C.PHONES[0]}</p>
      <div class="row"><a class="btn btn--sm" href="${s.map}" target="_blank" rel="noopener">${icon('pin')}${t('st_route')}</a><a class="btn btn--sm btn--ghost" href="tel:${C.PHONES[0].replace(/[^\d+]/g, '')}">${icon('phone')}${t('st_call')}</a></div></div>`).join('') +
    `<div class="store hud rv"><span class="eyebrow">${t('deliv_h')}</span><div class="dl">${t('dl').map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join('')}</div></div>`;
  $('#soc').innerHTML = C.SOCIAL.map((s) => `<a href="${s.url}" target="_blank" rel="noopener"><b>${s.n}</b><span>${s.k}</span></a>`).join('');
  $('#footCont').innerHTML = C.PHONES.map((p) => `<a href="tel:${p.replace(/[^\d+]/g, '')}">${p}</a>`).join('') + `<a href="mailto:${C.EMAIL}">${C.EMAIL}</a><p style="color:var(--mut)">${C.HOURS[S.lang]}</p>`;
  revealNew();
}
function revealNew() {
  if (reduce) { $$('.rv').forEach((el) => el.classList.remove('rv')); return; }
  ScrollTrigger.batch($$('.rv:not([data-rv])').map((el) => { el.dataset.rv = 1; return el; }), {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: .8, ease: 'expo.out', stagger: .05 })
  });
}

/* счётчики в цифрах */
function counters() {
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, suf = el.dataset.suf || '';
    if (end === 2009 || reduce) return;
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 95%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }) });
  });
}

/* ================================================================
   HERO: 3D-клавиатура, которая подсвечивается и печатает UPGRADE
   ================================================================ */
const KB = { press: () => {} };
function initKeyboard() {
  const canvas = $('#kbCanvas');
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 1.75));
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; scene.environmentIntensity = .35;
  const cam = new T.PerspectiveCamera(isMobile ? 30 : 26, 1, .1, 200);

  // раскладка 75% (ширина каждого ряда 15 единиц)
  const R = [
    [['Esc', 'Escape'], ...[...Array(12)].map((_, i) => ['F' + (i + 1), 'F' + (i + 1)]), ['Del', 'Delete'], ['Ins', 'Insert']],
    [],
    [['Tab', 'Tab', 1.5], ...[...'QWERTYUIOP'].map((c) => [c, 'Key' + c]), ['[', 'BracketLeft'], [']', 'BracketRight'], ['\\', 'Backslash', 1.5]],
    [['Caps', 'CapsLock', 1.75], ...[...'ASDFGHJKL'].map((c) => [c, 'Key' + c]), [';', 'Semicolon'], ["'", 'Quote'], ['Enter', 'Enter', 2.25]],
    [['Shift', 'ShiftLeft', 2.25], ...[...'ZXCVBNM'].map((c) => [c, 'Key' + c]), [',', 'Comma'], ['.', 'Period'], ['/', 'Slash'], ['Shift', 'ShiftRight', 1.75], ['↑', 'ArrowUp']],
    [['Ctrl', 'ControlLeft', 1.25], ['Win', 'MetaLeft', 1.25], ['Alt', 'AltLeft', 1.25], ['', 'Space', 6.25], ['Alt', 'AltRight'], ['Fn', 'Fn'], ['←', 'ArrowLeft'], ['↓', 'ArrowDown'], ['→', 'ArrowRight']]
  ];
  // ряд 1: ` 1..0 - = ⌫ → 13×1 + 2 = 15
  R[1] = [['`', 'Backquote'], ...[...'1234567890'].map((c) => [c, 'Digit' + c]), ['-', 'Minus'], ['=', 'Equal'], ['⌫', 'Backspace', 2]];

  const board = new T.Group(); scene.add(board);
  const U = 1, GAP = .1, H = .5;
  const capMat = new T.MeshStandardMaterial({ color: '#15151c', roughness: .42, metalness: .35 });
  const capMatAccent = new T.MeshStandardMaterial({ color: '#ff0096', roughness: .35, metalness: .2, emissive: '#ff0096', emissiveIntensity: .25 });
  const keys = [], byCode = {};
  const geoCache = {};
  const capGeo = (w) => geoCache[w] || (geoCache[w] = new T.RoundedBoxGeometry(w * U - GAP, H, U - GAP, 3, .11));
  const legendTex = (txt, accent) => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `${txt.length > 2 ? 600 : 700} ${txt.length > 3 ? 30 : txt.length > 1 ? 38 : 58}px Tektur, Onest, sans-serif`;
    g.fillText(txt, 64, 66); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; return tx;
  };
  const accentCodes = new Set(['Escape', 'Enter', 'KeyU', 'KeyP', 'KeyG']);
  const totalW = 15, totalD = R.length;
  R.forEach((row, ri) => {
    let x = 0;
    row.forEach(([label, code, w = 1]) => {
      const accent = accentCodes.has(code);
      const g = new T.Group();
      const cx = x + w / 2 - totalW / 2, cz = ri - totalD / 2 + .5 + (ri === 0 ? -.18 : 0);
      g.position.set(cx, 0, cz);
      const cap = new T.Mesh(capGeo(w), accent ? capMatAccent : capMat); cap.position.y = H / 2; g.add(cap);
      let lg = null;
      if (label) {
        lg = new T.Mesh(new T.PlaneGeometry(Math.min(w, 1.6) * .72, .72), new T.MeshBasicMaterial({ map: legendTex(label), transparent: true, toneMapped: false, depthWrite: false }));
        lg.rotation.x = -Math.PI / 2; lg.position.set(0, H + .004, 0); g.add(lg);
      }
      // подсветка под клавишей
      const glow = new T.Mesh(new T.PlaneGeometry(w * U - .02, U - .02), new T.MeshBasicMaterial({ color: '#ff0096', toneMapped: false, transparent: true, opacity: .95 }));
      glow.rotation.x = -Math.PI / 2; glow.position.y = .06; g.add(glow);
      board.add(g);
      const k = { g, cap, lg, glow, code, x: cx, z: cz, p: 0, target: 0, flash: 0, accent };
      keys.push(k); byCode[code] = k;
      x += w;
    });
  });
  // корпус клавиатуры
  const caseG = new T.RoundedBoxGeometry(totalW + .7, .6, totalD + .9, 4, .22);
  const body = new T.Mesh(caseG, new T.MeshStandardMaterial({ color: '#0d0d12', roughness: .3, metalness: .85 }));
  body.position.y = -.28; board.add(body);
  const plate = new T.Mesh(new T.BoxGeometry(totalW + .1, .04, totalD + .25), new T.MeshStandardMaterial({ color: '#050507', roughness: .9 }));
  plate.position.y = 0; board.add(plate);
  const strip = new T.Mesh(new T.BoxGeometry(totalW + .2, .05, .05), ZED.neonMaterial('#ff0096', 1.5));
  strip.position.set(0, -.2, totalD / 2 + .47); board.add(strip);
  const strip2 = strip.clone(); strip2.material = ZED.neonMaterial('#d4ff3a', 1.3); strip2.scale.x = .18; strip2.position.x = totalW / 2 - 1.6; strip2.position.y = -.08; board.add(strip2);
  // мягкая тень
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sg = sc.getContext('2d');
  const grd = sg.createRadialGradient(128, 128, 10, 128, 128, 128); grd.addColorStop(0, 'rgba(0,0,0,.75)'); grd.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = grd; sg.fillRect(0, 0, 256, 256);
  const shadow = new T.Mesh(new T.PlaneGeometry(totalW * 1.5, totalD * 2.2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.62; board.add(shadow);
  // свет
  const key = new T.DirectionalLight('#ffffff', 1.3); key.position.set(-6, 10, 8); scene.add(key);
  const pink = new T.PointLight('#ff0096', 30, 25, 1.8); pink.position.set(4, 3, 5); scene.add(pink);

  const fx = ZED.neon(renderer, scene, cam, { strength: .75, radius: .14, threshold: .92 });
  let W = 1, Hh = 1;
  function resize() {
    W = canvas.clientWidth; Hh = canvas.clientHeight;
    renderer.setSize(W, Hh, false); cam.aspect = W / Hh;
    if (!isMobile && W > 900) { cam.setViewOffset(W, Hh, -W * .25, Hh * .03, W, Hh); cam.position.set(1.5, 23, 26); }
    else { cam.clearViewOffset(); cam.position.set(0, 14.5, 15.5); }
    cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); fx.setSize(W, Hh);
  }
  resize(); addEventListener('resize', resize);
  board.rotation.set(.08, -.32, .05);

  // нажатие клавиши (с волной света от неё)
  const ripples = [];
  function press(code, auto) {
    const k = byCode[code]; if (!k) return;
    k.target = 1; k.flash = 1; ripples.push({ x: k.x, z: k.z, t0: performance.now() / 1000 });
    if (ripples.length > 6) ripples.shift();
    setTimeout(() => (k.target = 0), auto ? 140 : 110);
    if (!auto) sfx('key');
  }
  KB.press = press;
  // автопечать U-P-G-R-A-D-E, пока пользователь сам не печатает
  const word = ['KeyU', 'KeyP', 'KeyG', 'KeyR', 'KeyA', 'KeyD', 'KeyE'];
  let lastUser = 0, typed = '';
  function autoType() {
    if (performance.now() - lastUser > 4000 && running) word.forEach((c, i) => setTimeout(() => press(c, true), i * 170));
    setTimeout(autoType, 4200);
  }
  setTimeout(autoType, 1600);
  addEventListener('keydown', (e) => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || e.repeat) return;
    if (scrollY > innerHeight) return;
    lastUser = performance.now(); press(e.code);
    typed = (typed + (e.key || '').toUpperCase()).slice(-3); if (typed === 'UPG') unlock('egg');
  });
  // клик/тап по 3D-клавише
  const ray = new T.Raycaster(), mv = new T.Vector2();
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(mv, cam); const hit = ray.intersectObjects(keys.map((k) => k.cap))[0];
    if (hit) { const k = keys.find((k) => k.cap === hit.object); lastUser = performance.now(); press(k.code); }
  });

  // мышь наклоняет клавиатуру
  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', (e) => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
  let scrollK = 0;
  ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => (scrollK = s.progress) });

  const cA = new T.Color('#ff0096'), cB = new T.Color('#6a2bff'), cV = new T.Color('#d4ff3a'), cW = new T.Color('#ffffff'), tmp = new T.Color();
  let running = false, raf = 0, t0 = performance.now();
  function frame() {
    const tt = (performance.now() - t0) / 1000;
    mx += (tx - mx) * .06; my += (ty - my) * .06;
    board.rotation.y = -.32 + mx * .28 + scrollK * .5;
    board.rotation.x = .08 + my * .12 + scrollK * .35;
    board.position.y = Math.sin(tt * .9) * .12 - scrollK * 2;
    keys.forEach((k) => {
      k.p += (k.target - k.p) * .45; k.flash *= .9;
      k.g.position.y = -k.p * .2;
      // волна цвета по клавиатуре
      const w = .5 + .5 * Math.sin(k.x * .42 - k.z * .3 - tt * 2.2);
      tmp.copy(cA).lerp(cB, w);
      let rip = 0;
      ripples.forEach((r) => { const d = Math.hypot(k.x - r.x, k.z - r.z), age = tt - (r.t0 - t0 / 1000); const front = age * 9; rip = Math.max(rip, Math.max(0, 1 - Math.abs(d - front) / 1.4) * Math.max(0, 1 - age / 1.2)); });
      if (rip > 0) tmp.lerp(cV, rip);
      if (k.flash > .02) tmp.lerp(cW, k.flash);
      k.glow.material.color.copy(tmp).multiplyScalar(1.05 + rip * 1.2 + k.flash * 1.6);
      if (k.lg) k.lg.material.color.copy(tmp).lerp(cW, .55).multiplyScalar(1.1 + k.flash * 1.4);
    });
    fx.render();
    if (running) raf = requestAnimationFrame(frame);
  }
  ZED.whenVisible($('#hero'), () => { if (!running) { running = true; frame(); } }, () => { running = false; cancelAnimationFrame(raf); });
  return { frame };
}

/* ================================================================
   РАЗБОРКА ПК (ZED.exploded) — любимый эффект ZED
   ================================================================ */
let PC_FANS = [];
function buildPC(T) {
  const group = new T.Group();
  const M = (c, r = .45, m = .6) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const dark = M('#121217', .45, .75), mid = M('#24242e', .4, .8), alu = M('#c2c6cf', .22, 1), copper = M('#c8743a', .3, 1), pcb = M('#101014', .7, .3), blackPl = M('#0a0a0d', .6, .3), white = M('#e9e9ee', .35, .2);
  const box = (w, h, d, mat, x, y, z, parent) => { const g = new T.RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * .25); const o = new T.Mesh(g, mat); o.position.set(x, y, z); parent.add(o); return o; };
  const part = () => { const g = new T.Group(); group.add(g); return g; };
  const fans = [];
  const fan = (parent, r, x, y, z, axis, color) => {
    const f = new T.Group(); f.position.set(x, y, z);
    if (axis === 'y') f.rotation.x = Math.PI / 2;
    f.add(new T.Mesh(new T.TorusGeometry(r, r * .08, 10, 48), ZED.neonMaterial(color, 1.5)));
    const hub = new T.Mesh(new T.CylinderGeometry(r * .28, r * .28, r * .18, 24), blackPl); hub.rotation.x = Math.PI / 2; f.add(hub);
    const blades = new T.Group();
    for (let i = 0; i < 7; i++) { const b = new T.Mesh(new T.BoxGeometry(r * .78, r * .26, .012), M('#2c2c36', .5, .3)); b.position.x = r * .5; const h = new T.Group(); h.rotation.z = i / 7 * Math.PI * 2; b.rotation.x = .5; h.add(b); blades.add(h); }
    f.add(blades); fans.push(blades); parent.add(f); return f;
  };
  const P = {};
  P.glass = part();
  const gl = new T.Mesh(new T.BoxGeometry(.03, 4.5, 4.5), new T.MeshPhysicalMaterial({ color: '#ffd1ea', roughness: .05, metalness: 0, transparent: true, opacity: .12, clearcoat: 1 }));
  gl.position.set(1.13, 0, 0); P.glass.add(gl);
  const ge = new T.LineSegments(new T.EdgesGeometry(gl.geometry), new T.LineBasicMaterial({ color: '#ff66c4', transparent: true, opacity: .5 })); ge.position.copy(gl.position); P.glass.add(ge);
  P.fans = part(); [1.45, .2, -1.05].forEach((y) => fan(P.fans, .52, 0, y, 2.05, 'z', '#ff0096'));
  P.cool = part();
  for (let i = 0; i < 26; i++) box(.018, 1.15, 1.0, alu, -.72 + i * .042, 1.2, -.9, P.cool);
  for (let i = 0; i < 4; i++) { const p = new T.Mesh(new T.CylinderGeometry(.035, .035, 1.35, 12), copper); p.rotation.z = Math.PI / 2; p.position.set(-.2, 1.2 + (i - 1.5) * .2, -.9 + (i % 2 ? .18 : -.18)); P.cool.add(p); }
  box(.12, .55, .55, copper, -.84, 1.2, -.9, P.cool);
  fan(P.cool, .5, -.2, 1.2, -.36, 'z', '#d4ff3a');
  P.gpu = part();
  box(1.0, .46, 2.9, dark, -.42, -.28, -.55, P.gpu); box(1.0, .05, 2.9, mid, -.42, -.02, -.55, P.gpu);
  box(.03, .07, 2.6, ZED.neonMaterial('#ff0096', 4), .09, -.12, -.55, P.gpu);
  [-1.45, -.55, .35].forEach((z) => fan(P.gpu, .38, -.42, -.52, z, 'y', '#ff0096'));
  P.ram = part();
  [-.2, -.08, .04, .16].forEach((z) => { box(.5, 1.35, .05, mid, -.69, .95, z + .45, P.ram); box(.06, 1.32, .055, ZED.neonMaterial('#ff4db5', 3.2), -.43, .95, z + .45, P.ram); });
  P.ssd = part(); box(.03, .2, .8, M('#1a1a22', .6, .2), -.925, .25, -.85, P.ssd); box(.06, .22, .78, M('#ff0096', .35, .4), -.89, .25, -.85, P.ssd);
  P.cpu = part(); box(.05, .5, .5, M('#0f3d2a', .6, .2), -.94, 1.2, -.9, P.cpu); box(.05, .42, .42, M('#d5d9e0', .2, 1), -.9, 1.2, -.9, P.cpu);
  P.mb = part();
  box(.05, 3.1, 3.0, pcb, -.99, .55, -.55, P.mb); box(.16, .9, .3, mid, -.9, 1.55, -1.75, P.mb); box(.16, .3, 1.0, mid, -.9, 2.0, -1.15, P.mb);
  box(.1, .6, .6, M('#3b3f4d', .3, .9), -.92, -.75, .3, P.mb);
  [-.15, -.95].forEach((y) => box(.08, .1, 1.7, M('#0a0a0d', .5, .3), -.93, y, -.95, P.mb));
  [-.2, -.08, .04, .16].forEach((z) => box(.06, 1.4, .04, M('#0a0a0d', .5, .3), -.94, .95, z + .45, P.mb));
  box(.02, 2.9, .03, ZED.neonMaterial('#d4ff3a', 2.2), -.96, .55, .97, P.mb);
  P.psu = part(); box(1.6, .8, 1.6, M('#111116', .5, .5), -.15, -1.85, -1.25, P.psu);
  const grill = new T.Mesh(new T.CircleGeometry(.55, 40), M('#2b2f3a', .3, .9)); grill.position.set(-.15, -1.44, -1.25); grill.rotation.x = -Math.PI / 2; P.psu.add(grill);
  P.case = part();
  box(.04, 4.6, 4.6, dark, -1.1, 0, 0, P.case); box(2.24, .06, 4.6, dark, 0, 2.3, 0, P.case); box(2.24, .06, 4.6, dark, 0, -2.3, 0, P.case); box(2.24, 4.6, .05, dark, 0, 0, -2.3, P.case);
  box(2.1, .92, 4.5, M('#1a1a22', .5, .6), 0, -1.82, 0, P.case);
  [-1.06, 1.06].forEach((x) => box(.12, 4.6, .1, dark, x, 0, 2.28, P.case));
  box(.02, 4.3, .03, ZED.neonMaterial('#ff0096', 3), 1.02, 0, 2.34, P.case);
  [-1, 1].forEach((x) => [-1.9, 1.9].forEach((z) => box(.25, .12, .3, blackPl, x * .7, -2.38, z, P.case)));
  const to = { glass: [3.5, 6.5, 1], fans: [.6, 0, 1.7], cool: [2.4, 1.6, .1], gpu: [2.6, -1.0, -1.7], ram: [1.8, 1.5, 1.9], ssd: [1.6, .45, -2.3], cpu: [1.4, .15, -2.7], mb: [.4, 0, 0], psu: [2.0, -1.45, .9], case: [-1.2, 0, 0] };
  const anchor = { glass: [1.13, 1.9, 1.8], fans: [0, 1.45, 2.1], cool: [.3, 1.5, -.9], gpu: [.1, -.25, .6], ram: [-.4, 1.6, .6], ssd: [-.88, .25, -.5], cpu: [-.88, 1.2, -.9], mb: [-.96, -.55, .7], psu: [.65, -1.7, -.6], case: [1.06, -2.1, 2.28] };
  const order = ['glass', 'fans', 'cool', 'gpu', 'ram', 'ssd', 'cpu', 'mb', 'psu', 'case'];
  const parts = order.map((k, i) => ({ obj: P[k], to: to[k], anchor: anchor[k], name: t('parts')[i][0], desc: t('parts')[i][1] }));
  const l1 = new T.PointLight('#ff0096', 3, 8); l1.position.set(0, 1, 1); group.add(l1);
  const l2 = new T.PointLight('#ffffff', 2, 8); l2.position.set(.5, -1, 0); group.add(l2);
  const key = new T.DirectionalLight('#ffffff', 1.4); key.position.set(5, 6, 6); group.add(key);
  PC_FANS = fans;
  return { group, parts };
}
const PART_PRICE = [null, 'Ocypus Gamma F12 ARGB — 123 000', 'Noctua NH-D15 — 2 290 000', 'RTX 5070 Ti — ~11 000 000', '32 GB DDR5 — ~5 600 000', 'NVMe 1 TB — ~1 500 000', 'Ryzen 7 7800X3D — ~5 400 000', 'B650 AM5 — ~1 900 000', 'be quiet! 1000W — 2 904 000', 'Montech King Pro 65 — 1 289 000'];
function exStepUpdate(i) {
  window.__exStep = i; const box = $('#exStep'); if (!box) return;
  const p = i >= 0 ? t('parts')[i] : null;
  box.innerHTML = `<small>${String(i + 1).padStart(2, '0')} / 10</small><b>${p ? p[0] : t('ex.s0')}</b><span>${p ? p[1] : t('ex.s0d')}</span>${p && PART_PRICE[i] ? `<span class="px">${PART_PRICE[i]} ${S.cur === 'usd' ? 'UZS' : t('sum')}</span>` : ''}`;
}
function initExplode() {
  window.__ex = ZED.exploded({
    section: '#explode', canvas: '#exCanvas', labels: '#exLabels', build: buildPC,
    target: isMobile ? [.8, 1.7, 0] : [.8, -.1, 0], camFrom: isMobile ? [15, 3, 15] : [9.6, 2.6, 8.8], camTo: isMobile ? [27, 5, 7] : [16, 3.8, 4.8],
    orbit: .5, spin: .12, shiftX: .16, neon: { strength: .7, radius: .14, threshold: .95 },
    onFrame: (tt) => {
      PC_FANS.forEach((b, i) => (b.rotation.z = tt * (6 + i % 3)));
      const ex = window.__ex; if (ex) { const g = ex.parts[0]; g.obj.traverse((o) => { if (o.material) { o.material.opacity = (o.isLineSegments ? .5 : .12) * (1 - g.k); o.visible = g.k < .98; } }); }
    },
    onStep: (i) => { exStepUpdate(i); gsap.fromTo('#exStep', { y: 8, opacity: .4 }, { y: 0, opacity: 1, duration: .4 }); sfx('key'); },
    onProgress: (p) => { $('#exBar').style.width = (p * 100) + '%'; $('#exN').textContent = Math.round(p * 100) + '%'; if (p > .97) { const r = $('#explode').getBoundingClientRect(); if (r.top < 0 && r.bottom >= innerHeight * .9) unlock('mech'); } }
  });
}

/* ================================================================
   СТАРТ
   ================================================================ */
applyLang();
renderModes(); renderChips(); renderCatalog(); renderBuilder(); renderCart(); renderStatic(); updateXP();
initTicker(); initHeader(); counters();
ZED.smooth();
ZED.springHover('.btn, .inv-btn');
let kb = null;
try { kb = initKeyboard(); } catch (e) { console.warn('3D клавиатура не запустилась', e); }
try { initExplode(); } catch (e) { console.warn('3D ПК не запустился', e); }
exStepUpdate(-1);
// пинг «живой»
setInterval(() => { const el = $('#ping'); if (el) el.textContent = 9 + Math.floor(Math.random() * 8); }, 1800);

boot(() => {
  revealNew();
  if (reduce) return;
  const h = $('#heroTitle');
  document.fonts.ready.then(() => {
    const st = SplitText.create(h, { type: 'chars', mask: 'chars' });
    gsap.from(st.chars, { yPercent: 110, opacity: 0, duration: 1, ease: 'expo.out', stagger: .03, onComplete: () => st.revert() });
    gsap.from('.hero .lead, .hero-cta, .hero-stats, .hud-line, .kb-hint', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .25 });
    ZED.scramble($('#hudOnline'), 'ONLINE', { duration: 1 });
  });
});
window.UPG = { S, quickView, openCart, KB };
})();
