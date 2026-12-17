// Sample listings shown while the app is in beta, so testers can see how
// listings look. They are marked "مثال" and have no real contact details.
// To remove them, set SHOW_DEMO to false.
export const SHOW_DEMO = true;

const D = (id, n, o) => ({
  id: "demo-" + id, demo: true, status: "approved", cover: `demo/${id}_t.jpg`,
  imgs: Array.from({ length: n }, (_, i) => `demo/${id}_${i}.jpg`), ...o
});
const day = 86400000, now = Date.UTC(2026, 11, 15);

export const DEMO = [
  D("v1", 3, { cat: "sale", type: "villa", title: "فيلا مودرن مع مسبح – حي الملقا", price: 4850000, area: 625, rooms: 7, city: "الرياض", dist: "الملقا",
    desc: "فيلا دورين وملحق بتصميم حديث، مسبح خارجي، مجلس رجال ومجلس نساء، مطبخ مجهز، 5 غرف نوم ماستر، غرفة سائق وخادمة، مصعد. قريبة من طريق الملك فهد.", createdAt: now - 1 * day }),
  D("v2", 2, { cat: "sale", type: "villa", title: "فيلا فاخرة بواجهة حجر – أبحر الشمالية", price: 5900000, area: 750, rooms: 8, city: "جدة", dist: "أبحر الشمالية",
    desc: "فيلا قريبة من البحر، مسبح وحديقة واسعة، صالة علوية، تشطيب فاخر، تكييف مركزي، مواقف لـ 4 سيارات.", createdAt: now - 2 * day }),
  D("v3", 2, { cat: "sale", type: "villa", title: "فيلا حديثة دورين – حي الياسمين", price: 3650000, area: 450, rooms: 6, city: "الرياض", dist: "الياسمين",
    desc: "فيلا جديدة لم تسكن، شارع 20 م، مسبح، سطح بإطلالة، مطبخ راكب، ضمانات على الهيكل والسباكة والكهرباء.", createdAt: now - 3 * day }),
  D("v4", 2, { cat: "rent", type: "villa", per: "year", title: "فيلا للإيجار السنوي مع مسبح – الشاطئ", price: 180000, area: 500, rooms: 6, city: "الدمام", dist: "الشاطئ",
    desc: "فيلا مفروشة جزئياً، مسبح، حديقة، قريبة من الكورنيش والخدمات. الإيجار دفعتين.", createdAt: now - 4 * day }),
  D("v5", 2, { cat: "sale", type: "villa", title: "قصر صغير بإطلالة – حي السروات", price: 7200000, area: 1100, rooms: 9, city: "أبها", dist: "السروات",
    desc: "فيلا كبيرة على مرتفع بإطلالة جبلية، مسبح وجلسات خارجية، ملحق ضيافة، مناسبة للعائلات الكبيرة.", createdAt: now - 5 * day }),
  D("h1", 2, { cat: "sale", type: "house", title: "بيت دورين مع حديقة – حي النرجس", price: 2350000, area: 360, rooms: 5, city: "الرياض", dist: "النرجس",
    desc: "بيت مستقل دورين، حديقة، مجلس ومقلط، 4 غرف نوم، شارع شمالي، قريب من المدارس والمساجد.", createdAt: now - 6 * day }),
  D("h2", 2, { cat: "sale", type: "house", title: "بيت عائلي بكراج مزدوج – حي الروضة", price: 1650000, area: 400, rooms: 5, city: "خميس مشيط", dist: "الروضة",
    desc: "بيت بحالة ممتازة، كراج لسيارتين، مطبخ واسع، غرفة غسيل، خزان أرضي وعلوي.", createdAt: now - 7 * day }),
  D("h3", 2, { cat: "rent", type: "house", per: "year", title: "دور أرضي للإيجار – حي الحمراء", price: 55000, area: 300, rooms: 4, city: "الخبر", dist: "الحمراء",
    desc: "دور أرضي بمدخل مستقل وحوش، 3 غرف نوم ومجلس، مكيفات سبليت، عداد كهرباء مستقل.", createdAt: now - 8 * day }),
  D("h4", 2, { cat: "sale", type: "house", title: "بيت مودرن بتشطيب خشبي – حي الصفا", price: 1980000, area: 330, rooms: 5, city: "بريدة", dist: "الصفا",
    desc: "تصميم عصري، إضاءة طبيعية، صالة مفتوحة، سطح مع غرفة، قريب من الطريق الدائري.", createdAt: now - 9 * day }),
  D("a1", 3, { cat: "rent", type: "apt", per: "month", title: "شقة 3 غرف للإيجار الشهري – حي العليا", price: 4500, area: 160, rooms: 3, city: "الرياض", dist: "العليا",
    desc: "شقة في عمارة حديثة بمصعد، مطبخ راكب، موقف خاص، قريبة من المترو والمولات.", createdAt: now - 10 * day }),
  D("a2", 2, { cat: "sale", type: "apt", title: "شقة تمليك جديدة – حي الشاطئ", price: 890000, area: 185, rooms: 4, city: "جدة", dist: "الشاطئ",
    desc: "شقة في الدور الثاني، 3 غرف نوم وصالة ومجلس، 3 دورات مياه، تكييف مخفي، ضمان 10 سنوات.", createdAt: now - 11 * day }),
  D("a3", 2, { cat: "rent", type: "apt", per: "year", title: "شقة في مجمع سكني بمسبح – الشرفية", price: 48000, area: 140, rooms: 3, city: "جدة", dist: "الشرفية",
    desc: "مجمع سكني بحراسة، مسبح مشترك، صالة رياضية، شقة مفروشة بالكامل.", createdAt: now - 12 * day }),
  D("l1", 1, { cat: "land", type: "land", title: "أرض سكنية زاوية – مخطط معتمد", price: 1250000, area: 900, city: "الرياض", dist: "شمال الرياض",
    desc: "أرض على شارعين 20 م و 15 م، مخطط معتمد بالخدمات، صك إلكتروني، مناسبة لبناء فيلتين.", createdAt: now - 2 * day }),
  D("l2", 1, { cat: "land", type: "land", title: "أرض استثمارية على طريق سريع", price: 3400000, area: 5000, city: "القصيم", dist: "طريق الملك عبدالعزيز",
    desc: "أرض تجارية على واجهة طريق رئيسي، مناسبة لمحطة أو مستودعات أو مشروع تجاري. صك إلكتروني.", createdAt: now - 4 * day }),
  D("l3", 1, { cat: "land", type: "land", title: "أرض زراعية مع بئر – وادي الدواسر", price: 950000, area: 20000, city: "وادي الدواسر", dist: "شمال المحافظة",
    desc: "أرض زراعية بمساحة كبيرة، بئر ارتوازي، كهرباء قريبة، مناسبة للنخيل والأعلاف.", createdAt: now - 6 * day }),
  D("l4", 1, { cat: "land", type: "land", title: "استراحة مع أرض واسعة – طريق الخرج", price: 1450000, area: 3000, city: "الخرج", dist: "طريق الرياض – الخرج",
    desc: "أرض مسورة فيها مبنى صغير، مناسبة لاستراحة أو مزرعة، كهرباء وماء متوفرة.", createdAt: now - 8 * day })
];
