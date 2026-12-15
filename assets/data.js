/* =====================================================================
   UPGrade — ДАННЫЕ САЙТА. Здесь меняются контакты, товары и цены.
   Цены в сумах. old — старая цена (если есть скидка), img — фото товара.
   Товары и цены взяты с upg.uz 15.12.2026.
   ===================================================================== */
window.CONFIG = {
  BRAND: 'UPGrade',
  PHONES: ['+998 99 124-24-24', '+998 97 124-24-24'],
  EMAIL: 'upghomeforgamers@upg.uz',
  HOURS: { ru: 'Ежедневно 10:00–20:00', uz: 'Har kuni 10:00–20:00' },
  STORES: [
    { ru: 'ул. Навои, 37', uz: 'Navoiy ko‘chasi, 37', map: 'https://yandex.uz/maps/org/upg/124982657071/' },
    { ru: 'ТРЦ Malika, магазин 24', uz: 'Malika SRM, 24-do‘kon', map: 'https://yandex.uz/maps/10335/tashkent/?ll=69.271223%2C41.338243&mode=routes&rtext=~41.338209%2C69.270977&rtt=auto&ruri=~ymapsbm1%3A%2F%2Forg%3Foid%3D218325971630&z=19.4' }
  ],
  SOCIAL: [
    { k: 'Instagram', n: '218K', url: 'https://www.instagram.com/upguz' },
    { k: 'YouTube', n: '154K', url: 'https://youtube.com/@upguz' },
    { k: 'TikTok', n: '30K', url: 'https://www.tiktok.com/@upguz' },
    { k: 'Telegram', n: '23K', url: 'https://t.me/UPGuz' }
  ],
  REVIEWS_URL: 'https://yandex.uz/maps/org/upg/124982657071/reviews/',
  USD_RATE: 12100,          // курс для переключателя UZS/USD — меняйте вручную
  ORDER_ENDPOINT: '',       // адрес Telegram-бота/сервера для заказов (POST JSON). Пусто = демо-режим
  IMG_BASE: 'https://files.ox-sys.com/cache/500x_/image/'
};

window.CATS = [
  { k: 'pc',       ru: 'Игровые ПК',       uz: 'O‘yin kompyuterlari' },
  { k: 'console',  ru: 'Консоли и игры',   uz: 'Konsollar va o‘yinlar' },
  { k: 'ctrl',     ru: 'Геймпады и рули',  uz: 'Geympad va rullar' },
  { k: 'laptop',   ru: 'Ноутбуки',         uz: 'Noutbuklar' },
  { k: 'monitor',  ru: 'Мониторы',         uz: 'Monitorlar' },
  { k: 'keyboard', ru: 'Клавиатуры',       uz: 'Klaviaturalar' },
  { k: 'mouse',    ru: 'Мышки',            uz: 'Sichqonchalar' },
  { k: 'headset',  ru: 'Наушники',         uz: 'Quloqchinlar' },
  { k: 'stream',   ru: 'Стрим и микрофоны', uz: 'Strim va mikrofonlar' },
  { k: 'chair',    ru: 'Кресла',           uz: 'Kreslolar' },
  { k: 'desk',     ru: 'Столы',            uz: 'Stollar' },
  { k: 'parts',    ru: 'Комплектующие',    uz: 'Butlovchi qismlar' },
  { k: 'acc',      ru: 'Коврики и звук',   uz: 'Gilamcha va ovoz' }
];

/* [id, категория, бренд, название, цена, старая цена, фото, пометка] */
const _P = [
  ['ps5pro','console','Sony','PlayStation 5 Pro 2TB',21350000,0,'6a/5f/c0/6a5fc0d912409c65df27826d1ce53720b718578c53513627080b3ae9a08b6bb4.webp','hit'],
  ['ps5cd','console','Sony','PlayStation 5 Slim CD 1TB',12200000,0,'d3/72/f4/d372f407944e24619423cd9431733cb4cea5ec106911f7a2a5cd8180b87695e3.webp',''],
  ['ps5dg','console','Sony','PlayStation 5 Slim Digital 825GB',10858000,0,'9b/c8/21/9bc821565c50e340f9c4d36191e0f8dd89cc78b396417e8de82c247b6e78bfac.webp','new'],
  ['gta6','console','Rockstar Games','GTA VI Standard Edition',1149500,0,'61/a8/44/61a8445314ba3b2b1267c41e902297ed8baba3965368344ca8a0ee00f968ee4a.webp','hit'],
  ['gta6u','console','Rockstar Games','GTA VI Ultimate Edition',1391500,0,'d6/52/9c/d6529c473688f497f0d02de740cfbac4c7c2e194970553357ac3c88ff9865aee.webp',''],
  ['dsblk','ctrl','Sony','DualSense Midnight Black',968000,0,'ce/0c/17/ce0c17045b7e4c9c6a42e9f414bca2fb3f36e00600fb0a65e382a0b61f0beba5.webp',''],
  ['dswht','ctrl','Sony','DualSense White',907500,0,'3d/e9/e9/3de9e9d8e53dddd4a8d1d92cfea681fbda0597167b0e4285ce16ebe5ec4cc040.webp',''],
  ['g923','ctrl','Logitech','G923 Racing Wheel',5445000,0,'93/08/d9/9308d9db7096c8031b4adc5aa90516f9f980d09453d6aad3cf41b53bcaf8f6a0.webp',''],
  ['shift','ctrl','Logitech','Driving Force Shifter',968000,0,'63/2d/74/632d74e03e37c6e29f5a3e498abe0b5a2ebd6273b526efcccf462bbb1c2fc06e.webp',''],
  ['dscharge','ctrl','Sony','DualSense Charging Station',735000,0,'11/a5/5e/11a55ef750d2df2cde1f657cd183a42a5dd22aac7209b4b613c583b690f422dc.webp','new'],
  ['zotac5','pc','Zotac','Magnus One i5-10400F / 16GB / 1TB',7440000,0,'db/d2/0e/dbd20ea5b8c10f5f194dd4484d26304a074f3e31b8908339ea8a6337eb47176f.webp',''],
  ['zotac3','pc','Zotac','Magnus One i3-10100F / 8GB / 1TB',6200000,0,'d4/d1/a6/d4d1a646a0f26da3183c24d28826fb586d93b8a9c243582278154f33dd2422da.webp',''],
  ['tufa16','laptop','ASUS','TUF Gaming A16 RTX 5070',20238000,0,'73/28/98/732898a3407caf3b26e6d5fb6e78513ccc31dc540b874acee67f53108b425069.webp','hit'],
  ['v16','laptop','ASUS','Gaming V16 V3607VM',15730000,0,'a6/2c/62/a62c62f637ab4653d7495d86e1f1ead1ca408b18605ad75499c0c00794e171ed.webp',''],
  ['cyborg','laptop','MSI','Cyborg A17 AI',13673000,0,'02/00/8b/02008bddae378df6f7a1e95d6fbc425df3b3c65359870a0f1a736b83022359d2.webp',''],
  ['victus','laptop','HP','Victus 15-fb2055AX',12281000,0,'f4/47/77/f447776f45a855c3f5d73f5742440bad488c4d99f006866ed1e8a237d9b1a933.webp',''],
  ['eagle','laptop','GIGABYTE','Eagle GL6J',11495000,0,'b7/a1/e3/b7a1e3716ca4db1575ebf62204d249568b05db7e55064612a6cdd9307cae98e6.webp',''],
  ['zowie','monitor','BenQ','Zowie XL2586X+ 24.1″ 600 Гц',18342500,0,'97/da/1c/97da1c8e23495027eb5078db71bb95e4e4ff9ff3ab0d79d3dbbe77f81abdc780.webp','pro'],
  ['xg27ucs','monitor','ASUS','ROG Strix XG27UCS 27″ 160 Гц',7843000,0,'ac/20/e5/ac20e54397505553c78c4d1c09252eaa7d22af2c3517710ea0df300a543cceda.webp',''],
  ['xg27acg','monitor','ASUS','ROG Strix XG27ACG 27″ 180 Гц',5692500,0,'e9/d0/b4/e9d0b43f1d698bddb0e708cc38eed9b9066dbc4a8ca37c9ed5354242a0902209.webp',''],
  ['vg279qm','monitor','ASUS','TUF Gaming VG279QM 27″ 280 Гц',3146000,0,'25/12/df/2512dff862171950edd69bbf2a21a6d95363ca5188421fb40b2b6f9aad8dfd63.webp','hit'],
  ['g2725b','monitor','2E Gaming','G2725B 27″ 240 Гц IPS',1961850,0,'d1/00/bc/d100bc188ef744890f986cc55a6ba1fe9d6df93258cdb0ab83c283920422ffbc.webp',''],
  ['k1pro','keyboard','GravaStar','Mercury K1 Pro 75 CyberFlare',1490000,0,'13/f5/af/13f5af185da53812e642990d6f6a85e27f19d861c33ad7bb0277abc947fded63.webp','new'],
  ['huntsman','keyboard','Razer','Huntsman V2 TKL Purple Switch',1815000,0,'97/0f/a9/970fa938a55aa399605f5f70a1120d36083398f68d62716bb222c4832b36afb0.webp',''],
  ['v60','keyboard','GravaStar','Mercury V60 Pro RGB GunMetal',1750000,0,'74/98/54/749854913f21d73e56106f0bb7ac1c9f2a3c0544c60cd29fc524592bab25b19f.webp',''],
  ['alloy75','keyboard','HyperX','Alloy Rise 75',795000,1952000,'3f/fb/5e/3ffb5e6933c1603fe006ee5279de05a2d0bccb1b90ddcff1d3ac707f1c4d1ee5.webp','sale'],
  ['xtrfyk5','keyboard','Xtrfy','K5 Compact Black RGB',786500,1754500,'cf/6e/01/cf6e01f519a27257dc23724c49a74e3480ad6ce363a766b96ec739babb98ec1f.webp','sale'],
  ['keyv1','keyboard','Keychron','V1 75% Frosted Black, Red Switch',812500,907000,'a7/f4/83/a7f4833f468d6cc909eebffbb08946766bb56743e77b842376aced2b1fd7b901.webp','sale'],
  ['typex','keyboard','IO by Red Square','Typex v2 Amethyst',612500,0,'58/06/21/580621bdd8499e7d8595d988e1343bc73a176817cf5b1ec0d2fbbbe3e105ee37.webp',''],
  ['gprox2','mouse','Logitech','G Pro X2 Superstrike',2360000,0,'c7/62/32/c762325a18636d78ae3db4922045ba85a5e555f35783da16ba8a7f2e2cf02f0f.webp','pro'],
  ['dlore','mouse','SteelSeries','CS2 Dragon Lore Edition',1736000,0,'cf/4f/3a/cf4f3ac60db7aeab643c3097100d077a7f93344b4567dca11dec87bbdfc29fda.webp','hit'],
  ['sl2','mouse','Logitech','Pro X Superlight 2 SE Black',1395000,0,'4f/a8/5a/4fa85a90648e60ebf1b0fe16501d967ee58a0523ff240036ac225b98cda3e1d6.webp',''],
  ['mercx','mouse','GravaStar','Mercury X Pro 8KHz Neon Graffiti',1210000,0,'91/37/dc/9137dc3cb649e9d530e72fb1922e8763ad90f2e5cd7e02dcc0cbdaf1a8dd00ae.webp','new'],
  ['da2x','mouse','Razer','DeathAdder V2 X HyperSpeed',726000,0,'45/2a/0e/452a0ecf3233590d684902178683e28da7b33ed7c5e5febfa41b41115fbf855a.webp',''],
  ['haste2','mouse','HyperX','Pulsefire Haste 2 Core Wireless',650000,0,'fc/cf/16/fccf1635c4f649646558686ca801693024b0eb5cd6687745740b845ab9543237.webp',''],
  ['alpha2','headset','HyperX','Cloud Alpha 2 Wireless',3299000,0,'0b/e8/0f/0be80f7f55c5f1413ae6662ee825e87c574c4f0604d813d068a0de5cecb89082.webp','new'],
  ['prox2','headset','Logitech','G Pro X 2 Lightspeed Pink',2270000,0,'06/b7/13/06b7136fa11f2589d270b2e18c76f3e179225a571b2008cfdeb188fa27447897.webp',''],
  ['stinger2','headset','HyperX','Cloud Stinger II Wireless',1105000,0,'21/54/ab/2154ab0ec8ae8fbe8bba06e744fbbbd7d0dd15eec6becbe770e61084ace981c4.webp',''],
  ['kitty','headset','Razer','Kraken Kitty V2 BT White',1089000,0,'f6/1d/6f/f61d6f5edf109fda65517f19325017aefbac29080900a9b8e0378bfdb7f1a2b4.webp','hit'],
  ['krakenv4','headset','Razer','Kraken V4 X',979000,0,'32/1a/ed/321aeda687435981cf35374e3f8d71e755ae176b92800b13c6f44cff3507ebf7.webp',''],
  ['flipcast','stream','HyperX','FlipCast Mic',2831750,0,'87/90/b5/8790b57e80517abc74fdef85f5dfd5bd25845df02273edcdb38e280a484541a9.webp','new'],
  ['quadcast','stream','HyperX','QuadCast 2 S Black',2450000,0,'b2/e5/cf/b2e5cf458dfa66158d24972bbc417097cc6c6f023ce6cc010062fa21442345cc.webp','hit'],
  ['seiren','stream','Razer','Seiren V3 Chroma Black',1340000,0,'9c/74/22/9c742248d47928de20bc4ee867315295cce778a39b27b7e67cf0152aa1d9fea0.webp',''],
  ['c270','stream','Logitech','C270 HD Webcam',350000,0,'8f/a2/fd/8fa2fdbc6347b62c5424df257b90de85233763c95d017a8e4c84df373c35dae6.webp',''],
  ['vcomfort','chair','Thermaltake','V Comfort Series Black & Red',3719100,0,'4f/7c/dc/4f7cdcf11bbf7f33e460a228d981ed76817c0267a20bdfbe458e2fc7b3fc0a2b.webp',''],
  ['golem','chair','MYTH','GOLEM Gaming Chair Black',3630000,0,'3c/cd/28/3ccd28a51528e0f15af10f42f5456d72c738e4eaaf22617d3663484edc4b8ef6.webp','hit'],
  ['prince','chair','DXRacer','PRINCE',2875000,0,'07/99/da/0799da8ee277b33ae872a1cbd6bbf00782e75aa06c1ab59b2a4efcf101655a8c.webp',''],
  ['blast','chair','HyperX','Blast Core Black/Red',2238500,0,'75/dd/9f/75dd9fa5ca294d2d7587ce3cc36564d4a7a346284ef03d44ca4fafd1ce771c28.webp',''],
  ['deskxl','desk','UPG','Стол Антрацит Ultra Matt XL',3690000,0,'e0/ca/ac/e0caac4b0bfc7fb71982a63ef5c39705c80d07feec44dcf3e6c320969ba08e62.webp','upg'],
  ['ce150','desk','2E','CE150W Motorized White',3799000,0,'f8/5b/58/f85b5813f7d3c6c6208bbb72b50b7b4280a5472ebd32f33f29e0a26b4729af22.webp',''],
  ['h170i','parts','Corsair','iCUE LINK H170i RGB Black',2337000,0,'e3/f6/d6/e3f6d674e64be2d2c5a942fa44f449c30196e248b8b63ff60c7f615b7b7b7a23.webp',''],
  ['nhd15','parts','Noctua','NH-D15 Chromax Black',2290000,0,'8c/b8/68/8cb86822450ba731112f67e0f59e7352167dd1dd3da0dced0c0e647e0c686608.webp',''],
  ['bq1000','parts','be quiet!','Pure Power 12 M Gold 1000W',2904000,0,'f0/74/84/f07484ef187fa4d73e0ef1c62bdac6da0a76dc59b178dbeac362f20f10d7a612.webp',''],
  ['jonsbo','parts','Jonsbo','U5 Black',2286900,0,'aa/c0/f2/aac0f21da217608b9b923bfa2f92af744165dc364ea40dcd79f87f53f3dfb802.webp',''],
  ['h510i','parts','NZXT','H510i Black',605000,1681900,'3f/92/b3/3f92b3f7d51df4506814d6c6f521207c3b6246b4716a84ac4ce646c6726868d6.webp','sale'],
  ['lf3','parts','Arctic','Liquid Freezer III 280 A-RGB',2029500,0,'f8/89/3d/f8893d7d97d84531a5bcbd8ce4c46fd43a0fe244a275ae14828939af45ea3cb8.webp',''],
  ['qck','acc','SteelSeries','QcK Prism M RGB',302500,1210000,'7c/40/ee/7c40ee4aa508f1ee864a5abc740d232d300b31666361d5f5f376643c9386ea40.webp','sale'],
  ['matxl','acc','HyperX','Pulsefire Mat XL',423500,0,'e9/2e/70/e92e705cc6b702efbcc4ad078290eccd11825dc0636b5903a21244e2f53e6a83.webp',''],
  ['mecha','acc','Lunacy','SD Mecha XL',423000,0,'bb/65/f2/bb65f2f5203ca261b930432b5b5c90184f681b808d7578b681cbdcc36ad3589e.webp',''],
  ['g2000','acc','Edifier','Hecate G2000 PRO',1195000,0,'e9/5b/45/e95b4521b7299ff56f1f66b81c5e207becb03a7fd56b17be8eb144bfc96b35a0.webp',''],
  ['bluecave','acc','ASUS','Blue Cave AC2600 Wi-Fi',619500,980000,'8c/e0/0e/8ce00e6ff73b5f0646cf41eaafb537bd6d1ad6e86dce244cbdb83790e3a8f41b.webp','sale']
];
window.PRODUCTS = _P.map(([id, cat, brand, name, price, old, img, tag]) => ({ id, cat, brand, name, price, old, img, tag }));

/* =====================================================================
   КОНФИГУРАТОР. Корпус, охлаждение и БП — реальные товары UPG с ценами.
   Процессоры, видеокарты, память, SSD и плата — ОРИЕНТИРОВОЧНЫЕ цены
   (на upg.uz их пока нет): поправьте под свой прайс.
   score — условная мощность для расчёта FPS, w — потребление в ваттах.
   ===================================================================== */
window.BUILDER = {
  cpu: [
    { id: 'i5', name: 'Intel Core i5-14400F', socket: 'LGA1700', price: 2150000, score: 62, w: 150 },
    { id: 'r5', name: 'AMD Ryzen 5 7500F', socket: 'AM5', price: 2050000, score: 66, w: 90 },
    { id: 'i7', name: 'Intel Core i7-14700KF', socket: 'LGA1700', price: 4900000, score: 85, w: 250 },
    { id: 'r7', name: 'AMD Ryzen 7 7800X3D', socket: 'AM5', price: 5400000, score: 92, w: 120 },
    { id: 'r9', name: 'AMD Ryzen 7 9800X3D', socket: 'AM5', price: 6900000, score: 100, w: 140 }
  ],
  gpu: [
    { id: '5060', name: 'GeForce RTX 5060 8GB', price: 4300000, score: 55, w: 145 },
    { id: '5060ti', name: 'GeForce RTX 5060 Ti 16GB', price: 6000000, score: 66, w: 180 },
    { id: '5070', name: 'GeForce RTX 5070 12GB', price: 7600000, score: 78, w: 250 },
    { id: '5070ti', name: 'GeForce RTX 5070 Ti 16GB', price: 11000000, score: 92, w: 300 },
    { id: '5080', name: 'GeForce RTX 5080 16GB', price: 15500000, score: 108, w: 360 },
    { id: '5090', name: 'GeForce RTX 5090 32GB', price: 36000000, score: 150, w: 575 }
  ],
  ram: [
    { id: '16', name: '16 GB DDR5 (2×8)', price: 2900000, k: .95 },
    { id: '32', name: '32 GB DDR5 (2×16)', price: 5600000, k: 1 },
    { id: '64', name: '64 GB DDR5 (2×32)', price: 10800000, k: 1.01 }
  ],
  ssd: [
    { id: '1', name: 'NVMe SSD 1 TB', price: 1500000 },
    { id: '2', name: 'NVMe SSD 2 TB', price: 2800000 },
    { id: '4', name: 'NVMe SSD 4 TB', price: 5400000 }
  ],
  cool: [
    { id: 'f36', name: 'Arctic Freezer 36 A-RGB', price: 675000, cap: 180 },
    { id: 'lf3', name: 'Arctic Liquid Freezer III 280 A-RGB', price: 2029500, cap: 260 },
    { id: 'nhd15', name: 'Noctua NH-D15 Chromax Black', price: 2290000, cap: 250 },
    { id: 'h170i', name: 'Corsair iCUE LINK H170i RGB', price: 2337000, cap: 320 }
  ],
  case: [
    { id: 'c52', name: 'Ocypus Gamma C52 ARGB White', price: 550000 },
    { id: 'inf', name: 'GameMax Infinity Black', price: 1028000 },
    { id: 'king', name: 'Montech King Pro 65 Black', price: 1289000 },
    { id: 'u5', name: 'Jonsbo U5 Black', price: 2286900 }
  ],
  psu: [
    { id: 'p750', name: 'Ocypus Gamma P750', price: 549000, w: 750 },
    { id: 'p850', name: 'Ocypus Delta P850 White', price: 1089000, w: 850 },
    { id: 'bq1000', name: 'be quiet! Pure Power 12 M 1000W', price: 2904000, w: 1000 },
    { id: 'tf1', name: 'Thermaltake ToughPower TF1 1550W', price: 4550000, w: 1550 }
  ],
  board: { AM5: { name: 'Материнская плата B650 (AM5)', price: 1900000 }, LGA1700: { name: 'Материнская плата B760 (LGA1700)', price: 1700000 } },
  presets: [
    { id: 'start', ru: 'Старт', uz: 'Start', pick: { cpu: 'r5', gpu: '5060', ram: '16', ssd: '1', cool: 'f36', case: 'c52', psu: 'p750' } },
    { id: 'pro', ru: 'Киберспорт', uz: 'Kibersport', pick: { cpu: 'r7', gpu: '5070', ram: '32', ssd: '1', cool: 'lf3', case: 'inf', psu: 'p850' } },
    { id: 'ultra', ru: 'Ультра 1440p', uz: 'Ultra 1440p', pick: { cpu: 'r7', gpu: '5070ti', ram: '32', ssd: '2', cool: 'lf3', case: 'king', psu: 'p850' } },
    { id: 'legend', ru: 'Легенда 4K', uz: 'Afsona 4K', pick: { cpu: 'r9', gpu: '5090', ram: '64', ssd: '4', cool: 'h170i', case: 'u5', psu: 'tf1' } }
  ],
  // g — насколько игра зависит от видеокарты, c — от процессора (подобрано так, чтобы FPS был правдоподобным)
  games: [
    { k: 'CS2', g: 11, c: 10 },
    { k: 'Valorant', g: 14, c: 12 },
    { k: 'Dota 2', g: 5, c: 4.2 },
    { k: 'Fortnite', g: 3, c: 3.4 },
    { k: 'GTA V', g: 4.2, c: 3.6 },
    { k: 'Cyberpunk 2077', g: 1.6, c: 3.5 }
  ]
};

/* Игровые клубы на компьютерах UPG (с upg.uz/igrovye-kluby) */
window.CLUBS = ['MVP Bodomzor', 'MVP Kadisheva', 'MVP Foodmall', 'BeZone Alpomish', 'BeZone Novza', 'BeZone C1', 'DarkZone Kadisheva', 'DarkZone Premium Mirabad', 'Bazz Gaming', 'Fox Gaming', 'Vanguard Kadisheva'];

window.BRANDS = ['Logitech G', 'HyperX', 'Razer', 'Sony', 'ASUS ROG', 'GravaStar', 'Keychron', 'SteelSeries', 'BenQ Zowie', 'Corsair', 'Noctua', 'be quiet!', 'MSI', 'Thermaltake', 'Edifier', 'Rockstar Games'];
