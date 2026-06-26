import { AdvantageItem, ServiceItem, InventoryItem, PricePackage, ProjectItem, FaqItem } from './types';

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'adv-1',
    title: 'Stok Melimpah',
    description: 'Tersedia puluhan ribu unit scaffolding galvanis siap pakai yang dipelihara berkala untuk menjamin kontinuitas proyek Anda.',
    iconName: 'Layers'
  },
  {
    id: 'adv-2',
    title: 'Siap Kirim Hari Ini',
    description: 'Sistem logistik handal dan responsif untuk pengiriman darurat di hari yang sama agar jadwal proyek Anda tetap tepat waktu.',
    iconName: 'Zap'
  },
  {
    id: 'adv-3',
    title: 'Pengantaran ke Lokasi',
    description: 'Armada truk pengiriman pribadi siap mengantarkan pesanan scaffolding langsung ke titik lokasi proyek Anda secara presisi.',
    iconName: 'Truck'
  },
  {
    id: 'adv-4',
    title: 'Material Kokoh & Aman',
    description: 'Terbuat dari baja pipa hitam SNI berlapis galvanis yang tebal, menjamin kekuatan maksimal sesuai standar keselamatan kerja K3.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'adv-5',
    title: 'Harga Kompetitif',
    description: 'Skema tarif sewa yang sangat transparan dan bersaing, tanpa biaya tersembunyi, dengan diskon khusus untuk durasi panjang.',
    iconName: 'BadgePercent'
  },
  {
    id: 'adv-6',
    title: 'Bersih & Siap Pakai',
    description: 'Setiap unit scaffolding telah dibersihkan secara detail dari sisa beton atau cat, lurus, presisi, dan siap dirakit seketika.',
    iconName: 'Sparkles'
  },
  {
    id: 'adv-7',
    title: 'Proyek Besar & Kecil',
    description: 'Kami melayani rental untuk perbaikan rumah tangga mandiri terkecil hingga kebutuhan pembangunan infrastruktur nasional.',
    iconName: 'Building'
  },
  {
    id: 'adv-8',
    title: 'Pelayanan Responsif',
    description: 'Layanan admin responsif untuk menghitung kebutuhan set, penawaran harga instan, dan solusi teknis di lapangan.',
    iconName: 'PhoneCall'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Sewa Scaffolding Harian',
    description: 'Sangat fleksibel untuk pengerjaan renovasi singkat, pengecatan dinding, instalasi lampu plafon, atau event organizer.',
    iconName: 'CalendarDays',
    features: ['Minimal sewa sangat fleksibel', 'Cocok untuk pengerjaan kilat', 'Dukungan pengiriman cepat']
  },
  {
    id: 'srv-2',
    title: 'Sewa Scaffolding Mingguan',
    description: 'Solusi optimal dan bernilai ekonomis bagi pemilik ruko, cafe, rumah tinggal, atau kontraktor renovasi skala kecil-menengah.',
    iconName: 'CalendarRange',
    features: ['Tarif lebih hemat dibanding harian', 'Bebas perpanjang sewa kapan saja', 'Proses administrasi cepat']
  },
  {
    id: 'srv-3',
    title: 'Sewa Scaffolding Bulanan',
    description: 'Pilihan utama para kontraktor utama (main contractors). Menawarkan efisiensi biaya tertinggi untuk proyek jangka menengah hingga panjang.',
    iconName: 'CalendarDays',
    features: ['Tarif termurah per hari', 'Prioritas alokasi stok ribuan unit', 'Kontrak sewa resmi & tertulis']
  },
  {
    id: 'srv-4',
    title: 'Paket Sewa Per-Proyek',
    description: 'Skema kerja sama khusus dengan harga kontrak terkunci hingga penyelesaian proyek, mengamankan estimasi biaya dari fluktuasi.',
    iconName: 'ClipboardList',
    features: ['Biaya sewa terkunci rapat', 'Penyesuaian stok dinamis di lapangan', 'Manajemen logistik terjadwal']
  },
  {
    id: 'srv-5',
    title: 'Pengantaran Tepat Waktu',
    description: 'Layanan distribusi material scaffolding langsung menggunakan armada logistik kami yang terbiasa menempuh rute medan proyek.',
    iconName: 'Truck',
    features: ['Armada milik perusahaan sendiri', 'Muat-bongkar material aman & tertib', 'Pengiriman mencakup Surabaya Raya']
  },
  {
    id: 'srv-6',
    title: 'Penjemputan Selesai Sewa',
    description: 'Setelah masa kontrak berakhir atau proyek selesai, tim logistik kami segera menjemput scaffolding di lokasi proyek Anda.',
    iconName: 'RotateCcw',
    features: ['Penjadwalan pick-up fleksibel', 'Tim bongkar-muat mandiri', 'Pengecekan unit transparan di lokasi']
  }
];

export const INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Main Frame (T190 & T170)',
    status: 'Ready',
    iconName: 'Columns',
    description: 'Rangka vertikal utama scaffolding setinggi 1.9 meter atau 1.7 meter. Berfungsi sebagai penopang beban utama struktur.',
    specs: ['Baja Galvanis SNI', 'Diameter pipa utama 1.25 inch', 'Ketinggian: 1.90m atau 1.70m', 'Lebar standar: 1.22m']
  },
  {
    id: 'inv-2',
    name: 'Cross Brace (P220 & P193)',
    status: 'Ready',
    iconName: 'X',
    description: 'Palang penyilang diagonal pengikat antar main frame. Sangat vital untuk menjaga kekakuan dan mencegah goyangan struktur.',
    specs: ['Baja galvanis antikarat', 'Panjang bentangan: 2.20m atau 1.93m', 'Sistem pengunci pin tekan presisi']
  },
  {
    id: 'inv-3',
    name: 'Jack Base (T60 & T40)',
    status: 'Ready',
    iconName: 'ArrowUpCircle',
    description: 'Alas kaki berulir (adjustable base) untuk meratakan kedudukan scaffolding pada medan tanah/lantai yang tidak rata.',
    specs: ['Baja solid ulir kasar', 'Panjang total: 60cm atau 40cm', 'Dapat diatur tinggi rendahnya secara presisi']
  },
  {
    id: 'inv-4',
    name: 'U-Head Jack (T60 & T40)',
    status: 'Ready',
    iconName: 'ArrowDownCircle',
    description: 'Penyangga berbentuk "U" di ujung atas scaffolding untuk meletakkan dan mengunci balok kayu (balok bekisting) atau besi hollow.',
    specs: ['Baja solid berkualitas tinggi', 'Panjang total: 60cm atau 40cm', 'Penahan balok bekisting penuangan dak beton']
  },
  {
    id: 'inv-5',
    name: 'Catwalk (Papan Platform Besi)',
    status: 'Ready',
    iconName: 'CreditCard',
    description: 'Papan pijakan horizontal tempat pekerja berdiri dan memobilisasi alat. Berdesain khusus antislip dengan lubang pembuangan air.',
    specs: ['Plat besi galvanis tebal', 'Dilengkapi pengait pengunci aman', 'Permukaan bertekstur antislip', 'Panjang bentangan: 1.83m']
  },
  {
    id: 'inv-6',
    name: 'Tangga Scaffolding (Ladder)',
    status: 'Ready',
    iconName: 'GitCommit',
    description: 'Tangga dalam yang dirancang pas masuk ke dalam kompartemen scaffolding, memudahkan akses pekerja naik-turun antar tingkat.',
    specs: ['Baja pipa kokoh terintegrasi', 'Anak tangga dengan profil grip mantap', 'Memenuhi standar K3 keselamatan vertikal']
  },
  {
    id: 'inv-7',
    name: 'Roda Scaffolding (Caster Wheel)',
    status: 'Sesuai Ketersediaan',
    iconName: 'Disc',
    description: 'Roda heavy-duty poliuretan/karet tebal dilengkapi rem ganda. Digunakan untuk scaffolding geser (mobile tower) pada lantai datar.',
    specs: ['Kapasitas beban hingga 500kg per roda', 'Sistem rem putar ganda aman', 'Diameter roda: 6 inch atau 8 inch']
  }
];

export const PRICING_PACKAGES: PricePackage[] = [
  {
    id: 'prc-1',
    name: 'Sewa Harian',
    price: 'Rp 15.000',
    period: 'set / hari',
    badge: 'Fleksibel & Cepat',
    features: [
      'Minimal sewa sangat fleksibel',
      'Cocok untuk kebutuhan perbaikan kilat',
      'Material baja SNI berkualitas',
      'Pengantaran kilat ke lokasi proyek',
      'Konsultasi estimasi kebutuhan set gratis'
    ],
    isPopular: false,
    color: 'from-zinc-800 to-zinc-900 border-zinc-700/50'
  },
  {
    id: 'prc-2',
    name: 'Sewa Bulanan',
    price: 'Rp 120.000',
    period: 'set / bulan',
    badge: 'Terpopuler & Best Value',
    features: [
      'Harga termurah & paling hemat',
      'Sangat direkomendasikan untuk kontraktor',
      'Prioritas alokasi stok melimpah',
      'Kontrak sewa resmi bermaterai',
      'Free backup komponen di lapangan jika rusak'
    ],
    isPopular: true,
    color: 'from-brand-dark to-brand-gray border-brand-orange/60 shadow-lg shadow-brand-orange/5'
  },
  {
    id: 'prc-3',
    name: 'Sewa Mingguan',
    price: 'Rp 45.000',
    period: 'set / minggu',
    badge: 'Lebih Hemat',
    features: [
      'Tarif jauh lebih murah dibanding harian',
      'Ideal untuk renovasi rumah tinggal & ruko',
      'Proses perpanjangan sewa via WA instan',
      'Material bersih siap rakit tanpa karat tebal',
      'Layanan penjemputan terjadwal otomatis'
    ],
    isPopular: false,
    color: 'from-zinc-800 to-zinc-900 border-zinc-700/50'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Konstruksi Gedung Bertingkat',
    category: 'Gedung Bertingkat',
    location: 'Surabaya Pusat',
    imageUrl: '/images/scaffolding_project_building.jpg'
  },
  {
    id: 'proj-2',
    title: 'Renovasi Rumah Tinggal Modern 2 Lantai',
    category: 'Proyek Rumah',
    location: 'Surabaya Timur',
    imageUrl: '/images/scaffolding_renovation.jpg'
  },
  {
    id: 'proj-3',
    title: 'Pengecatan Eksterior Gedung Komersial',
    category: 'Pengecatan',
    location: 'Surabaya Barat',
    imageUrl: '/images/scaffolding_painting.jpg'
  },
  {
    id: 'proj-4',
    title: 'Pembangunan Gudang Logistik Skala Besar',
    category: 'Gudang',
    location: 'Sidoarjo',
    imageUrl: '/images/scaffolding_warehouse.jpg'
  },
  {
    id: 'proj-5',
    title: 'Instalasi Struktur Pipa Pabrik Manufaktur',
    category: 'Pabrik',
    location: 'Gresik',
    imageUrl: '/images/scaffolding_hero.jpg'
  },
  {
    id: 'proj-6',
    title: 'Renovasi Area Depan & Ruko Bisnis',
    category: 'Ruko',
    location: 'Mojokerto',
    imageUrl: '/images/scaffolding_delivery.jpg'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Berapa jumlah minimal set scaffolding yang bisa disewa?',
    answer: 'Kami tidak membatasi jumlah minimal penyewaan secara ketat. Namun untuk efisiensi biaya pengiriman, kami menyarankan penyewaan minimal 10 set atau disesuaikan dengan nilai proyek Anda. Hubungi admin kami untuk kalkulasi penawaran terbaik.'
  },
  {
    id: 'faq-2',
    question: 'Apakah scaffolding bisa dikirim di hari yang sama saat pemesanan?',
    answer: 'Ya! Untuk area Surabaya, Sidoarjo, dan Gresik, kami memiliki layanan pengiriman cepat di hari yang sama (same-day delivery) apabila pemesanan dikonfirmasi sebelum jam 12:00 WIB dan stok armada logistik kami sedang tersedia.'
  },
  {
    id: 'faq-3',
    question: 'Apakah melayani pengiriman ke luar kota Surabaya?',
    answer: 'Ya, kami melayani pengiriman langsung ke seluruh wilayah Surabaya, Sidoarjo, Gresik, Mojokerto, Lamongan, Pasuruan, hingga daerah sekitarnya di Jawa Timur. Material diantar menggunakan armada truk kami sendiri agar aman dan tepat waktu.'
  },
  {
    id: 'faq-4',
    question: 'Apakah stok unit scaffolding selalu tersedia banyak?',
    answer: 'Kami memiliki gudang stok yang sangat besar dengan kapasitas puluhan ribu unit scaffolding galvanis. Namun karena tingginya permintaan proyek harian, kami sangat menyarankan Anda melakukan pemesanan jauh-jauh hari untuk mengamankan jumlah unit.'
  },
  {
    id: 'faq-5',
    question: 'Bagaimana sistem pembayaran sewa scaffolding di Bromo 11?',
    answer: 'Sistem pembayaran dilakukan secara transparan. Untuk pelanggan baru, kami memberlakukan sistem pembayaran lunas di depan sebelum unit dikirimkan, atau Cash on Delivery (COD) di lokasi proyek sesuai kesepakatan dengan admin. Untuk kontraktor tetap dengan durasi panjang, kami menyediakan opsi termin khusus.'
  },
  {
    id: 'faq-6',
    question: 'Berapakah biaya pengiriman scaffolding ke lokasi proyek?',
    answer: 'Biaya pengiriman dihitung secara adil berdasarkan jarak dari gudang kami di Surabaya ke lokasi proyek Anda serta volume unit scaffolding yang disewa. Kami menjamin tarif pengiriman kami sangat kompetitif karena menggunakan armada pribadi.'
  }
];

export const AREAS = [
  { name: 'Surabaya', desc: 'Melayani seluruh Surabaya Utara, Selatan, Timur, Barat, dan Pusat.' },
  { name: 'Sidoarjo', desc: 'Melayani area perkotaan, Waru, Gedangan, Krian, hingga Jabon.' },
  { name: 'Gresik', desc: 'Melayani Driyorejo, Kebomas, area industri Manyar, hingga Menganti.' },
  { name: 'Mojokerto', desc: 'Melayani wilayah Kabupaten dan Kota Mojokerto untuk proyek gudang & ruko.' },
  { name: 'Lamongan', desc: 'Melayani pengiriman ke area Lamongan kota dan jalur pantura.' },
  { name: 'Pasuruan', desc: 'Melayani area industri PIER, Gempol, Pandaan, hingga Pasuruan kota.' }
];

export const STEPS = [
  {
    number: '01',
    title: 'Hubungi Admin via WhatsApp',
    desc: 'Konsultasikan jenis proyek dan kebutuhan scaffolding Anda secara instan dengan admin responsif kami.'
  },
  {
    number: '02',
    title: 'Tentukan Lokasi & Jadwal',
    desc: 'Berikan alamat lengkap lokasi proyek serta tanggal mulai sewa yang Anda rencanakan.'
  },
  {
    number: '03',
    title: 'Pilih Jumlah & Jenis Unit',
    desc: 'Tentukan jumlah Main Frame, Cross Brace, Catwalk, U-head, Jack Base, atau aksesoris lainnya yang dibutuhkan.'
  },
  {
    number: '04',
    title: 'Konfirmasi Harga & Penawaran',
    desc: 'Kami akan mengirimkan surat penawaran harga sewa beserta estimasi biaya logistik pulang-pergi yang hemat.'
  },
  {
    number: '05',
    title: 'Pengiriman & Bongkar Material',
    desc: 'Armada logistik kami meluncur mengantarkan scaffolding berkualitas tepat waktu ke lokasi proyek Anda.'
  },
  {
    number: '06',
    title: 'Pengambilan Setelah Selesai',
    desc: 'Setelah durasi sewa berakhir, hubungi admin untuk koordinasi penjemputan material scaffolding oleh tim kami.'
  }
];
