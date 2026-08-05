import essentialCottonTee from '../../imgs/Essential_Cotton_Tee.webp';
import linenShirt from '../../imgs/Linen_Shirt.webp';
import breathableShorts from '../../imgs/Breathable_Shorts.webp';
import lightChinoPants from '../../imgs/Light Chino Pants.webp';
import woolOvercoat from '../../imgs/Wool_Overcoat.jpg';
import paddedJacket from '../../imgs/Padded_Jacket.jpg';
import crewNeckKnit from '../../imgs/Crew_Neck_Knit.jpg';
import fleeceSweatshirt from '../../imgs/Fleece_Sweatshirt.jpeg';
import floralMidiDress from '../../imgs/Floral_Midi_Dress.webp';
import silkBlouse from '../../imgs/Silk_Blouse.webp';
import linenWrapTop from '../../imgs/Linen_Wrap_Top.avif';
import pleatedSkirt from '../../imgs/Pleated_Skirt.webp';
import trenchCoat from '../../imgs/Trench_Coat.avif';
import chunkyKnitSweater from '../../imgs/Chunky_Knit_Sweater.webp';
import fauxFurJacket from '../../imgs/Faux_Fur_Jacket.jpg';
import woolTrousers from '../../imgs/Wool_Trousers.jpg';
import stripedTee from '../../imgs/striped-tee.jpg';
import denimShorts from '../../imgs/denim_shorts.webp';
import cottonRomper from '../../imgs/Cotton_Romper.webp';
import knitSummerSet from '../../imgs/Knit_Summer_Set.jpeg';
import pufferCoat from '../../imgs/Puffer_Coat.webp';
import knitBeanie from '../../imgs/Knit_Beanie.jpg';
import fleeceHoodie from '../../imgs/fleece_hoodie.png';
import warmCardigan from '../../imgs/Warm_Cardigan.jpg';

// Wikimedia Commons: file titles stay readable and resolve to the actual image.
const commons = (file) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`;

export const products = [
  // ---- MEN : SUMMER ----
  {
    id: 'm1',
    category: 'men',
    season: 'summer',
    name_en: 'Essential Cotton Tee',
    name_ar: 'تيشيرت قطن أساسي',
    price: 29,
    rating: 4.8,
    reviews: 214,
    image: essentialCottonTee,
    desc_en: 'A soft, breathable cotton tee with a clean everyday fit. Pre-shrunk and made to last through every summer day.',
    desc_ar: 'تيشيرت قطني ناعم وقابل للتنفس بقصّة يومية نظيفة. مضغوط مسبقاً ومصمم ليدوم طوال أيام الصيف.'
  },
  {
    id: 'm2',
    category: 'men',
    season: 'summer',
    name_en: 'Linen Shirt',
    name_ar: 'قميص كتاني',
    price: 59,
    rating: 4.6,
    reviews: 128,
    image: linenShirt,
    desc_en: 'Lightweight European linen with a relaxed silhouette. Naturally cool against the skin, perfect for warm evenings.',
    desc_ar: 'كتان أوروبي خفيف بقصّة مريحة. منعش على البشرة بشكل طبيعي، مثالي للأمسيات الدافئة.'
  },
  {
    id: 'm3',
    category: 'men',
    season: 'summer',
    name_en: 'Breathable Shorts',
    name_ar: 'شورت مريح',
    price: 39,
    rating: 4.7,
    reviews: 96,
    image: breathableShorts,
    desc_en: 'Mid-length shorts in quick-dry fabric with an elastic waist and hidden pocket. Built for movement.',
    desc_ar: 'شورت بطول متوسط من قماش سريع الجفاف مع خصر مطاطي وجيب مخفي. مصمم للحركة.'
  },
  {
    id: 'm4',
    category: 'men',
    season: 'summer',
    name_en: 'Light Chino Pants',
    name_ar: 'سروال شينو خفيف',
    price: 49,
    rating: 4.5,
    reviews: 87,
    image: lightChinoPants,
    desc_en: 'Tapered chinos in a lightweight twill that keeps its shape. Dress them up or keep them casual.',
    desc_ar: 'بنطال شينو مدبب من قماش تويل خفيف يحافظ على شكله. أنيق أو كاجوال كما تشاء.'
  },
  // ---- MEN : WINTER ----
  {
    id: 'm5',
    category: 'men',
    season: 'winter',
    name_en: 'Wool Overcoat',
    name_ar: 'معطف صوف',
    price: 129,
    rating: 4.9,
    reviews: 173,
    image: woolOvercoat,
    desc_en: 'A tailored wool-blend overcoat with a double-breasted front and full lining. Timeless winter outerwear.',
    desc_ar: 'معطف صوف مصمم بإتقان بوجه مزدوج الأزرار وبطانة كاملة. إطلالة شتوية خالدة.'
  },
  {
    id: 'm6',
    category: 'men',
    season: 'winter',
    name_en: 'Padded Jacket',
    name_ar: 'جاكيت مبطن',
    price: 99,
    rating: 4.6,
    reviews: 142,
    image: paddedJacket,
    desc_en: 'Water-repellent shell with warm padding and a packable hood. City-proof comfort for cold mornings.',
    desc_ar: 'طبقة خارجية مقاومة للماء بحشوة دافئة وقبعة قابلة للطي. راحة مثالية لصباحات الشتاء الباردة.'
  },
  {
    id: 'm7',
    category: 'men',
    season: 'winter',
    name_en: 'Crew Neck Knit',
    name_ar: 'كنزة صوف دائرية',
    price: 69,
    rating: 4.7,
    reviews: 159,
    image: crewNeckKnit,
    desc_en: 'Mid-weight merino-soft knit with ribbed cuffs and hem. Layer it or wear it solo.',
    desc_ar: 'كنزة ناعمة متوسطة الوزن بأصفاد وحافة مضلعة. ارتدها كطبقة أو وحدها.'
  },
  {
    id: 'm8',
    category: 'men',
    season: 'winter',
    name_en: 'Fleece Sweatshirt',
    name_ar: 'سويت شيرت صوف',
    price: 55,
    rating: 4.4,
    reviews: 112,
    image: fleeceSweatshirt,
    desc_en: 'Brushed-back fleece with a relaxed hood. The softest layer in your winter rotation.',
    desc_ar: 'صوف ناعم مقلّم بقصّة مريحة. من أدفأ طبقاتك في الشتاء.'
  },

  // ---- WOMEN : SUMMER ----
  {
    id: 'w1',
    category: 'women',
    season: 'summer',
    name_en: 'Floral Midi Dress',
    name_ar: 'فستان مزهر بطبعات',
    price: 79,
    rating: 4.8,
    reviews: 236,
    image: floralMidiDress,
    desc_en: 'A flowing midi dress in a soft floral print with a smocked waist. Effortless for daytime and evening.',
    desc_ar: 'فستان ميدي متدفق بطبعات زهرية ناعمة مع خصر مطاطي. بلا مجهود للنهار والمساء.'
  },
  {
    id: 'w2',
    category: 'women',
    season: 'summer',
    name_en: 'Silk Blouse',
    name_ar: 'بلوزة حريرية',
    price: 64,
    rating: 4.7,
    reviews: 181,
    image: silkBlouse,
    desc_en: 'Satin-smooth blouse with a subtle sheen and relaxed drape. Pairs beautifully with trousers or denim.',
    desc_ar: 'بلوزة ساتان ناعمة بلمعة خفيفة وقصّة مريحة. تنسجم مع البناطيل أو الجينز.'
  },
  {
    id: 'w3',
    category: 'women',
    season: 'summer',
    name_en: 'Linen Wrap Top',
    name_ar: 'توب كتاني',
    price: 45,
    rating: 4.5,
    reviews: 94,
    image: linenWrapTop,
    desc_en: 'A breezy wrap top in crisp linen with ties at the waist. Cool comfort for hot days.',
    desc_ar: 'توب كتاني منعش برباط عند الخصر. راحة باردة للأيام الحارة.'
  },
  {
    id: 'w4',
    category: 'women',
    season: 'summer',
    name_en: 'Pleated Skirt',
    name_ar: 'تنورة مجعدة',
    price: 54,
    rating: 4.6,
    reviews: 138,
    image: pleatedSkirt,
    desc_en: 'Crisp pleats that move with you, in a fabric that resists wrinkles. An instant summer staple.',
    desc_ar: 'طيّات أنيقة تتحرك معك، من قماش لا يتجعد. قطعة صيفية أساسية.'
  },
  // ---- WOMEN : WINTER ----
  {
    id: 'w5',
    category: 'women',
    season: 'winter',
    name_en: 'Trench Coat',
    name_ar: 'معطف رينكوت',
    price: 139,
    rating: 4.9,
    reviews: 198,
    image: trenchCoat,
    desc_en: 'A classic trench in water-resistant gabardine with belt and storm flap. Polished for any occasion.',
    desc_ar: 'رينكوت كلاسيكي من قماش الجاباردين المقاوم للماء مع حزام. أناقة في كل مناسبة.'
  },
  {
    id: 'w6',
    category: 'women',
    season: 'winter',
    name_en: 'Chunky Knit Sweater',
    name_ar: 'كنزة خشنة',
    price: 74,
    rating: 4.7,
    reviews: 167,
    image: chunkyKnitSweater,
    desc_en: 'An oversized chunky knit in soft wool-cotton blend. Hugs you warm on the coldest days.',
    desc_ar: 'كنزة خشنة بقصّة واسعة من مزيج صوف وقطن ناعم. تدفّئك في أبرد الأيام.'
  },
  {
    id: 'w7',
    category: 'women',
    season: 'winter',
    name_en: 'Faux Fur Jacket',
    name_ar: 'جاكيت فرو',
    price: 119,
    rating: 4.8,
    reviews: 154,
    image: fauxFurJacket,
    desc_en: 'Plush, cruelty-free faux fur with a satin lining. A bold statement for cold nights out.',
    desc_ar: 'فرو صناعي فاخر خالٍ من القسوة مع بطانة ساتان. إطلالة جريئة لليالي الباردة.'
  },
  {
    id: 'w8',
    category: 'women',
    season: 'winter',
    name_en: 'Wool Trousers',
    name_ar: 'سروال صوف',
    price: 84,
    rating: 4.5,
    reviews: 76,
    image: woolTrousers,
    desc_en: 'High-waisted wool trousers with a pressed crease. Office-ready and winter-warm.',
    desc_ar: 'بنطال صوف عالي الخصر بخط كيّ أنيق. جاهز للعمل ودافئ للشتاء.'
  },

  // ---- KIDS : SUMMER ----
  {
    id: 'k1',
    category: 'kids',
    season: 'summer',
    name_en: 'Striped Tee',
    name_ar: 'تيشيرت مخطط',
    price: 19,
    rating: 4.6,
    reviews: 89,
    image: stripedTee,
    desc_en: 'Classic striped tee in soft combed cotton. Colors stay bright through endless washes.',
    desc_ar: 'تيشيرت مخطط كلاسيكي من قطن ممشّط ناعم. ألوانه تبقى زاهية بعد غسلات متعددة.'
  },
  {
    id: 'k2',
    category: 'kids',
    season: 'summer',
    name_en: 'Denim Shorts',
    name_ar: 'شورت جينز',
    price: 24,
    rating: 4.4,
    reviews: 63,
    image: denimShorts,
    desc_en: 'Stretchy denim shorts with an adjustable waist. Built for playground adventures.',
    desc_ar: 'شورت جينز مطاطي بخصر قابل للتعديل. مصمم لمغامرات الملعب.'
  },
  {
    id: 'k3',
    category: 'kids',
    season: 'summer',
    name_en: 'Cotton Romper',
    name_ar: 'بدلة صيفية',
    price: 27,
    rating: 4.7,
    reviews: 71,
    image: cottonRomper,
    desc_en: 'One-piece romper in breathable organic cotton. Easy dressing, all-day comfort.',
    desc_ar: 'بدلة قطعة واحدة من قطن عضوي قابل للتنفس. ارتداء سهل وراحة طوال اليوم.'
  },
  {
    id: 'k4',
    category: 'kids',
    season: 'summer',
    name_en: 'Knit Summer Set',
    name_ar: 'طقم صيفي',
    price: 32,
    rating: 4.5,
    reviews: 54,
    image: knitSummerSet,
    desc_en: 'A coordinated tee-and-shorts set in soft jersey. Perfect for warm, carefree days.',
    desc_ar: 'طقم مكوّن من تيشيرت وشورت من الجيرسي الناعم. مثالي للأيام الدافئة.'
  },
  // ---- KIDS : WINTER ----
  {
    id: 'k5',
    category: 'kids',
    season: 'winter',
    name_en: 'Puffer Coat',
    name_ar: 'معطف منفوخ',
    price: 59,
    rating: 4.8,
    reviews: 118,
    image: pufferCoat,
    desc_en: 'Lightweight puffer with a cozy hood and zip-up front. Warmth without the bulk.',
    desc_ar: 'معطف منفوخ خفيف بقبعة دافئة وسحاب أمامي. دفء دون حجْم زائد.'
  },
  {
    id: 'k6',
    category: 'kids',
    season: 'winter',
    name_en: 'Knit Beanie',
    name_ar: 'قبعة صوف',
    price: 14,
    rating: 4.6,
    reviews: 95,
    image: knitBeanie,
    desc_en: 'Soft ribbed beanie in a gentle stretch knit. Keeps little heads warm and cozy.',
    desc_ar: 'قبعة صوف مضلعة ناعمة ومطاطية. تدفّئ رؤوس الصغار براحة.'
  },
  {
    id: 'k7',
    category: 'kids',
    season: 'winter',
    name_en: 'Fleece Hoodie',
    name_ar: 'هودي صوف',
    price: 39,
    rating: 4.5,
    reviews: 82,
    image: fleeceHoodie,
    desc_en: 'A cozy fleece hoodie with kangaroo pocket. The go-to layer for cold afternoons.',
    desc_ar: 'هودي صوف دافئ بجيب أمامي. الطبقة المفضلة للأمسيات الباردة.'
  },
  {
    id: 'k8',
    category: 'kids',
    season: 'winter',
    name_en: 'Warm Cardigan',
    name_ar: 'كارديغان دافئ',
    price: 34,
    rating: 4.4,
    reviews: 47,
    image: warmCardigan,
    desc_en: 'Button-up cardigan in a soft blend that layers easily over any outfit.',
    desc_ar: 'كارديغان بأزرار من مزيج ناعم يسهل ارتداؤه فوق أي إطلالة.'
  }
];

export const byCategory = (cat) => products.filter((p) => p.category === cat);
export const bySeason = (season) => products.filter((p) => p.season === season);
export const byId = (id) => products.find((p) => p.id === id);

export const heroImages = {
  summer: commons('Woman in Summer Clothing MET DP114921.jpg'),
  winter: commons('Women in Iceland wearing winter clothing.jpg'),
  hero: commons('ClothingReadyWear.jpg'),
  categoryHero: commons('ClothingReadyWear.jpg')
};
