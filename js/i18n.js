/* ============================================================
   LORIST — Centralized i18n dictionary + data + render logic
   Single source of truth used by every page (index / catalogue / contact).
   ============================================================ */

const FA_DICT = {
  fr: {
    dir: "ltr",
    meta: {
      siteName: "Lorist",
      titleHome: "Lorist — Floral & Events | Fleurs à Casablanca, livrées à domicile",
      descHome: "Lorist, Floral & Events à Casablanca : fleurs naturelles, artificielles et séchées. Bouquets, box et compositions signées Fleurs Alliance, livraison à domicile.",
      titleCatalogue: "Catalogue — Lorist | Bouquets, Box, Plantes & Compositions",
      descCatalogue: "Le catalogue Lorist : plantes, bouquets, box fleuris, compositions séchées et artificielles. Prix en MAD, livraison à domicile à Casablanca.",
      titleContact: "Nous trouver — Lorist | Casablanca",
      descContact: "Lorist, Floral & Events à Casablanca. Téléphone et WhatsApp, commande et livraison à domicile dans toute la ville."
    },
    nav: {
      home: "Accueil",
      catalogue: "Catalogue",
      occasions: "Catégories",
      find: "Nous trouver",
      contact: "Contact",
      cta: "Commander sur WhatsApp",
      changeAddr: "Changer l'adresse"
    },
    hero: {
      badge: "Livraison à domicile",
      eyebrow: "Lorist · Floral & Events",
      title: "Des fleurs composées avec soin, livrées à Casablanca.",
      lede: "Naturelles, artificielles ou séchées — bouquets, box et compositions préparés à la main et livrés chez vous, le jour même.",
      tagNatural: "Natural",
      tagArtificial: "Artificial",
      tagDried: "Dried",
      cta1: "Commander sur WhatsApp",
      cta2: "Voir le catalogue",
      scroll: "Découvrir",
      logoAlt: "Lorist — Floral & Events"
    },
    storebar: {
      eyebrow: "Vendu &amp; préparé par",
      name: "Fleurs Alliance",
      tag: "Flowers, Gifts",
      location: "Casablanca, Maroc",
      ratingLabel: "Note",
      deliveryLabel: "Frais de livraison",
      deliveryValue: "17.00 MAD",
      cta: "Voir tous les produits"
    },
    intro: {
      eyebrow: "L'atelier",
      title: "Un fleuriste pensé pour durer, une expérience pensée pour vous",
      body: "Lorist réunit les créations florales de Fleurs Alliance : bouquets frais, arrangements séchés et fleurs artificielles haut de gamme, pour les particuliers comme pour les événements — mariages, ouvertures, tables de fête. Chaque commande est préparée à la main, fleur par fleur, puis livrée directement à votre porte, partout à Casablanca.",
      stat1n: "5.0", stat1l: "note moyenne des commandes",
      stat2n: "14", stat2l: "catégories de créations",
      stat3n: "3", stat3l: "familles de fleurs : fraîches, séchées, artificielles"
    },
    occasions: {
      eyebrow: "Catégories",
      title: "Une fleur pour chaque instant",
      cta: "Voir la catégorie"
    },
    signature: {
      eyebrow: "Le catalogue",
      title: "Nos créations les plus demandées",
      note: "Sélection de créations et tarifs pratiqués sur nos canaux de commande — le catalogue complet, avec toutes les catégories, est consultable sur la page Catalogue.",
      cta: "Voir tout le catalogue",
      soldOut: "Épuisé"
    },
    gallery: {
      eyebrow: "En images",
      title: "L'atelier, en vrai",
      body: "Un aperçu de nos créations récentes — box, bouquets et compositions préparés dans notre atelier de Casablanca."
    },
    video: {
      eyebrow: "En mouvement",
      title: "Composé à la main, avant chaque livraison",
      body: "Chaque commande Lorist est assemblée fleur par fleur dans notre atelier, puis emballée avec soin avant de partir vers vous."
    },
    process: {
      eyebrow: "Comment ça marche",
      title: "De la commande à votre porte",
      s1t: "Choisissez", s1p: "Parcourez le catalogue Lorist ou décrivez-nous l'occasion directement par WhatsApp.",
      s2t: "Nous composons", s2p: "Chaque bouquet ou box est assemblé à la main dans notre atelier, le jour même de la commande.",
      s3t: "Livraison à Casablanca", s3p: "Remise à l'adresse de votre choix — frais de livraison fixes de 17.00 MAD, partout dans la ville."
    },
    proof: {
      eyebrow: "La confiance de nos clients",
      title: "Une communauté fidèle, saison après saison",
      stat: "5,0", statUnit: "／5 — note moyenne des commandes livrées par Fleurs Alliance",
      igTitle: "Suivez nos compositions",
      igBody: "Notre plus belle vitrine reste notre atelier en images : nos créations suivent chaque mariage, chaque anniversaire, chaque saison.",
      igCta: "Voir @fleurs_alliance"
    },
    address: {
      eyebrow: "Livraison",
      title: "Changer l'adresse",
      body: "Indiquez votre quartier pour connaître les délais de livraison estimés à Casablanca.",
      inputLabel: "Adresse ou quartier",
      inputPlaceholder: "Ex. Gauthier, Maârif, Bourgogne…",
      langLabel: "Langue",
      current: "Adresse actuelle",
      confirm: "Confirmer l'adresse",
      cancel: "Annuler",
      zonesTitle: "Quartiers fréquents",
      saved: "Adresse enregistrée pour cette commande."
    },
    location: {
      eyebrow: "Nous trouver",
      title: "L'atelier, à Gauthier",
      addrLabel: "Adresse atelier", addr: "72, Rue Moussa Bnou Noussair, Quartier Gauthier, Casablanca 20200",
      hoursLabel: "Horaires", hours: "Ouvert à partir de 9h, 7j/7 — merci de confirmer par téléphone avant de passer",
      phoneLabel: "Téléphone / WhatsApp", phone: "+212 666-655 233",
      igLabel: "Instagram", ig: "@fleurs_alliance",
      cta: "Itinéraire",
      pin: "72 Rue Moussa Bnou Noussair"
    },
    footer: {
      tagline: "Floral & Events — fleurs naturelles, artificielles et séchées, livrées à domicile à Casablanca.",
      navH: "Navigation",
      catH: "Catégories",
      infoH: "Informations",
      contactH: "Contact",
      addr: "72, Rue Moussa Bnou Noussair, Gauthier, Casablanca",
      phone: "+212 666-655 233",
      ig: "Instagram @fleurs_alliance",
      hoursShort: "Dès 9h, 7j/7",
      line: "« Une fleur bien choisie se souvient, elle, de l'occasion. »",
      rights: "Lorist — Floral & Events, Casablanca.",
      credit: "Créations préparées par Fleurs Alliance. Site indépendant, non affilié à Instagram, Glovo ou Yassir Food."
    },
    catPage: {
      eyebrow: "Catalogue complet",
      title: "Toutes nos créations",
      lede: "Prix en dirhams marocains (MAD). Les compositions évoluent selon la saison et la disponibilité des fleurs — écrivez-nous pour une création sur mesure. Les articles marqués « Épuisé » seront de retour prochainement.",
      cta: "Commander cette création",
      note: "Catalogue non exhaustif. Photographies : créations réelles de l'atelier Fleurs Alliance, propriété de Lorist.",
      soldOut: "Épuisé",
      all: "Tout"
    },
    contactPage: {
      eyebrow: "Nous trouver",
      title: "Parlons de votre commande",
      lede: "Pour toute commande, question sur une composition ou demande pour un événement, le plus rapide est de nous écrire directement sur WhatsApp ou Instagram.",
      cardOrderH: "Commander",
      cardOrderP: "Décrivez-nous l'occasion, votre budget et la date souhaitée — nous vous répondons avec une proposition.",
      cardVisitH: "Visiter l'atelier",
      cardVisitP: "L'atelier est ouvert au quartier Gauthier ; passez nous voir ou appelez avant de vous déplacer.",
      faqH: "Questions fréquentes",
      faq1q: "Livrez-vous partout à Casablanca ?", faq1a: "Oui — frais de livraison fixes de 17.00 MAD partout à Casablanca ; le délai exact dépend de votre quartier, à confirmer par WhatsApp.",
      faq2q: "Peut-on commander pour un mariage ou un événement ?", faq2a: "Oui — décor de cérémonie, centres de table et compositions sur mesure sont possibles, à discuter en amont selon la date et le lieu.",
      faq3q: "Quels moyens de commande utilisez-vous ?", faq3a: "Directement par téléphone ou WhatsApp, via notre page Instagram, ou via les applications Glovo et Yassir Food sous le nom Fleurs Alliance."
    },
    langNames: { fr: "FR", ar: "ع" }
  },

  ar: {
    dir: "rtl",
    meta: {
      siteName: "لوريست",
      titleHome: "لوريست — Floral & Events | زهور بالدار البيضاء، توصيل للمنازل",
      descHome: "لوريست، Floral & Events بالدار البيضاء: زهور طبيعية واصطناعية ومجففة. باقات وصناديق وتنسيقات من إعداد Fleurs Alliance، توصيل للمنازل.",
      titleCatalogue: "الكتالوج — لوريست | باقات، صناديق، نباتات وتنسيقات",
      descCatalogue: "كتالوج لوريست: نباتات، باقات، صناديق مزهرة، تنسيقات مجففة واصطناعية. الأسعار بالدرهم، توصيل للمنازل بالدار البيضاء.",
      titleContact: "أين نجدكم — لوريست | الدار البيضاء",
      descContact: "لوريست، Floral & Events بالدار البيضاء. الهاتف وواتساب، الطلب والتوصيل للمنازل في جميع أنحاء المدينة."
    },
    nav: {
      home: "الرئيسية",
      catalogue: "الكتالوج",
      occasions: "الفئات",
      find: "أين نجدكم",
      contact: "اتصل بنا",
      cta: "اطلب عبر واتساب",
      changeAddr: "تغيير العنوان"
    },
    hero: {
      badge: "توصيل للمنازل",
      eyebrow: "لوريست · Floral & Events",
      title: "زهور منسقة بعناية، توصَل داخل الدار البيضاء.",
      lede: "طبيعية أو اصطناعية أو مجففة — باقات وصناديق وتنسيقات مُعدّة يدويًا وتصل إلى منزلكم في نفس اليوم.",
      tagNatural: "طبيعية",
      tagArtificial: "اصطناعية",
      tagDried: "مجففة",
      cta1: "اطلب عبر واتساب",
      cta2: "شاهد الكتالوج",
      scroll: "اكتشف",
      logoAlt: "لوريست — Floral & Events"
    },
    storebar: {
      eyebrow: "يُباع ويُحضّر من طرف",
      name: "Fleurs Alliance",
      tag: "زهور، هدايا",
      location: "الدار البيضاء، المغرب",
      ratingLabel: "التقييم",
      deliveryLabel: "رسوم التوصيل",
      deliveryValue: "17.00 درهم",
      cta: "شاهد جميع المنتجات"
    },
    intro: {
      eyebrow: "الورشة",
      title: "بائع زهور بُني ليدوم، وتجربة صُممت من أجلكم",
      body: "يجمع لوريست تنسيقات Fleurs Alliance الزهرية: باقات طازجة وتنسيقات مجففة وزهور اصطناعية راقية، للأفراد وللمناسبات — الأعراس والافتتاحيات وموائد الأعياد. كل طلبية تُحضَّر يدويًا، زهرة بزهرة، ثم تُوصَّل مباشرة إلى بابكم في جميع أنحاء الدار البيضاء.",
      stat1n: "5.0", stat1l: "متوسط تقييم الطلبيات",
      stat2n: "14", stat2l: "فئة من التنسيقات",
      stat3n: "3", stat3l: "عائلات من الزهور: طازجة، مجففة، اصطناعية"
    },
    occasions: {
      eyebrow: "الفئات",
      title: "زهرة لكل مناسبة",
      cta: "شاهد الفئة"
    },
    signature: {
      eyebrow: "الكتالوج",
      title: "أكثر تنسيقاتنا طلبًا",
      note: "تشكيلة من التنسيقات والأسعار المعتمدة على قنوات الطلب لدينا — الكتالوج الكامل بجميع الفئات متوفر في صفحة الكتالوج.",
      cta: "شاهد الكتالوج الكامل",
      soldOut: "نفذ"
    },
    gallery: {
      eyebrow: "بالصور",
      title: "الورشة، كما هي",
      body: "لمحة عن أحدث تنسيقاتنا — صناديق وباقات وتركيبات من ورشتنا بالدار البيضاء."
    },
    video: {
      eyebrow: "بالحركة",
      title: "تُحضَّر يدويًا قبل كل توصيل",
      body: "كل طلبية لوريست تُجمَّع زهرة بزهرة في ورشتنا، ثم تُغلَّف بعناية قبل أن تنطلق إليكم."
    },
    process: {
      eyebrow: "كيف يعمل الأمر",
      title: "من الطلب إلى بابكم",
      s1t: "اختاروا", s1p: "تصفحوا كتالوج لوريست أو صفوا لنا المناسبة مباشرة عبر واتساب.",
      s2t: "نُحضّر", s2p: "كل باقة أو صندوق يُجمَّع يدويًا في ورشتنا، في نفس يوم الطلب.",
      s3t: "التوصيل بالدار البيضاء", s3p: "التسليم إلى العنوان الذي تختارونه — رسوم توصيل ثابتة 17.00 درهم، في جميع أنحاء المدينة."
    },
    proof: {
      eyebrow: "ثقة عملائنا",
      title: "مجتمع وفي، موسمًا بعد موسم",
      stat: "5,0", statUnit: "／5 — متوسط تقييم الطلبيات التي وصّلتها Fleurs Alliance",
      igTitle: "تابعوا تنسيقاتنا",
      igBody: "أجمل واجهة لنا تبقى ورشتنا بالصور: تنسيقاتنا ترافق كل عرس وكل عيد ميلاد وكل موسم.",
      igCta: "شاهد @fleurs_alliance"
    },
    address: {
      eyebrow: "التوصيل",
      title: "تغيير العنوان",
      body: "أدخلوا حيّكم لمعرفة آجال التوصيل التقديرية بالدار البيضاء.",
      inputLabel: "العنوان أو الحي",
      inputPlaceholder: "مثال: غوتييه، المعاريف، بورغونيا…",
      langLabel: "اللغة",
      current: "العنوان الحالي",
      confirm: "تأكيد العنوان",
      cancel: "إلغاء",
      zonesTitle: "أحياء متداولة",
      saved: "تم حفظ العنوان لهذه الطلبية."
    },
    location: {
      eyebrow: "أين نجدكم",
      title: "الورشة، بغوتييه",
      addrLabel: "عنوان الورشة", addr: "72، زنقة موسى بن نصير، حي غوتييه، الدار البيضاء 20200",
      hoursLabel: "أوقات العمل", hours: "مفتوح ابتداءً من 9 صباحًا، طوال أيام الأسبوع — يرجى التأكيد هاتفيًا قبل الزيارة",
      phoneLabel: "الهاتف / واتساب", phone: "212 666-655 233+",
      igLabel: "إنستغرام", ig: "@fleurs_alliance",
      cta: "الاتجاهات",
      pin: "72 زنقة موسى بن نصير"
    },
    footer: {
      tagline: "Floral & Events — زهور طبيعية واصطناعية ومجففة، تُوصَّل للمنازل بالدار البيضاء.",
      navH: "التصفح",
      catH: "الفئات",
      infoH: "معلومات",
      contactH: "اتصل بنا",
      addr: "72، زنقة موسى بن نصير، غوتييه، الدار البيضاء",
      phone: "212 666-655 233+",
      ig: "إنستغرام @fleurs_alliance",
      hoursShort: "ابتداءً من 9 صباحًا، طوال الأسبوع",
      line: "«الزهرة المختارة بعناية، هي وحدها من يتذكر المناسبة.»",
      rights: "لوريست — Floral & Events، الدار البيضاء.",
      credit: "تنسيقات من إعداد Fleurs Alliance. موقع مستقل، غير تابع لإنستغرام أو Glovo أو Yassir Food."
    },
    catPage: {
      eyebrow: "الكتالوج الكامل",
      title: "جميع تنسيقاتنا",
      lede: "الأسعار بالدرهم المغربي (MAD). تتغير التنسيقات حسب الموسم وتوفر الزهور — راسلونا لتنسيق مخصص. المنتجات المُعلَّمة «نفذ» ستعود قريبًا.",
      cta: "اطلب هذا التنسيق",
      note: "كتالوج غير شامل. الصور: تنسيقات حقيقية من ورشة Fleurs Alliance، مملوكة للوريست.",
      soldOut: "نفذ",
      all: "الكل"
    },
    contactPage: {
      eyebrow: "أين نجدكم",
      title: "لنتحدث عن طلبيتكم",
      lede: "لأي طلب أو سؤال عن تنسيق أو طلب لمناسبة، أسرع طريقة هي مراسلتنا مباشرة عبر واتساب أو إنستغرام.",
      cardOrderH: "اطلب",
      cardOrderP: "صفوا لنا المناسبة وميزانيتكم والتاريخ المطلوب — سنرد عليكم باقتراح مناسب.",
      cardVisitH: "زوروا الورشة",
      cardVisitP: "الورشة مفتوحة بحي غوتييه؛ مرّوا بنا أو اتصلوا قبل التنقل.",
      faqH: "أسئلة متكررة",
      faq1q: "هل توصلون إلى جميع أنحاء الدار البيضاء؟", faq1a: "نعم — رسوم توصيل ثابتة 17.00 درهم في جميع أنحاء الدار البيضاء؛ المدة الدقيقة تعتمد على حيّكم، تُؤكَّد عبر واتساب.",
      faq2q: "هل يمكن الطلب لعرس أو مناسبة؟", faq2a: "نعم — ديكور الحفل، وسط الموائد والتنسيقات المخصصة ممكنة، تُناقش مسبقًا حسب التاريخ والمكان.",
      faq3q: "ما هي وسائل الطلب المتاحة؟", faq3a: "مباشرة عبر الهاتف أو واتساب، عبر صفحتنا في إنستغرام، أو عبر تطبيقي Glovo و Yassir Food باسم Fleurs Alliance."
    },
    langNames: { fr: "FR", ar: "ع" }
  }
};

/* ---- Base path helper: makes the shared JS work correctly whether the
   current page is at the site root (index.html) or one level down
   (pages/*.html), and whether it's opened via file:// or a real server. ---- */
const LORIST_BASE = (function(){
  return window.location.pathname.indexOf("/pages/") !== -1 ? "../" : "";
})();

/* ---- Real photo assets (used across hero / gallery / product cards) ---- */
const LORIST_PHOTOS = [
  LORIST_BASE + "public/photos/1p.jpg",
  LORIST_BASE + "public/photos/2p.jpg",
  LORIST_BASE + "public/photos/3p.jpg",
  LORIST_BASE + "public/photos/4p.jpg",
  LORIST_BASE + "public/photos/5p.jpg",
  LORIST_BASE + "public/photos/6p.jpg",
  LORIST_BASE + "public/photos/7p.jpg"
];

/* ---- Categories (exact order requested) ---- */
const LORIST_CATEGORIES = [
  { slug:"plantes",              fr:"Plantes",               ar:"نباتات" },
  { slug:"fleurs-alliance",      fr:"Fleurs Alliance",        ar:"Fleurs Alliance" },
  { slug:"artificielle-flowers", fr:"Artificielle Flowers",   ar:"Artificielle Flowers" },
  { slug:"lilac-collection",     fr:"LILAC Collection",       ar:"LILAC Collection" },
  { slug:"composition-sechees",  fr:"Composition Séchées",    ar:"Composition Séchées" },
  { slug:"gift-flower",          fr:"Gift Flower",            ar:"Gift Flower" },
  { slug:"artificielles-gift",   fr:"Artificielles Gift",     ar:"Artificielles Gift" },
  { slug:"box-fleurs",           fr:"Box Fleurs",             ar:"Box Fleurs" },
  { slug:"vase-sechee",          fr:"Vase Séchée",            ar:"Vase Séchée" },
  { slug:"bouquet",              fr:"Bouquet",                ar:"Bouquet" },
  { slug:"roses-individual",     fr:"Roses Individual",       ar:"Roses Individual" },
  { slug:"box-love",             fr:"Box Love",               ar:"Box Love" },
  { slug:"sechee-love",          fr:"Séchée Love",            ar:"Séchée Love" },
  { slug:"bouquet-love",         fr:"Bouquet Love",           ar:"Bouquet Love" }
];

/* ---- Full product catalogue (55 items, exact names & prices as supplied) ----
   img is assigned cyclically from the real project photography (LORIST_PHOTOS)
   so every product card uses a genuine asset from the atelier. ---- */
const LORIST_PRODUCTS_RAW = [
  // Plantes
  { cat:"plantes", name:"Bambou Grande Taille - 3 Tiges", price:320 },
  { cat:"plantes", name:"Orchid Phalaenopsis", price:499 },
  { cat:"plantes", name:"Anthurium to offer taille S", price:299 },
  { cat:"plantes", name:"Dracena marginata to offer", price:350 },
  { cat:"plantes", name:"Small pink Rosier", price:180 },
  { cat:"plantes", name:"Orchidée Phalaenopsis Roses", price:420 },
  { cat:"plantes", name:"Areca palm taille M", price:199 },
  { cat:"plantes", name:"Spathiphyllum plant Grand taille", price:null, out:true },
  { cat:"plantes", name:"Dracaena taille M", price:399 },
  // Fleurs Alliance
  { cat:"fleurs-alliance", name:"Bouquet de 10 Rose blanche", price:240 },
  { cat:"fleurs-alliance", name:"Une Rose Emballée - Couleur de Votre", price:49 },
  { cat:"fleurs-alliance", name:"Bouquet De 15 Roses Blanche", price:299 },
  // Artificielle Flowers
  { cat:"artificielle-flowers", name:"Tableau Orchidée Green", price:599 },
  { cat:"artificielle-flowers", name:"Orchidée vase orange", price:299 },
  { cat:"artificielle-flowers", name:"Tableau Orchidée Violet", price:599 },
  { cat:"artificielle-flowers", name:"Orchidé vase", price:299 },
  // LILAC Collection
  { cat:"lilac-collection", name:"Bouquet de 15 Roses LILAC", price:299 },
  { cat:"lilac-collection", name:"Bouquet de 10 Roses LILAC", price:249 },
  // Composition Séchées
  { cat:"composition-sechees", name:"Composition vase donut pastel", price:549 },
  { cat:"composition-sechees", name:"Composition séchée Turquoise", price:699 },
  { cat:"composition-sechees", name:"Composition séchée unique color", price:699 },
  // Gift Flower
  { cat:"gift-flower", name:"Bouquet de 10 rose varié", price:299 },
  { cat:"gift-flower", name:"Bouquet summer color", price:199 },
  { cat:"gift-flower", name:"Bouquet Bon rétablissement", price:499 },
  { cat:"gift-flower", name:"Soft fresh Bouquet", price:299 },
  { cat:"gift-flower", name:"box harmonie", price:649 },
  { cat:"gift-flower", name:"Bouquet Pink Vibes", price:399 },
  { cat:"gift-flower", name:"Luxury Rose varié", price:899 },
  { cat:"gift-flower", name:"Bouquet light Life", price:299 },
  { cat:"gift-flower", name:"Bouquet fleurs saisonnières", price:399 },
  { cat:"gift-flower", name:"Bouquet Rainbow", price:320 },
  { cat:"gift-flower", name:"Real Bouquet", price:420 },
  // Artificielles Gift
  { cat:"artificielles-gift", name:"Luxury artificial Orchid", price:560 },
  // Box Fleurs
  { cat:"box-fleurs", name:"BoX amour Central Blanc", price:449 },
  { cat:"box-fleurs", name:"sweet pink Box", price:null, out:true },
  { cat:"box-fleurs", name:"Box amour", price:449 },
  { cat:"box-fleurs", name:"Pinky Box Flowers", price:null, out:true },
  { cat:"box-fleurs", name:"Box GG", price:399 },
  { cat:"box-fleurs", name:"Lux Box Initiale", price:null, out:true },
  // Vase Séchée
  { cat:"vase-sechee", name:"Pink Arrangement", price:null, out:true },
  { cat:"vase-sechee", name:"Lux Pink arrangement With eternal rose", price:null, out:true },
  { cat:"vase-sechee", name:"Nude unique Arrangement", price:499 },
  { cat:"vase-sechee", name:"Vase purple touch", price:null, out:true },
  // Bouquet
  { cat:"bouquet", name:"Bouquet Lilac", price:349 },
  { cat:"bouquet", name:"Lovely bouquet", price:299 },
  { cat:"bouquet", name:"Bouquet our happiness", price:499 },
  { cat:"bouquet", name:"Bouquet de 10 roses rouge", price:199 },
  { cat:"bouquet", name:"Bouquet de 5 rose rouge", price:149 },
  { cat:"bouquet", name:"Yellow chrysanthème bouquet", price:299 },
  // Roses Individual
  { cat:"roses-individual", name:"Rose individual", price:49 },
  // Box Love
  { cat:"box-love", name:"Box love avec central doré", price:799 },
  // Séchée Love
  { cat:"sechee-love", name:"Cloche Eternelle Love", price:599 },
  { cat:"sechee-love", name:"Cloche Sechée Grand taille", price:749 },
  { cat:"sechee-love", name:"Composition Redness 1", price:699 },
  // Bouquet Love
  { cat:"bouquet-love", name:"Bouquet Love flowers", price:499 }
];

const LORIST_PRODUCTS = LORIST_PRODUCTS_RAW.map((p, i)=>({
  id: i+1,
  cat: p.cat,
  name: p.name,
  price: p.price,
  out: !!p.out,
  img: LORIST_PHOTOS[i % LORIST_PHOTOS.length]
}));

/* Legacy aliases kept so any older reference still resolves */
const FA_PRODUCTS = LORIST_PRODUCTS;
const FA_TABS = LORIST_CATEGORIES.map(c=>c.slug);

/* ---- Casablanca delivery zones for the address switcher ---- */
const LORIST_ZONES = [
  "Gauthier", "Maârif", "Bourgogne", "Racine", "Palmier",
  "Centre-Ville", "Ain Diab", "Sidi Belyout", "Bourgogne Est", "Oasis"
];

function faGetLang(){
  const saved = localStorage.getItem("fa_lang");
  if(saved === "fr" || saved === "ar") return saved;
  return "fr";
}

function faSetLang(lang){
  localStorage.setItem("fa_lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = FA_DICT[lang].dir;
  faApplyDict(lang);
  document.querySelectorAll("[data-lang-btn]").forEach(b=>{
    b.setAttribute("aria-pressed", b.getAttribute("data-lang-btn") === lang ? "true" : "false");
  });
  if(typeof faOnLangChange === "function") faOnLangChange(lang);
}

function faApplyDict(lang){
  const dict = FA_DICT[lang];
  document.title = dict.meta[document.body.getAttribute("data-page-title-key")] || document.title;
  const descEl = document.querySelector('meta[name="description"]');
  if(descEl){
    const key = document.body.getAttribute("data-page-desc-key");
    if(key && dict.meta[key]) descEl.setAttribute("content", dict.meta[key]);
  }
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const path = el.getAttribute("data-i18n").split(".");
    let val = dict;
    for(const p of path){ val = val ? val[p] : undefined; }
    if(typeof val === "string"){
      el.textContent = val;
    }
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{
    const path = el.getAttribute("data-i18n-html").split(".");
    let val = dict;
    for(const p of path){ val = val ? val[p] : undefined; }
    if(typeof val === "string") el.innerHTML = val;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(el=>{
    // format: data-i18n-attr="placeholder:address.inputPlaceholder"
    el.getAttribute("data-i18n-attr").split(";").forEach(rule=>{
      const [attr, path] = rule.split(":");
      if(!attr || !path) return;
      let val = dict;
      path.split(".").forEach(p=>{ val = val ? val[p] : undefined; });
      if(typeof val === "string") el.setAttribute(attr.trim(), val);
    });
  });
}
