/* =========================================================
   קובץ התוכן של האתר – כאן עורכים פרטים, מוצרים ועבודות.
   אין צורך לגעת בקבצים האחרים כדי לעדכן תוכן.
   ========================================================= */

const SITE = {
  name: "אורן קצב",
  nameEn: "OREN KAZAV",
  tagline: "סטודיו לעיצוב ומיתוג",
  // מספר וואטסאפ בפורמט בינלאומי, בלי + ובלי 0 בהתחלה
  whatsapp: "972502774001",
  phone: "050-2774001",
  email: "",
  instagram: "https://www.instagram.com/orenkazav/",
  instagramHandle: "orenkazav",
  pickup: "איסוף עצמי מקריית אתא",
  shipping: "משלוחים עד הבית לכל הארץ",
};

/* קטגוריות הקטלוג */
const CATEGORIES = [
  { id: "holidays", name: "חגים" },
  { id: "staff",    name: "צוותים וסוף שנה" },
  { id: "events",   name: "אירועים ושמחות" },
  { id: "personal", name: "מתנות אישיות" },
  { id: "kids",     name: "ילדים" },
];

/* טכניקות (מופיעות כתגיות על המוצרים) */
const TECHNIQUES = {
  uv:      "הדפסת UV",
  engrave: "חריטה",
  print:   "הדפסה",
  foil:    "הטבעת זהב",
  design:  "עיצוב אישי",
};

/* =========================================================
   Catalog products
   image:  a single photo from images/works (file name without extension), e.g. "personal-candle".
   folder: a photo album – the name of a folder in חומרים/ (e.g. "חורף"). `npm run images`
           turns its photos into images/catalog/<id>/, and the product window shows them as a gallery.
   cover:  which photo of the album is shown first (1 = the first file in the folder).
   With neither image nor folder, the card shows a placeholder with the logo.
   ========================================================= */
const PRODUCTS = [
  {
    id: "winter",
    name: "חורף",
    folder: "חורף",
    cover: 5,
    category: "staff",
    techniques: ["uv", "print", "design"],
    desc: "מארזי חורף מחממים: כוס זכוכית או תרמוס עם שם בהדפסת UV, חליטות, מקלות קינמון ותפוזים מיובשים – באריזה מעוצבת. מתנה לצוותים, ללקוחות ולמשפחה.",
    includes: ["כוס זכוכית או תרמוס עם שם", "חליטות ותבלינים לשתייה חמה", "אריזה מעוצבת וסרט", "ברכה אישית"],
    minQty: "לפי הזמנה",
  },
  {
    id: "hanukkah",
    name: "חנוכה",
    folder: "חנוכה",
    cover: 3,
    category: "holidays",
    techniques: ["print", "uv", "design"],
    desc: "מתנות חנוכה לגנים, לבתי ספר, לצוותים ולמשפחה: קופות עם שם, ערכות צביעה, מנורות לילה ומארזי חג באריזה חגיגית.",
    includes: ["קופה או מתנה עם שם", "ערכת צביעה וטושים", "מארזי חג", "אריזה חגיגית"],
    minQty: "מיחידה אחת",
  },
  {
    id: "name-stickers",
    name: "מדבקות שם לילדים",
    folder: "מדבקות שם לילדים",
    cover: 9,
    category: "kids",
    techniques: ["print", "uv", "design"],
    desc: "מדבקות שם עמידות לציוד בית הספר והגן, בצבעים ובעיצובים לבחירה – וגם מחזיקי מפתחות מפרספקס עם שם.",
    includes: ["דף מדבקות בגדלים שונים", "עיצוב עם שם הילד/ה", "צבעים לבחירה"],
    minQty: "סט אחד",
  },
  {
    id: "perspex-signs",
    name: "שלטי פרספקס",
    folder: "שלטי פרספקס",
    cover: 21,
    category: "personal",
    techniques: ["uv", "engrave", "design"],
    desc: "שלטים מפרספקס בעיצוב אישי: שלטי לוגו לעסקים, ברכת העסק, שלטי משפחה לדלת, מזוזות ושילוט למשרד.",
    includes: ["שלט בעיצוב אישי", "התאמה ללוגו או לטקסט שלכם", "הדמיה לאישור לפני הייצור"],
    minQty: "לפי הזמנה",
  },
  {
    id: "rosh-hashana",
    name: "ראש השנה",
    folder: "ראש השנה",
    cover: 1,
    category: "holidays",
    techniques: ["engrave", "uv", "print", "design"],
    desc: "מארזי שנה טובה למשפחה, לצוות וללקוחות: דבש, יין, שוקולד ופרחים יבשים באריזה מעוצבת, לצד קערות סימנים, שופרות עם שם, צלחות דבש וקופסאות יין מבמבוק בחריטה אישית.",
    includes: ["דבש, יין ומטעמים לחג", "פריט חרוט או מודפס עם שם או לוגו", "פרחים יבשים ואריזה מעוצבת", "ברכה אישית"],
    minQty: "מיחידה אחת",
  },
  {
    id: "pesach",
    name: "פסח",
    folder: "פסח",
    cover: 50,
    category: "holidays",
    techniques: ["uv", "engrave", "print", "design"],
    desc: "מארזי פסח לעובדים, ללקוחות ולמשפחה: יין, שמן זית, נרות ומטעמים לחג, לצד הגדות, קערות סדר, כיסויי מצה ומגשי במבוק בחריטה עם שם המשפחה או הלוגו.",
    includes: ["הגדה או כיסוי מצה עם שם המשפחה", "קערת סדר, מגש או לוח חרוט", "יין, שמן זית, נרות ומטעמים לחג", "אריזה חגיגית וברכה אישית"],
    minQty: "לפי הזמנה",
  },
  {
    id: "purim",
    name: "פורים",
    folder: "פורים",
    cover: 13,
    category: "holidays",
    techniques: ["print", "uv", "design"],
    desc: "משלוחי מנות בעיצוב אחיד ומותאם – בקופסאות שקופות, בשקיות ובאריזות קרטון, עם יין, עוגיות, אוזני המן וממתקים. לגן, לכיתה, לצוות, לעסק ולמשפחה.",
    includes: ["אריזה מעוצבת לפורים", "מדבקה או תגית עם שם או לוגו", "תכולה לבחירה: יין, עוגיות, ממתקים"],
    minQty: "לפי הזמנה",
  },
  {
    id: "tu-bishvat",
    name: "טו בשבט",
    folder: "טו בשבט",
    cover: 1,
    category: "holidays",
    techniques: ["print", "design"],
    desc: "מארזי פירות יבשים לטו בשבט בקופסאות קרטון ובשקיות שקופות, עם תגית מודפסת וברכה אישית. אפשר לצרף כוס עם שם. לגן, לכיתה, לצוות ולעסק.",
    includes: ["מבחר פירות יבשים", "אריזה מעוצבת לחג", "תגית או מדבקה עם שם או לוגו", "ברכה אישית"],
    minQty: "לפי הזמנה",
  },
  {
    id: "kids-gifts",
    name: "ילדים",
    folder: "ילדים",
    cover: 28,
    category: "kids",
    techniques: ["uv", "print", "design"],
    desc: "בקבוקי שתייה, קופסאות אוכל, מחזיקי מפתחות, טושים, עפרונות ולוחות מחיקים – כולם עם שם הילד או הילדה. מתנה לתחילת שנה, לגן ולסוף שנה.",
    includes: ["בקבוק או קופסת אוכל עם שם", "מחזיק מפתחות מפרספקס עם שם", "ערכות יצירה, טושים ועפרונות עם שם", "אריזה וברכה"],
    minQty: "מיחידה אחת",
  },
  {
    id: "personal-gifts",
    name: "מתנות אישיות",
    folder: "מתנות אישיות",
    cover: 1,
    category: "personal",
    techniques: ["engrave", "uv", "foil", "design"],
    desc: "מתנות עם הקדשה אישית: \"מזמור לתודה\" ותפילות על עץ ופרספקס, סידורים ותהילים בהטבעת זהב, קרשי חיתוך חרוטים, מחזיקי מפתחות, נרות ומארזים לכל אירוע.",
    includes: ["פריט חרוט או מודפס עם שם", "סידור או תהילים בהטבעה אישית", "נרות, פרחים יבשים ואריזה", "ברכה אישית"],
    minQty: "מיחידה אחת",
  },
  {
    id: "events",
    name: "אירועים ושמחות",
    folder: "אירועים ושמחות",
    cover: 26,
    category: "events",
    techniques: ["uv", "engrave", "print", "foil", "design"],
    desc: "מיתוג מלא לחתונה, לחינה, לבר ובת מצווה, לברית וליום הולדת: הזמנות, קולבים לשמלה עם שמות, תגיות ומגנטים, חמסות פרספקס, שלטים, ברכות כלה, תפריטים, כרטיסי הושבה ומארזי תודה לאורחים.",
    includes: ["הזמנות, תפריטים וכרטיסי הושבה", "קולב, שלט או ברכה מפרספקס עם שמות", "תגיות ומתנות לאורחים בעיצוב אחיד", "אריזה מעוצבת לפי צבעי האירוע"],
    minQty: "לפי הזמנה",
  },
  {
    id: "pink-cubes",
    name: "קוביית מתנה עם סרט ורוד",
    category: "personal",
    techniques: ["uv", "design"],
    desc: "קובייה שקופה עם נר, מפיץ ריח ושם אישי, סגורה בסרט ורוד. מתנה עדינה ליום הולדת או סתם כי בא לפנק.",
    includes: ["נר ריחני", "מפיץ ריח עם שם", "קופסה שקופה וסרט"],
    minQty: "מיחידה אחת",
    image: "pink-cubes",
  },
];

/* =========================================================
   גלריית עבודות – פרויקטים שבוצעו (image = שם קובץ מתוך images/works)
   ========================================================= */
const GALLERY = [
  { title: "מארז כלה עם סידור אישי",       tag: "אירועים",  image: "siddur-box" },
  { title: "מפיצי ריח בשמות – סוף שנה",     tag: "צוותים",   image: "diffuser-names" },
  { title: "כרטיסי הפרשת חלה בהטבעת זהב",   tag: "אירועים",  image: "challah-cards" },
  { title: "מארז פרימיום שחור",             tag: "מתנה אישית", image: "black-box" },
  { title: "מחברות אישיות לצוות החינוכי",   tag: "צוותים",   image: "teacher-notebooks" },
  { title: "סידורים בהטבעה – בת מצווה",     tag: "אירועים",  image: "siddur-gift" },
  { title: "לוחות במבוק חרוטים",            tag: "חגים",     image: "engraved-boards" },
  { title: "קוביות מתנה בוורוד",            tag: "מתנה אישית", image: "pink-cubes" },
];

/* תמונות לרצועת האינסטגרם */
const INSTAGRAM_FEED = ["personal-candle", "staff-candle-boxes", "thanks-wrap", "siddur-box", "challah-cards", "diffuser-names"];
