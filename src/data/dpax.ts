export type GroomingModeId = "cut" | "shave" | "perm" | "spa";

export interface GroomingHotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  x: number;
  y: number;
}

export interface GroomingMode {
  id: GroomingModeId;
  shortLabel: string;
  name: string;
  code: string;
  accent: string;
  accentSoft: string;
  badge: string;
  image: string;
  imageAlt: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroLead: string;
  chapter2Title: string;
  specsLeft: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  specsRight: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  chapter3Eyebrow: string;
  chapter3Headline: string;
  chapter3Body: string;
  chapter3Pills: string[];
  chapter4Eyebrow: string;
  chapter4Headline: string;
  chapter4Sub: string;
  hotspots: GroomingHotspot[];
  bookingTitle: string;
  bookingNote: string;
  variants: { label: string; duration: string }[];
}

export const DPAX_BUSINESS = {
  name: "D'Pax Barbershop",
  shortName: "d'pax.",
  tagline: "Modern Gentlemen's Grooming · Citywalk Lippo Cikarang",
  locationShort: "Citywalk Lippo Cikarang, Lt. 1",
  address:
    "Citywalk Lippo Cikarang (Lantai 1 / area Loading Farmer), Jl. MH. Thamrin No. Kav. 108, Sukaresmi, Cikarang Selatan, Kab. Bekasi, Jawa Barat 17530",
  hours: "Setiap hari mengikuti jam operasional Citywalk Lippo Cikarang (10:00 – 21:00 WIB)",
  whatsappDisplay: "+62 813-2155-2407",
  whatsappHref: "https://wa.me/6281321552407",
  mapsQuery: "D'Pax Barbershop Citywalk Lippo Cikarang Jl MH Thamrin Sukaresmi",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Citywalk+Lippo+Cikarang+Jl+MH+Thamrin+Sukaresmi",
};

export const STYLE_PREFERENCES = [
  { id: "fade", label: "Fade / Taper", desc: "Clean low, mid, atau high fade" },
  { id: "executive", label: "Classic Executive", desc: "Side part / slick back rapi kantor" },
  { id: "korean", label: "Korean Texture", desc: "Comma hair / two-block modern" },
  { id: "beard", label: "Cut + Beard", desc: "Potong rambut + rapikan jenggot" },
];

export const GROOMING_MODES: GroomingMode[] = [
  {
    id: "cut",
    shortLabel: "Signature Cut",
    name: "Signature Gentlemen's Cut",
    code: "01",
    accent: "#B47B2B",
    accentSoft: "rgba(180, 123, 43, 0.16)",
    badge: "45 Min",
    image: "/images/barber-cut.jpg",
    imageAlt: "Potongan rambut pria presisi di kursi barbershop modern D'Pax",
    heroEyebrow: "01 — PRECISION HAIRCUT & STYLING",
    heroHeadline: "Potongan tajam. Rapi sepanjang minggu.",
    heroLead:
      "Konsultasi bentuk kepala dan arah tumbuh rambut sebelum eksekusi fade, taper, atau classic cut — lengkap dengan keramas hangat, pijat ringan, dan styling pomade.",
    chapter2Title: "SPESIFIKASI CUT",
    specsLeft: [
      { label: "TEKNIK", value: "SCISSOR + FADE", sub: "Gradasi halus & garis tengkuk rapi" },
      { label: "TERMASUK", value: "WASH & MASSAGE", sub: "Keramas, handuk hangat & tonic" },
    ],
    specsRight: [
      { label: "DURASI", value: "40–45 MNT", sub: "Tanpa terburu-buru, hasil konsisten" },
      { label: "STYLING", value: "MATTE / SHINE", sub: "Clay, pomade, atau powder pilihan" },
    ],
    chapter3Eyebrow: "03 — CLEAN DETAILING & FINISH",
    chapter3Headline: "Bukan sekadar pendek — tapi pas dengan karakter wajah.",
    chapter3Body:
      "Kapster kami menyesuaikan tinggi taper, ketebalan bagian atas, dan tekstur ujung rambut agar tetap mudah diatur sendiri di rumah maupun saat berangkat kerja.",
    chapter3Pills: ["Konsultasi Bentuk Wajah", "Skin / Mid / Low Fade", "Hot Towel Finish", "Hair Tonic & Styling"],
    chapter4Eyebrow: "04 — DETAIL PRESISI POTONGAN",
    chapter4Headline: "Rapi di setiap sudut, dari pelipis hingga tengkuk.",
    chapter4Sub: "Klik titik detail untuk melihat standar potongan di D'Pax Barbershop.",
    hotspots: [
      {
        id: "crown",
        label: "Tekstur Atas",
        title: "Point Cutting & Volume Control",
        detail: "Penipisan terukur agar rambut bagian atas tidak mengembang kaku dan mudah ditata dalam 2 menit.",
        x: 42,
        y: 30,
      },
      {
        id: "fade",
        label: "Gradasi Samping",
        title: "Seamless Taper / Fade",
        detail: "Transisi clipper presisi dari pelipis ke sisi atas tanpa garis patah yang kasar.",
        x: 64,
        y: 48,
      },
      {
        id: "neck",
        label: "Line-Up & Tengkuk",
        title: "Razor Edge Detailing",
        detail: "Garis rambut di sekitar telinga dan tengkuk dirapikan bersih agar tampilan tampak segar lebih lama.",
        x: 46,
        y: 68,
      },
    ],
    bookingTitle: "Booking Signature Haircut.",
    bookingNote:
      "Pilih gaya rambut dan paket di bawah, lalu kirim langsung ke WhatsApp D'Pax Barbershop Citywalk Lippo Cikarang.",
    variants: [
      { label: "Gentlemen's Cut (Cut + Wash + Styling)", duration: "45 mnt" },
      { label: "Executive Grooming (Cut + Wash + Hot Towel + Massage)", duration: "60 mnt" },
      { label: "Junior / Kids Haircut", duration: "30 mnt" },
    ],
  },
  {
    id: "shave",
    shortLabel: "Beard & Shave",
    name: "Hot Towel Shave & Beard",
    code: "02",
    accent: "#8C3B2B",
    accentSoft: "rgba(140, 59, 43, 0.16)",
    badge: "Hot Towel",
    image: "/images/barber-shave.jpg",
    imageAlt: "Perawatan cukur jenggot klasik dengan handuk hangat di barbershop",
    heroEyebrow: "02 — TRADITIONAL HOT TOWEL RITUAL",
    heroHeadline: "Cukur bersih. Kulit tenang tanpa iritasi.",
    heroLead:
      "Ritual handuk hangat untuk membuka pori-pori dan melunakkan rambut wajah, diikuti busa cukur lembut, sculpting garis rahang, dan aftershave balm yang menenangkan.",
    chapter2Title: "SPESIFIKASI SHAVE",
    specsLeft: [
      { label: "PERSIAPAN", value: "HOT TOWEL", sub: "Melembutkan folikel & rileks" },
      { label: "GARIS", value: "BEARD SCULPT", sub: "Simetris di pipi & bawah rahang" },
    ],
    specsRight: [
      { label: "DURASI", value: "25–35 MNT", sub: "Bisa digabung dengan haircut" },
      { label: "PROTEKSI", value: "COLD TOWEL", sub: "Menutup pori + soothing balm" },
    ],
    chapter3Eyebrow: "03 — BARBER SHOP RITUAL",
    chapter3Headline: "Momen rehat sejenak di tengah padatnya jadwal Cikarang.",
    chapter3Body:
      "Menggunakan pisau baru sekali pakai untuk setiap pelanggan dengan standar kebersihan ketat, menghasilkan garis jenggot tajam atau cukur licin yang nyaman.",
    chapter3Pills: ["Fresh Blade Setiap Klien", "Hot & Cold Towel", "Beard Line-Up", "Soothing Aftershave"],
    chapter4Eyebrow: "04 — ZONA GROOMING WAJAH",
    chapter4Headline: "Detail presisi di pipi, kumis, dan garis leher.",
    chapter4Sub: "Pilih titik zona untuk melihat proses perawatan jenggot dan cukur.",
    hotspots: [
      {
        id: "cheek",
        label: "Garis Pipi",
        title: "Symmetrical Cheek Line",
        detail: "Garis pipi dibentuk rapi mengikuti kontur tulang pipi untuk kesan rahang lebih tegas.",
        x: 38,
        y: 44,
      },
      {
        id: "mustache",
        label: "Kumis & Dagu",
        title: "Detail Trimming",
        detail: "Panjang kumis dan jenggot diseimbangkan agar tampak rapi dan tidak mengganggu saat makan.",
        x: 62,
        y: 52,
      },
      {
        id: "neckbeard",
        label: "Neckline",
        title: "Clean Collar & Cold Compress",
        detail: "Batas leher dicukur bersih lalu dikompres handuk dingin untuk mencegah kemerahan.",
        x: 48,
        y: 72,
      },
    ],
    bookingTitle: "Jadwalkan Beard & Shave.",
    bookingNote:
      "Cocok sebelum meeting penting, acara formal, atau digabung langsung dengan paket Gentlemen's Cut.",
    variants: [
      { label: "Beard Trim & Line-Up", duration: "25 mnt" },
      { label: "Hot Towel Traditional Shave", duration: "35 mnt" },
      { label: "Combo Cut + Beard Sculpting", duration: "60 mnt" },
    ],
  },
  {
    id: "perm",
    shortLabel: "Perm & Color",
    name: "Korean Perm & Hair Color",
    code: "03",
    accent: "#1E40AF",
    accentSoft: "rgba(30, 64, 175, 0.16)",
    badge: "Modern Style",
    image: "/images/barber-perm.jpg",
    imageAlt: "Styling modern Korean down perm dan pewarnaan rambut pria",
    heroEyebrow: "03 — TEXTURE & COLOR UPGRADE",
    heroHeadline: "Rambut samping rapi. Volume natural.",
    heroLead:
      "Solusi praktis bagi rambut pria yang sering mengembang di samping (Down Perm) atau ingin tekstur gelombang natural ala Korea serta pewarnaan rambut yang halus.",
    chapter2Title: "SPESIFIKASI PERM",
    specsLeft: [
      { label: "DOWN PERM", value: "ANTI-MEKAR", sub: "Merapikan sisi rambut yang kaku" },
      { label: "COLORING", value: "NATURAL / ASH", sub: "Penutup uban hingga fashion tone" },
    ],
    specsRight: [
      { label: "DURASI", value: "60–90 MNT", sub: "Termasuk potong & styling akhir" },
      { label: "KETAHANAN", value: "4–8 MINGGU", sub: "Tergantung laju tumbuh rambut" },
    ],
    chapter3Eyebrow: "03 — EFFORTLESS DAILY LOOK",
    chapter3Headline: "Bangun tidur langsung rapi tanpa styling lama.",
    chapter3Body:
      "Formula lembut khusus rambut pria yang menjaga kelembapan helai rambut, sehingga hasil down perm atau texture perm tetap terasa empuk dan natural.",
    chapter3Pills: ["Side Down Perm", "Korean Texture Perm", "Natural Black Cover", "Fashion Ash & Brown"],
    chapter4Eyebrow: "04 — FOKUS PERM & WARNA",
    chapter4Headline: "Transformasi rapi yang tetap terlihat profesional.",
    chapter4Sub: "Klik titik detail untuk melihat area fokus layanan Perm & Color.",
    hotspots: [
      {
        id: "side",
        label: "Side Down Perm",
        title: "Menjinakkan Rambut Samping",
        detail: "Rambut samping yang tumbuh lurus ke luar ditekan rapi mengikuti kontur kepala.",
        x: 34,
        y: 44,
      },
      {
        id: "wave",
        label: "Top Texture",
        title: "Natural Wave & Comma Flow",
        detail: "Memberi lekuk natural di bagian depan agar mudah dibentuk comma hair atau messy crop.",
        x: 62,
        y: 34,
      },
      {
        id: "tone",
        label: "Color Finish",
        title: "Even Tone & Conditioning",
        detail: "Aplikasi warna merata dari akar ke ujung diikuti perawatan kondisioner pasca-proses.",
        x: 52,
        y: 66,
      },
    ],
    bookingTitle: "Konsultasi Perm & Color.",
    bookingNote:
      "Diskusikan panjang rambut Anda saat ini via WhatsApp sebelum datang agar kapster dapat menyiapkan waktu pengerjaan optimal.",
    variants: [
      { label: "Side Down Perm + Haircut", duration: "60 mnt" },
      { label: "Korean Texture Perm + Haircut", duration: "90 mnt" },
      { label: "Natural Black / Fashion Hair Color", duration: "60–75 mnt" },
    ],
  },
  {
    id: "spa",
    shortLabel: "Hair Spa",
    name: "Scalp Detox & Hair Spa",
    code: "04",
    accent: "#1B5E4A",
    accentSoft: "rgba(27, 94, 74, 0.16)",
    badge: "Relaxation",
    image: "/images/barber-spa.jpg",
    imageAlt: "Perawatan scalp detox, creambath dan relaksasi kepala pria",
    heroEyebrow: "04 — SCALP CARE & RELAXATION",
    heroHeadline: "Kulit kepala segar. Bebas penat kerja.",
    heroLead:
      "Perawatan kulit kepala mendalam untuk mengangkat sisa pomade, minyak berlebih, dan ketombe ringan — dipadukan pijat kepala, leher, dan bahu yang merilekskan.",
    chapter2Title: "SPESIFIKASI SPA",
    specsLeft: [
      { label: "FOKUS", value: "SCALP DETOX", sub: "Angkat residu wax & minyak" },
      { label: "RELAKSASI", value: "HEAD MASSAGE", sub: "Pijat titik lelah kepala & bahu" },
    ],
    specsRight: [
      { label: "DURASI", value: "35–45 MNT", sub: "Nyaman sepulang kerja di Cikarang" },
      { label: "SENSASI", value: "COOL MINT", sub: "Segar & ringan sepanjang hari" },
    ],
    chapter3Eyebrow: "03 — AFTER-WORK RECOVERY",
    chapter3Headline: "Reset fokus setelah seharian di kawasan industri.",
    chapter3Body:
      "Lokasi strategis di Citywalk Lippo Cikarang memudahkan Anda mampir sepulang kerja atau saat akhir pekan untuk perawatan kepala yang menyegarkan.",
    chapter3Pills: ["Deep Cleansing", "Anti-Dandruff Care", "Shoulder Massage", "Cooling Hair Tonic"],
    chapter4Eyebrow: "04 — TAHAP HAIR SPA",
    chapter4Headline: "Perawatan kulit kepala sekaligus relaksasi otot.",
    chapter4Sub: "Klik titik perawatan untuk melihat manfaat Hair Spa.",
    hotspots: [
      {
        id: "scalp",
        label: "Kulit Kepala",
        title: "Pembersihan Residu Produk",
        detail: "Membersihkan penumpukan pomade, clay, dan debu jalanan yang menyumbat pori kulit kepala.",
        x: 42,
        y: 34,
      },
      {
        id: "temple",
        label: "Pelipis & Kepala",
        title: "Acupressure Head Massage",
        detail: "Pijatan ritmis di pelipis dan kulit kepala untuk melancarkan sirkulasi serta meredakan tegang.",
        x: 64,
        y: 48,
      },
      {
        id: "shoulder",
        label: "Leher & Bahu",
        title: "Tension Release",
        detail: "Melemaskan ketegangan bahu akibat duduk lama di kantor atau berkendara jauh.",
        x: 48,
        y: 72,
      },
    ],
    bookingTitle: "Reservasi Scalp & Hair Spa.",
    bookingNote:
      "Sangat pas digabung dengan Gentlemen's Cut untuk pengalaman grooming lengkap dalam satu kunjungan.",
    variants: [
      { label: "Men's Creambath & Massage", duration: "40 mnt" },
      { label: "Scalp Detox & Cool Tonic", duration: "35 mnt" },
      { label: "Full Refresh (Cut + Scalp Spa + Hot Towel)", duration: "75 mnt" },
    ],
  },
];

export const DPAX_MENU = [
  {
    category: "Haircut",
    name: "Signature Gentlemen's Cut",
    duration: "45 mnt",
    tag: "Most Popular",
    desc: "Konsultasi gaya rambut, precision cut (fade/taper/classic), keramas hangat, pijat ringan, dan styling.",
  },
  {
    category: "Haircut",
    name: "Executive Full Grooming",
    duration: "60 mnt",
    tag: "Complete",
    desc: "Gentlemen's Cut lengkap dengan kompres handuk hangat, pijat kepala-bahu, hair tonic, dan finishing premium.",
  },
  {
    category: "Haircut",
    name: "Junior / Kids Cut",
    duration: "30 mnt",
    desc: "Potongan rambut rapi dan nyaman untuk anak-anak oleh kapster berpengalaman.",
  },
  {
    category: "Beard & Shave",
    name: "Hot Towel Traditional Shave",
    duration: "35 mnt",
    desc: "Cukur bersih dengan ritual handuk hangat & dingin, pisau baru setiap klien, dan aftershave balm.",
  },
  {
    category: "Beard & Shave",
    name: "Beard Trim & Line-Up",
    duration: "25 mnt",
    desc: "Pembentukan garis pipi, kumis, dan rahang agar jenggot tampak rapi dan proporsional.",
  },
  {
    category: "Perm & Color",
    name: "Korean Side Down Perm",
    duration: "60 mnt",
    tag: "Trending",
    desc: "Menjinakkan rambut samping yang kaku/mengembang agar rapi natural tanpa perlu banyak gel.",
  },
  {
    category: "Perm & Color",
    name: "Natural Hair Coloring / Grey Cover",
    duration: "60 mnt",
    desc: "Pewarnaan rambut natural black atau pilihan fashion tone untuk tampilan lebih segar.",
  },
  {
    category: "Hair Spa",
    name: "Scalp Detox & Men's Creambath",
    duration: "40 mnt",
    desc: "Pembersihan residu pomade & minyak berlebih lengkap dengan pijat relaksasi kepala dan bahu.",
  },
];

export const DPAX_STEPS = [
  {
    num: "01",
    title: "Konsultasi Gaya & Bentuk Wajah",
    desc: "Diskusikan referensi potongan atau kebutuhan harian Anda — kapster membantu menyesuaikan panjang dan tinggi fade.",
  },
  {
    num: "02",
    title: "Eksekusi Presisi & Higienis",
    desc: "Pengerjaan detail menggunakan peralatan bersih terawat, pisau cukur baru per klien, dan produk grooming pilihan.",
  },
  {
    num: "03",
    title: "Keramas, Hot Towel & Styling",
    desc: "Diakhiri keramas menyegarkan, pijat relaksasi, dan penataan rambut siap beraktivitas di Lippo Cikarang.",
  },
];

export const DPAX_FAQS = [
  {
    q: "Di mana lokasi persis D'Pax Barbershop Lippo Cikarang?",
    a: "Berada di dalam Citywalk Lippo Cikarang, Lantai 1 (dekat area Loading Farmer), Jl. MH. Thamrin No. Kav. 108, Sukaresmi, Cikarang Selatan. Parkir luas dan mudah dijangkau.",
  },
  {
    q: "Apakah bisa walk-in langsung atau harus booking dulu?",
    a: "Walk-in sangat dipersilakan, namun di jam pulang kerja dan akhir pekan disarankan konfirmasi antrean dulu melalui WhatsApp 0813-2155-2407.",
  },
  {
    q: "Apakah melayani potongan anak-anak dan perawatan jenggot?",
    a: "Ya, kami melayani Gentlemen's Cut, Kids Cut, Beard Trim, Hot Towel Shave, hingga perawatan kulit kepala (Hair Spa) dalam satu tempat.",
  },
  {
    q: "Bagaimana cara cek daftar harga terbaru?",
    a: "Silakan klik tombol Booking WhatsApp di halaman ini untuk menanyakan daftar harga terbaru dan ketersediaan kapster langsung ke outlet Citywalk Lippo Cikarang.",
  },
];
