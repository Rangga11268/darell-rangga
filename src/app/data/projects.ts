export interface Project {
  id: string;
  title: string;
  shortDescription: { en: string; id: string };
  plainSummary?: { en: string; id: string };
  fullDescription: { en: string; id: string };
  tags: string[];
  imageUrl: string;
  gallery?: string[];
  githubUrl: string;
  liveUrl: string;
  colSpan: string;
  year: string;
  role: string;
  features: { en: string[]; id: string[] };
  techStack: { name: string; icon?: string }[];
  story?: { en: string; id: string };
  challenges?: { en: string[]; id: string[] };
  solutions?: { en: string[]; id: string[] };
  team?: { name: string; role: string }[];
  isLive?: boolean;
  hasMobileApp?: boolean;
  mobileStack?: string;
}

export const projects: Project[] = [
  // THE BIG THREE (Main Stories)
  {
    id: "tujago",
    title: "Tunggal Jaya (TUJAGO)",
    shortDescription: {
      en: "Digital Transformation Platform for bus operations.",
      id: "Platform Transformasi Digital untuk operasional bus.",
    },
    plainSummary: {
      en: "Online bus ticket booking website so passengers can pick seats easily and operators prevent double-booked seats.",
      id: "Website pemesanan tiket bus online agar penumpang mudah pilih kursi dan pengelola terhindar dari kursi ganda.",
    },
    fullDescription: {
      en: "An end-to-end bus ticket booking platform that digitally transforms conventional bus operations. It combines ease of ticket booking for passengers with efficient fleet management, utilizing a Modern Monolith architecture.",
      id: "Platform pemesanan tiket bus end-to-end yang mentransformasi operasional bus konvensional menjadi digital modern. Menggabungkan kemudahan booking tiket dengan manajemen armada yang efisien.",
    },
    tags: ["Laravel 12", "Vue 3", "Inertia"],
    imageUrl: "/img/tujago.webp",
    githubUrl: "https://github.com/Rangga11268/TunggalJayaTransport",
    liveUrl: "https://tunggal-jaya-trans.vercel.app",
    colSpan: "md:col-span-2 md:row-span-2", // HERO ITEM (2x2)
    year: "2025",
    role: "Full Stack Developer",
    features: {
      en: [
        "Cinematic Booking Experience",
        "Real-time Seat Selection",
        "Automated PDF Ticketing",
        "Integrated Admin Dashboard",
      ],
      id: [
        "Pengalaman Booking Sinematik",
        "Pemilihan Kursi Real-time",
        "Tiket PDF Otomatis",
        "Dashboard Admin Terintegrasi",
      ],
    },
    techStack: [
      { name: "Laravel 12" },
      { name: "Vue.js 3" },
      { name: "Inertia.js" },
      { name: "Tailwind v4" },
      { name: "MySQL" },
    ],
    story: {
      en: "Using the 'Modern Monolith' approach with Inertia.js allowed me to deliver a SPA experience without separate API complexity. This ensured rapid development and high-speed reliability for the ticketing system.",
      id: "Menggunakan pendekatan 'Modern Monolith' dengan Inertia.js memungkinkan saya menghadirkan pengalaman SPA tanpa kerumitan API terpisah. Ini menjamin pengembangan cepat dan performa tangguh untuk sistem tiket.",
    },
    challenges: {
      en: [
        "Handling concurrent seat bookings during peak times to prevent double-booking.",
        "Generating complex PDF tickets with QR codes on the fly without blocking the main thread.",
        "Migrating legacy data from manual Excel sheets to a relational MySQL database.",
      ],
      id: [
        "Menangani pemesanan kursi bersamaan saat jam sibuk untuk mencegah double-booking.",
        "Menghasilkan tiket PDF kompleks dengan kode QR secara on-the-fly tanpa memblokir thread utama.",
        "Migrasi data lama dari lembar Excel manual ke database relasional MySQL.",
      ],
    },
    solutions: {
      en: [
        "Implemented database locking and transaction safeguards in Laravel to ensure atomic booking operations.",
        "Offloaded PDF generation to a queued background job using Redis/Horizon.",
        "Built a custom data seeder script with validation logic to sanitize and import legacy data accurately.",
      ],
      id: [
        "Menerapkan safeguarding transaksi dan database locking di Laravel untuk memastikan operasi booking atomik.",
        "Memindahkan pembuatan PDF ke background job antrian menggunakan Redis/Horizon.",
        "Membuat skrip data seeder kustom dengan logika validasi untuk membersihkan dan mengimpor data lama secara akurat.",
      ],
    },
    isLive: true,
    hasMobileApp: true,
    mobileStack: "React Native (Expo) & Flutter",
  },
  {
    id: "makarya",
    title: "Makarya Ecosystem",
    shortDescription: {
      en: "Student-to-SME Micro-Freelancing Ecosystem with Escrow Payment Protection.",
      id: "Ekosistem Kolaborasi Micro-Freelancing Mahasiswa × UMKM dengan Escrow Protection.",
    },
    plainSummary: {
      en: "Safe freelance marketplace connecting university students with small businesses, holding payment safely until work is delivered.",
      id: "Marketplace kerja lepas yang menghubungkan mahasiswa dan UMKM, lengkap dengan sistem rekening bersama (rekber) agar pembayaran aman.",
    },
    fullDescription: {
      en: "A comprehensive digital ecosystem bridging active university students with local micro-enterprises (UMKM) for structured digital micro-projects. Built with Python FastAPI backend, React.js web portal, and React Native (Expo) mobile application, secured with automated Midtrans escrow payment holding until work approval.",
      id: "Platform ekosistem digital terpadu yang menghubungkan mahasiswa aktif dengan UMKM lokal untuk kolaborasi proyek digital skala mikro secara terstruktur dan aman. Dibangun dengan backend Python FastAPI, web portal React.js, serta aplikasi mobile React Native (Expo), dilengkapi sistem proteksi pembayaran rekber (Escrow) Midtrans otomatis.",
    },
    tags: ["FastAPI", "React 18", "React Native", "Midtrans Escrow", "MySQL"],
    imageUrl: "/img/makarya-hero.webp",
    githubUrl: "https://github.com/Rangga11268",
    liveUrl: "#",
    colSpan: "md:col-span-2",
    year: "2026",
    role: "Lead Architect & Fullstack",
    isLive: false,
    hasMobileApp: true,
    mobileStack: "React Native (Expo + TypeScript)",
    features: {
      en: [
        "Escrow Payment Protection via Midtrans (Anti-Fraud)",
        "Dual Platform: Web Portal + React Native Mobile App",
        "FastAPI High-Performance Async Architecture",
        "Firebase Push Notification & SLA Revision Control",
      ],
      id: [
        "Sistem Rekber / Escrow Otomatis via Midtrans (Anti-Penipuan)",
        "Dual Platform: Web Portal + Aplikasi Mobile React Native",
        "Arsitektur Backend Async Performa Tinggi FastAPI",
        "Notifikasi Firebase Push & Pembatasan Revisi Terukur",
      ],
    },
    techStack: [
      { name: "Python FastAPI" },
      { name: "React Native (Expo)" },
      { name: "React.js 18" },
      { name: "MySQL" },
      { name: "Midtrans Escrow" },
      { name: "Firebase Cloud Messaging" },
    ],
    challenges: {
      en: [
        "Implementing an automated escrow state machine to protect student milestone payouts.",
        "Synchronizing real-time application states between the React web portal and React Native mobile clients.",
      ],
      id: [
        "Mengimplementasikan state machine escrow otomatis untuk mengamankan pembayaran milestone mahasiswa.",
        "Sinkronisasi status proyek real-time antara portal web React dan aplikasi mobile React Native.",
      ],
    },
    solutions: {
      en: [
        "Engineered transactional webhook handlers reconciling Midtrans payment triggers with database isolation.",
        "Built centralized REST endpoints in FastAPI with strict Pydantic schemas shared across web and mobile.",
      ],
      id: [
        "Membangun webhook handler transaksional untuk rekonsiliasi pembayaran Midtrans dengan isolasi database.",
        "Merancang REST endpoint terpusat di FastAPI dengan skema validasi ketat Pydantic untuk web dan mobile.",
      ],
    },
  },
  {
    id: "titik-aman",
    title: "TitikAman Citizen Safety Network",
    shortDescription: {
      en: "1st Place Winner at IT Bootcamp 2026. Real-time citizen safety and SOS broadcast platform powered by Laravel 12 and Laravel Reverb.",
      id: "Juara 1 IT Bootcamp 2026. Platform pelaporan darurat dan SOS real-time warga berbasis Laravel 12 dan Laravel Reverb.",
    },
    plainSummary: {
      en: "1st Place Competition Winner. Emergency SOS & flood reporting app so citizens can alert responders instantly with live map locations.",
      id: "Juara 1 Lomba IT 2026. Aplikasi laporan darurat & banjir agar warga bisa kirim sinyal SOS beserta titik lokasi langsung ke petugas.",
    },
    fullDescription: {
      en: "The Champion / 1st Place Winner at IT Bootcamp 2026. Led a cross-functional team of 11 engineers to architect and build TitikAman—a real-time civic emergency and incident reporting network. Engineered the backend using Laravel 12, MySQL, and Laravel Reverb WebSockets for instant SOS emergency broadcasting, fully validated through rigorous black-box testing.",
      id: "Proyek Juara 1 IT Bootcamp 2026. Memimpin tim lintas fungsi beranggotakan 11 orang untuk merancang arsitektur sistem TitikAman—platform pelaporan insiden darurat dan keselamatan warga. Dibangun menggunakan Laravel 12, MySQL, dan Laravel Reverb WebSockets untuk broadcast SOS darurat secara real-time, lolos uji black-box testing tanpa celah.",
    },
    tags: ["Laravel 12", "Laravel Reverb", "MySQL", "WebSockets"],
    imageUrl: "/img/saya/trophy-juara.jpg",
    githubUrl: "https://github.com/Rangga11268/titikAman",
    liveUrl: "#",
    colSpan: "md:col-span-2",
    year: "2026",
    role: "Lead Developer (Tim 11 Orang)",
    features: {
      en: [
        "Real-Time Emergency SOS Broadcast (Laravel Reverb)",
        "Geospatial Danger Hotspot Heatmap",
        "Passed Rigorous Black-Box Testing",
        "Champion / 1st Place IT Bootcamp 2026",
      ],
      id: [
        "Broadcast SOS Darurat Real-Time (Laravel Reverb)",
        "Peta Sebaran Titik Rawan Geospasial",
        "Lolos Uji Menyeluruh Black-Box Testing",
        "Juara 1 / Champion IT Bootcamp 2026",
      ],
    },
    techStack: [
      { name: "Laravel 12" },
      { name: "Laravel Reverb" },
      { name: "MySQL" },
      { name: "WebSockets" },
      { name: "Tailwind CSS" },
    ],
    challenges: {
      en: [
        "Structuring geo-tagged incident queries efficiently without spatial query bottlenecks.",
        "Preventing spam reports through client-side throttling and database integrity constraints.",
      ],
      id: [
        "Mengoptimalkan query database untuk pemetaan laporan geospasial tanpa degradasi performa.",
        "Mencegah laporan palsu melalui pembatasan kuota pengiriman dan validasi integritas data.",
      ],
    },
    solutions: {
      en: [
        "Indexed latitude/longitude coordinates and leveraged spatial bounding box lookups in MySQL.",
        "Implemented session-based rate limiting and multi-step verification before reports are published.",
      ],
      id: [
        "Mengindeks koordinat latitude/longitude dan menerapkan pencarian bounding-box pada database MySQL.",
        "Menerapkan rate limiting dan verifikasi bertingkat sebelum laporan ditampilkan ke publik.",
      ],
    },
    isLive: false,
    hasMobileApp: false,
  },
  {
    id: "streamguard-fraud-engine",
    title: "StreamGuard Fraud Engine",
    shortDescription: {
      en: "SINTA 3 Journal Submitted. Real-time fraud detection under 30-day delayed feedback & concept drift (<2ms CPU).",
      id: "Submitted Jurnal SINTA 3. Deteksi fraud real-time dengan delayed feedback 30 hari & concept drift (<2ms CPU).",
    },
    plainSummary: {
      en: "Published-track AI system that catches suspicious financial transactions in milliseconds, even as fraudsters change tactics over time.",
      id: "Sistem AI (submitted jurnal SINTA 3) yang mendeteksi transaksi keuangan mencurigakan dalam hitungan milidetik meski pola penipuan terus berubah.",
    },
    fullDescription: {
      en: "A real-time financial fraud detection engine engineered for streaming environments with 30-day delayed label feedback and concept drift. Combines a streaming sliding-window feature store, Dirichlet-smoothed PSI drift telemetry, LightGBM inference under 2ms on CPU, and 3-tier asymmetric cost-matrix routing, validated by 186 passing automated tests and submitted for SINTA 3 journal publication.",
      id: "Mesin deteksi penipuan finansial real-time yang dirancang untuk skenario streaming dengan delayed label feedback 30 hari dan concept drift. Menggabungkan streaming sliding-window feature store, telemetri drift PSI dengan Dirichlet smoothing, inferensi LightGBM di bawah 2ms pada CPU, dan routing 3-tier berbasis cost-matrix asimetris—divalidasi oleh 186 automated tests dan telah disubmit ke jurnal SINTA 3.",
    },
    tags: ["Python 3.12", "LightGBM", "Real-Time ML", "SINTA 3"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/streamguard-fraud-engine",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "ML Systems Architect",
    isLive: false,
    hasMobileApp: false,
    features: {
      en: [
        "Sub-2ms CPU Inference Latency",
        "Dirichlet-Smoothed PSI Concept Drift Telemetry",
        "Streaming Sliding-Window Feature Store",
        "3-Tier Cost-Matrix Routing (186 Passing Tests)",
      ],
      id: [
        "Latensi Inferensi CPU Sub-2ms",
        "Telemetri Concept Drift PSI (Dirichlet-Smoothed)",
        "Streaming Sliding-Window Feature Store",
        "Routing Cost-Matrix 3-Tier (186 Test Lulus)",
      ],
    },
    techStack: [
      { name: "Python 3.12" },
      { name: "LightGBM" },
      { name: "NumPy" },
      { name: "PSI Drift Telemetry" },
      { name: "Pytest" },
    ],
    story: {
      en: "Traditional fraud models degrade silently when chargeback labels arrive 30 days late. I built StreamGuard to bridge production ML and academic rigor—currently submitted to a SINTA 3 accredited journal.",
      id: "Model fraud konvensional sering menurun akurasinya diam-diam karena label chargeback baru masuk 30 hari kemudian. Saya merancang StreamGuard untuk menjembatani ketangguhan ML produksi dan riset ilmiah—saat ini dalam proses review jurnal terakreditasi SINTA 3.",
    },
    challenges: {
      en: [
        "Handling 30-day delayed ground-truth labels without leaking future information.",
        "Keeping feature extraction and LightGBM scoring under 2ms per transaction on CPU.",
      ],
      id: [
        "Menangani delayed ground-truth label 30 hari tanpa kebocoran data masa depan (data leakage).",
        "Menjaga ekstraksi fitur dan scoring LightGBM di bawah 2ms per transaksi pada CPU.",
      ],
    },
    solutions: {
      en: [
        "Implemented causal sliding-window aggregations with unsupervised Dirichlet-smoothed PSI drift monitors.",
        "Designed a 3-tier cost-sensitive decision router (Approve / Review / Block) backed by 186 unit & integration tests.",
      ],
      id: [
        "Menerapkan agregasi sliding-window kausal dengan monitor drift PSI berbasis Dirichlet smoothing.",
        "Merancang router keputusan cost-sensitive 3-tier (Approve / Review / Block) dengan 186 unit & integration test.",
      ],
    },
  },
  {
    id: "speculative-rag-engine",
    title: "SpecRAG Engine",
    shortDescription: {
      en: "Entropy-gated speculative RAG engine cutting compute cost by 72.2% with 100% NDCG@10 parity.",
      id: "Mesin Speculative RAG berbasis entropy-gating yang memangkas biaya komputasi 72.2% dengan paritas 100% NDCG@10.",
    },
    plainSummary: {
      en: "Smart AI document search engine that delivers the same accurate answers while cutting server operating costs by over 70%.",
      id: "Mesin pencari dokumen AI yang tetap akurat namun mampu menghemat biaya server perusahaan hingga lebih dari 70%.",
    },
    fullDescription: {
      en: "A low-latency, entropy-gated speculative Retrieval-Augmented Generation (RAG) engine in Python 3.12. Uses hybrid SIMD dense vector search and BM25 fused via Reciprocal Rank Fusion (RRF k=60), bypassing expensive Cross-Encoder rerankers on high-confidence queries via Shannon entropy gating—achieving a 72.2% compute cost reduction with 100% NDCG@10 parity across 319 passing tests.",
      id: "Mesin Speculative RAG berlatensi rendah di Python 3.12. Menggabungkan pencarian vektor dense SIMD dan BM25 melalui Reciprocal Rank Fusion (RRF k=60), lalu melewati reranker Cross-Encoder yang berat pada query berkeyakinan tinggi lewat Shannon entropy gating—menghemat biaya komputasi hingga 72.2% dengan paritas NDCG@10 100% serta 319 test lulus.",
    },
    tags: ["Python 3.12", "RAG", "SIMD", "AI Engineering"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/speculative-rag-engine",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "AI Systems Engineer",
    isLive: false,
    hasMobileApp: false,
    features: {
      en: [
        "72.2% Compute Cost Reduction",
        "100% NDCG@10 Retrieval Parity",
        "Hybrid SIMD Dense + BM25 (RRF k=60)",
        "Shannon Entropy Speculative Gating (319 Tests)",
      ],
      id: [
        "Penghematan Biaya Komputasi 72.2%",
        "Paritas Kualitas NDCG@10 100%",
        "Hybrid SIMD Dense + BM25 (RRF k=60)",
        "Speculative Gating Entropi Shannon (319 Test)",
      ],
    },
    techStack: [
      { name: "Python 3.12" },
      { name: "BM25 + RRF" },
      { name: "SIMD Vector Search" },
      { name: "Shannon Entropy Gate" },
      { name: "Pytest" },
    ],
    story: {
      en: "Running Cross-Encoder rerankers on every RAG query destroys P99 latency. SpecRAG uses Shannon entropy of initial retrieval scores to speculatively skip reranking whenever confidence is already high.",
      id: "Menjalankan Cross-Encoder reranker di setiap query RAG membuat latensi P99 membengkak. SpecRAG memakai entropi Shannon dari skor retrieval awal untuk melewati reranking secara aman saat tingkat keyakinan sudah tinggi.",
    },
  },
  {
    id: "fraud-gateway-laravel-rust",
    title: "Fraud Gateway (Laravel-Rust)",
    shortDescription: {
      en: "Real-time transaction fraud scoring & ingestion gateway (~3 µs in-process scoring) with Rust & PostgreSQL.",
      id: "Gateway scoring & ingesti fraud transaksi real-time (~3 µs in-process scoring) dengan Rust & PostgreSQL.",
    },
    plainSummary: {
      en: "Ultra-fast payment security gatekeeper that checks whether a transaction is safe or risky in microseconds without slowing checkout.",
      id: "Penjaga keamanan pembayaran super cepat yang mengecek risiko transaksi secara instan tanpa membuat proses checkout pelanggan melambat.",
    },
    fullDescription: {
      en: "A high-throughput transaction fraud scoring and ingestion gateway built with Laravel for Rust (laravel-rust) and PostgreSQL. Inspired by the StreamGuard architecture, it evaluates incoming transactions in ~3 microseconds using bounded per-account sliding windows (5m & 1h), dispatches non-blocking queue persistence, and enforces fail-closed constant-time API key authentication.",
      id: "Gateway scoring dan ingesti deteksi penipuan transaksi berkecepatan tinggi yang dibangun menggunakan Laravel for Rust (laravel-rust) dan PostgreSQL. Terinspirasi dari arsitektur StreamGuard, sistem ini mengevaluasi transaksi dalam ~3 mikrodetik memakai bounded sliding windows (5m & 1h), persistensi antrean non-blocking, dan autentikasi API key fail-closed.",
    },
    tags: ["Rust", "Laravel-Rust", "PostgreSQL", "FinTech"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/fraud-gateway-laravel-rust",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Systems & Backend Engineer",
    isLive: false,
    hasMobileApp: false,
    features: {
      en: [
        "~3 µs In-Process Transaction Scoring",
        "Bounded 5m & 1h Sliding Velocity Windows",
        "Non-Blocking PostgreSQL Queue Persistence",
        "Analyst Feedback Loop (P50/P99 & FPR Tracking)",
      ],
      id: [
        "Scoring Transaksi In-Process ~3 µs",
        "Sliding Velocity Window 5m & 1h Terbatas",
        "Persistensi Queue PostgreSQL Non-Blocking",
        "Feedback Loop Analis (Tracking P50/P99 & FPR)",
      ],
    },
    techStack: [
      { name: "Rust" },
      { name: "Laravel-Rust" },
      { name: "PostgreSQL" },
      { name: "Async Queue" },
    ],
    story: {
      en: "Designed as a low-latency sidecar gateway bringing StreamGuard's asymmetric cost-matrix routing into a memory-safe Rust runtime with microsecond hot-path evaluation.",
      id: "Dirancang sebagai sidecar gateway berlatensi sangat rendah yang membawa logika cost-matrix StreamGuard ke runtime Rust dengan evaluasi hot-path dalam hitungan mikrodetik.",
    },
  },
  {
    id: "wanareksa",
    title: "Wanareksa",
    shortDescription: {
      en: "NASA Space Apps 2026: Planetary multi-sensor climatology & Indonesian tropical peatland intelligence suite.",
      id: "NASA Space Apps 2026: Platform harmonisasi satelit & intelijen gambut tropis Indonesia berbasis MODIS/VIIRS.",
    },
    plainSummary: {
      en: "NASA Space Apps 2026 web app that turns live NASA satellite data into easy-to-read fire & drought risk maps for Indonesian peatlands.",
      id: "Aplikasi web untuk NASA Space Apps 2026 yang mengubah data satelit NASA menjadi peta pemantauan risiko kebakaran lahan gambut Indonesia.",
    },
    fullDescription: {
      en: "Built for the NASA Space Apps Challenge 2026, Wanareksa is a planetary multi-sensor climatology and Indonesian tropical peatland intelligence suite. It harmonizes MODIS and VIIRS Earth observation streams with live NASA FIRMS NRT and GIBS satellite feeds to monitor peatland fire risks, moisture anomalies, and multi-decade environmental trends.",
      id: "Dikembangkan untuk NASA Space Apps Challenge 2026, Wanareksa adalah platform intelijen klimatologi multi-sensor dan pemantauan gambut tropis Indonesia. Menggabungkan data satelit MODIS & VIIRS dengan feed real-time NASA FIRMS NRT serta GIBS untuk mendeteksi risiko kebakaran gambut dan anomali iklim.",
    },
    tags: ["TypeScript", "React", "Vite", "NASA FIRMS"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/Wanareksa",
    liveUrl: "https://wanareksa.vercel.app",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Lead Frontend & Geospatial Engineer",
    isLive: true,
    hasMobileApp: false,
    features: {
      en: [
        "MODIS & VIIRS Multi-Sensor Harmonization",
        "Live NASA FIRMS NRT & GIBS Satellite Feeds",
        "Indonesian Tropical Peatland Risk Intelligence",
        "High-FPS Geospatial Telemetry Dashboard",
      ],
      id: [
        "Harmonisasi Multi-Sensor MODIS & VIIRS",
        "Feed Satelit Live NASA FIRMS NRT & GIBS",
        "Intelijen Risiko Lahan Gambut Tropis",
        "Dashboard Telemetri Geospasial Berperforma Tinggi",
      ],
    },
    techStack: [
      { name: "TypeScript 5.7" },
      { name: "React 18" },
      { name: "Vite 6" },
      { name: "NASA FIRMS & GIBS" },
    ],
    story: {
      en: "Created to make multi-decade orbital climatology data actionable for Indonesian tropical peatland monitoring without heavy GIS desktop tools.",
      id: "Dibangun agar data klimatologi satelit multi-dekade dapat dipantau langsung di browser untuk mitigasi lahan gambut tropis Indonesia tanpa software GIS yang berat.",
    },
  },
  {
    id: "smart-waste-management-system",
    title: "Smart Waste Management (SWMS)",
    shortDescription: {
      en: "Multi-platform urban waste reporting powered by FastAPI, PyTorch MobileNetV2 (92.8% Acc), Next.js 14 & Flutter.",
      id: "Sistem pelaporan sampah kota multi-platform dengan FastAPI, PyTorch MobileNetV2 (92.8% Acc), Next.js 14 & Flutter.",
    },
    plainSummary: {
      en: "City waste-reporting mobile app & dashboard where AI automatically identifies trash types from photos (92.8% accuracy) for faster pickup.",
      id: "Aplikasi HP dan dashboard pelaporan sampah kota yang otomatis mengenali jenis sampah dari foto (akurasi 92,8%) agar cepat ditangani petugas.",
    },
    fullDescription: {
      en: "An end-to-end Smart Waste Management System (SWMS) combining a FastAPI backend, PyTorch MobileNetV2 computer-vision waste classifier (92.8% accuracy), Next.js 14 command dashboard, and Flutter mobile field app for real-time urban waste reporting, classification, and collection routing.",
      id: "Sistem Smart Waste Management (SWMS) end-to-end yang memadukan backend FastAPI, klasifikasi sampah computer vision PyTorch MobileNetV2 (akurasi 92.8%), dashboard Next.js 14, serta aplikasi lapangan Flutter untuk pelaporan dan pengelolaan sampah perkotaan secara real-time.",
    },
    tags: ["FastAPI", "PyTorch", "Next.js 14", "Flutter"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/smart-waste-management-system",
    liveUrl: "https://web-ruby-omega-37.vercel.app/",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Full Stack & ML Engineer",
    isLive: true,
    hasMobileApp: true,
    mobileStack: "Flutter (Dart)",
    features: {
      en: [
        "PyTorch MobileNetV2 Waste Classifier (92.8% Acc)",
        "FastAPI Async Inference & REST API",
        "Next.js 14 Municipal Operations Dashboard",
        "Flutter Cross-Platform Field Reporter App",
      ],
      id: [
        "Klasifikasi Sampah PyTorch MobileNetV2 (Akurasi 92.8%)",
        "Backend & Inferensi Async FastAPI",
        "Dashboard Operasional Next.js 14",
        "Aplikasi Mobile Lapangan Berbasis Flutter",
      ],
    },
    techStack: [
      { name: "FastAPI" },
      { name: "PyTorch (MobileNetV2)" },
      { name: "Next.js 14" },
      { name: "Flutter" },
    ],
    story: {
      en: "Built as a unified eco-tech platform connecting citizen mobile reporting directly to municipal dispatchers with automated Computer Vision triage.",
      id: "Dibangun sebagai platform eco-tech terpadu yang menghubungkan laporan warga dari aplikasi Flutter ke dashboard petugas dengan triase otomatis berbasis Computer Vision.",
    },
  },
  {
    id: "gegenpress-ppcf-engine",
    title: "GegenPress-PPCF Engine",
    shortDescription: {
      en: "Vectorized Spatio-Temporal Pitch Control (PPCF) & football kinematics engine (>40 FPS CPU, 409x speedup).",
      id: "Mesin analitik sepak bola Potential Pitch Control Field (PPCF) tervectorisasi (>40 FPS CPU, 409x speedup).",
    },
    plainSummary: {
      en: "Football tactical analytics tool that calculates which team controls each zone of the pitch in real time to spot pressing & counter-attack gaps.",
      id: "Alat analisis taktik sepak bola yang menghitung area penguasaan lapangan tiap tim secara real-time untuk membaca peluang pressing dan serangan balik.",
    },
    fullDescription: {
      en: "A high-performance Spatio-Temporal Potential Pitch Control Field (PPCF) and Gegenpressing analytics engine in Python 3.12. Implements vectorized Spearman (2018) kinematics via 4D NumPy broadcasting—achieving >40 FPS on CPU (409x speedup) alongside Spatial Dominance Contraction (DCR) and Counter-Attack Risk Surface (CARS) metrics.",
      id: "Mesin analitik sepak bola Potential Pitch Control Field (PPCF) dan Gegenpressing berkinerja tinggi di Python 3.12. Mengimplementasikan kinematika Spearman (2018) tervectorisasi via 4D NumPy broadcasting hingga mencapai >40 FPS di CPU (409x lebih cepat) lengkap dengan metrik DCR dan Counter-Attack Risk Surface (CARS).",
    },
    tags: ["Python 3.12", "4D NumPy", "Sports Analytics", "Kinematics"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/gegenpress-ppcf-engine",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Quantitative & ML Engineer",
    isLive: false,
    hasMobileApp: false,
    features: {
      en: [
        "4D NumPy Broadcasting (409x Speedup, >40 FPS CPU)",
        "Spearman (2018) Kinematic Pitch Control",
        "Dominance Contraction Ratio (DCR) Modeling",
        "Counter-Attack Risk Surface (CARS) Telemetry",
      ],
      id: [
        "4D NumPy Broadcasting (409x Speedup, >40 FPS CPU)",
        "Model Pitch Control Kinematika Spearman (2018)",
        "Pemodelan Dominance Contraction Ratio (DCR)",
        "Telemetri Counter-Attack Risk Surface (CARS)",
      ],
    },
    techStack: [
      { name: "Python 3.12" },
      { name: "NumPy (4D Vectorized)" },
      { name: "Scientific Computing" },
    ],
    story: {
      en: "Naive Python loops for pitch control take seconds per frame. By reformulating player arrival physics into 4D NumPy tensor broadcasting, GegenPress-PPCF renders full tactical surfaces in real time on CPU.",
      id: "Loop Python biasa untuk menghitung pitch control memakan waktu beberapa detik per frame. Dengan merumuskan ulang fisika pergerakan pemain ke dalam 4D NumPy broadcasting, GegenPress-PPCF berjalan real-time di CPU.",
    },
  },
  {
    id: "causal-uplift-retention-engine",
    title: "Causal Uplift & Retention Engine",
    shortDescription: {
      en: "Causal Inference (X-Learner, Doubly Robust CATE) + Constrained Knapsack promo budget optimizer.",
      id: "Mesin Causal Inference (X-Learner, Doubly Robust CATE) + optimasi anggaran promo Knapsack.",
    },
    plainSummary: {
      en: "Marketing budget optimizer that predicts which customers truly stay because of a promo, avoiding wasted discounts on users who would stay anyway.",
      id: "Alat optimasi anggaran promo yang memprediksi pelanggan mana yang benar-benar bertahan karena diskon, sehingga budget marketing tidak terbuang percuma.",
    },
    fullDescription: {
      en: "A production-grade Causal Inference and Uplift Modeling engine built with Python, FastAPI, and LightGBM. Estimates Individual Treatment Effects (CATE) using X-Learner and Doubly Robust Learners evaluated via Qini/AUUC curves, then solves constrained Knapsack budget allocation for optimal customer retention campaigns.",
      id: "Mesin Causal Inference dan Uplift Modeling siap produksi menggunakan Python, FastAPI, dan LightGBM. Mengestimasi Individual Treatment Effects (CATE) dengan X-Learner dan Doubly Robust Learner (evaluasi Qini/AUUC), lalu mengoptimalkan alokasi budget retensi lewat Constrained Knapsack solver.",
    },
    tags: ["Python", "Causal ML", "FastAPI", "LightGBM"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/causal-uplift-retention-engine",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "ML & Operations Research Engineer",
    isLive: false,
    hasMobileApp: false,
    features: {
      en: [
        "X-Learner & Doubly Robust CATE Estimators",
        "Qini & AUUC Uplift Evaluation Suite",
        "Constrained Knapsack Budget Optimizer",
        "FastAPI Decision Serving Endpoint",
      ],
      id: [
        "Estimator CATE X-Learner & Doubly Robust",
        "Evaluasi Uplift Qini & AUUC",
        "Optimasi Anggaran Constrained Knapsack",
        "Endpoint Serving Keputusan FastAPI",
      ],
    },
    techStack: [
      { name: "Python" },
      { name: "LightGBM" },
      { name: "FastAPI" },
      { name: "Causal Inference" },
    ],
    story: {
      en: "Churn prediction tells you who might leave, not who will actually stay because of a discount. Uplift modeling targets persuadable users and maximizes ROI under strict promo budgets.",
      id: "Prediksi churn hanya memberi tahu siapa yang akan pergi, bukan siapa yang bertahan karena promo. Uplift modeling menargetkan user yang tepat untuk memaksimalkan ROI di bawah batas anggaran.",
    },
  },
  {
    id: "exotransit-conformal-engine",
    title: "ExoTransit-Conformal Engine",
    shortDescription: {
      en: "Vectorized BLS photometry & Split Conformal Prediction (95% finite-sample guarantee) on NASA Kepler & TESS.",
      id: "Fotometri BLS tervectorisasi & Split Conformal Prediction (garansi 95%) pada data NASA Kepler & TESS.",
    },
    plainSummary: {
      en: "Scientific AI tool analyzing NASA space telescope light data to detect distant exoplanets with a 95% mathematical confidence guarantee.",
      id: "Alat AI ilmiah yang menganalisis data teleskop luar angkasa NASA untuk mendeteksi planet di luar tata surya dengan tingkat kepastian 95%.",
    },
    fullDescription: {
      en: "An astrophysics scientific ML engine combining vectorized Box Least Squares (BLS) photometry with distribution-free Split Conformal Prediction for exoplanet transit discovery on NASA Kepler & TESS light curves—providing mathematically guaranteed finite-sample error bounds (1 - α = 95%) served via FastAPI.",
      id: "Mesin Scientific ML astrofisika yang memadukan fotometri Box Least Squares (BLS) tervectorisasi dengan Split Conformal Prediction untuk deteksi transit eksoplanet pada kurva cahaya NASA Kepler & TESS—memberikan jaminan batas error finite-sample (95%) melalui API FastAPI.",
    },
    tags: ["Python 3.12", "Conformal ML", "FastAPI", "Astrophysics"],
    imageUrl: "",
    githubUrl: "https://github.com/Rangga11268/exotransit-conformal-engine",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Scientific ML Engineer",
    isLive: false,
    hasMobileApp: false,
    features: {
      en: [
        "Vectorized Box Least Squares (BLS) Photometry",
        "Split Conformal Prediction (95% Coverage Guarantee)",
        "NASA Kepler & TESS Light Curve Pipeline",
        "FastAPI Scientific Inference Service",
      ],
      id: [
        "Fotometri Box Least Squares (BLS) Tervectorisasi",
        "Split Conformal Prediction (Garansi Cakupan 95%)",
        "Pipeline Kurva Cahaya NASA Kepler & TESS",
        "Layanan Inferensi Ilmiah FastAPI",
      ],
    },
    techStack: [
      { name: "Python 3.12" },
      { name: "NumPy" },
      { name: "FastAPI" },
      { name: "Conformal Prediction" },
    ],
    story: {
      en: "Applied distribution-free uncertainty quantification to NASA exoplanet light curves so transit candidates come with provable finite-sample confidence intervals.",
      id: "Menerapkan kuantifikasi ketidakpastian berbasis Conformal Prediction pada data kurva cahaya eksoplanet NASA agar setiap kandidat transit memiliki interval kepercayaan yang terjamin secara matematis.",
    },
  },
  {
    id: "srb-motor-v3",
    title: "SRB Motor V3",
    shortDescription: {
      en: "Next-Gen Automotive Dealership Platform with Futuristic UI.",
      id: "Platform Dealer Otomotif Next-Gen dengan UI Futuristik.",
    },
    fullDescription: {
      en: "A web-based motorcycle dealership platform designed with a Futuristic 'Command Center' concept. This application is not just a standard e-commerce site, but combines a responsive Single Page Application (SPA) experience with High-Tech visuals for credit simulation, document management, and real-time dealer administration.",
      id: "Platform dealer motor berbasis web yang dirancang dengan konsep Futuristic 'Command Center'. Aplikasi ini bukan sekadar e-commerce biasa, tetapi menggabungkan pengalaman Single Page Application (SPA) yang responsif dan lancar dengan visual High-Tech untuk simulasi kredit, manajemen dokumen, dan administrasi dealer yang real-time.",
    },
    tags: ["Laravel", "Inertia", "React 19"],
    imageUrl: "/img/logo_srb.webp",
    githubUrl: "https://github.com/Rangga11268/SrbMotorV3",
    liveUrl: "https://srb-motor.vercel.app",
    colSpan: "md:col-span-2", // WIDE ITEM
    year: "2025",
    role: "Full Stack Developer",
    isLive: true,
    hasMobileApp: true,
    mobileStack: "Flutter (Dart)",
    features: {
      en: [
        "Hyper-Modern 'Neo-Automotive' UI",
        "Dual-Mode Transaction (Cash & Credit)",
        "Digital Vault for Secure Documents",
        "Admin 'Command Center' with Live Search",
      ],
      id: [
        "UI 'Neo-Automotive' Hyper-Modern",
        "Transaksi Dual-Mode (Tunai & Kredit)",
        "Brankas Digital Dokumen Aman",
        "'Command Center' Admin Live Search",
      ],
    },
    techStack: [
      { name: "Laravel" },
      { name: "Inertia.js" },
      { name: "React 19" },
      { name: "Tailwind 4.0" },
      { name: "Recharts" },
    ],
    story: {
      en: "I implemented Inertia.js to get mobile-app-like speed while keeping the structured data management of Laravel. The 'Command Center' dashboard features a custom-built Live Search grid that allows admins to filter thousands of records instantly without reloading.",
      id: "Saya mengimplementasikan Inertia.js untuk mendapatkan kecepatan interaksi ala aplikasi mobile tapi tetap mempertahankan keamanan dan kemudahan manajemen data dari Laravel.",
    },
    challenges: {
      en: [
        "Filtering thousands of vehicle records instantly without performance lag.",
        "Managing complex credit simulation logic across different leasing providers.",
        "Creating a highly responsive high-tech UI that works on older tablets used in dealerships.",
      ],
      id: [
        "Memfilter ribuan data kendaraan secara instan tanpa lag performa.",
        "Mengelola logika simulasi kredit yang kompleks di berbagai penyedia leasing.",
        "Membuat UI high-tech yang sangat responsif untuk tablet lama di dealer.",
      ],
    },
    solutions: {
      en: [
        "Developed a custom Live Search grid with client-side caching and debounced filtering.",
        "Architected a polymorphic calculation engine to handle various credit schemes.",
        "Optimized SVG-based dashboard elements and used hardware-accelerated transitions.",
      ],
      id: [
        "Mengembangkan grid Live Search kustom dengan client-side caching.",
        "Merancang mesin kalkulasi polimorfik untuk berbagai skema kredit.",
        "Optimasi elemen dashboard berbasis SVG dan transisi akselerasi hardware.",
      ],
    },
  },
  {
    id: "satya-hub",
    title: "Satya Hub",
    shortDescription: {
      en: "Premium Unified School & Learning Ecosystem.",
      id: "Ekosistem Pendidikan Digital Terpadu & Terintegrasi.",
    },
    fullDescription: {
      en: "A unified digital education ecosystem platform that revolutionizes student-teacher interaction. It eliminates information fragmentation through the 'Unified Student Hub'—a central command suite combining schedules, real-time attendance, and task management.",
      id: "Platform ekosistem pendidikan digital terpadu yang merombak cara siswa dan guru berinteraksi. Fokus utama aplikasi ini adalah menghapuskan fragmentasi informasi melalui 'Unified Student Hub'—sebuah central command suite bagi siswa.",
    },
    tags: ["React 19", "Node.js", "MongoDB"],
    imageUrl: "/img/siakad.webp",
    githubUrl: "https://github.com/Rangga11268/siakad-smp",
    liveUrl: "#",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Full Stack Developer",
    features: {
      en: [
        "Unified Student Learning Hub",
        "Teacher-Student Feedback Loop",
        "Academic Precision Suite",
        "Elite Glassmorphism Aesthetic",
      ],
      id: [
        "Unified Student Learning Hub",
        "Interactive Feedback Loop",
        "Academic Precision Suite",
        "Elite Aesthetics with Glassmorphism",
      ],
    },
    techStack: [
      { name: "React 19" },
      { name: "TypeScript" },
      { name: "Tailwind 4.0" },
      { name: "Node.js" },
      { name: "MongoDB" },
      { name: "Midtrans" },
    ],
    story: {
      en: "Built with a 'Zero Friction' philosophy, consolidating complex data logic into a single lightweight SPA with an 'Elite School' aesthetic.",
      id: "Dibangun dengan filosofi 'Zero Friction'. Tantangan terbesarnya adalah mengonsolidasi logika data yang kompleks ke dalam satu SPA yang tetap ringan dan memiliki estetika 'Elite School'.",
    },
    challenges: {
      en: [
        "Consolidating fragmented data from various school departments into one source of truth.",
        "Implementing a real-time notification system for attendance and task deadlines.",
        "Designing a premium UI that feels sophisticated yet remains intuitive for younger students.",
      ],
      id: [
        "Konsolidasi data terfragmentasi dari berbagai departemen sekolah.",
        "Implementasi sistem notifikasi real-time untuk absensi dan tenggat tugas.",
        "Mendesain UI premium yang canggih namun tetap intuitif bagi siswa muda.",
      ],
    },
    solutions: {
      en: [
        "Unified all data models under a strict MongoDB schema with cross-collection validation.",
        "Used Socket.io for instant event-driven updates across the platform.",
        "Applied 'Elite Glassmorphism' design tokens with high-contrast accessibility compliance.",
      ],
      id: [
        "Penyatuan model data di bawah skema MongoDB yang ketat.",
        "Menggunakan Socket.io untuk pembaruan instan berbasis event.",
        "Menerapkan design tokens 'Elite Glassmorphism' yang memenuhi standar aksesibilitas.",
      ],
    },
  },

  // THE REST (Archives)
  {
    id: "portfolio",
    title: "Interactive Portfolio",
    shortDescription: {
      en: "My personal interactive showcase. Built with Next.js 15, AI, and Holographic UI.",
      id: "Showcase interaktif personal saya. Dibangun dengan Next.js 15, AI, dan UI Holografik.",
    },
    fullDescription: {
      en: "This portfolio is more than just a resume; it's a playground for my latest experiments in web technology. Features a fully functional OS-like window system, an AI-powered terminal that mimics my personality, and a holographic identity system.",
      id: "Portofolio ini lebih dari sekadar resume; ini adalah taman bermain untuk eksperimen terbaru saya dalam teknologi web. Menampilkan sistem jendela ala OS fungsional, terminal bertenaga AI yang meniru kepribadian saya, dan sistem identitas holografik.",
    },
    tags: ["Next.js 15", "Gemini 2.0", "OS System"],
    imageUrl: "/img/portfolio.webp",
    githubUrl: "https://github.com/Rangga11268/darell-rangga",
    liveUrl: "/",
    colSpan: "md:col-span-1 md:row-span-2", // TALL SIDEBAR (1x2)
    year: "2025",
    role: "Full Stack Developer",
    features: {
      en: [
        "Rangga-AI (Gemini 2.0 Integration)",
        "OS-Style Window System",
        "Holographic ID Card",
        "Command Center Navigation",
      ],
      id: [
        "Rangga-AI (Integrasi Gemini 2.0)",
        "Sistem Jendela OS",
        "ID Holografik",
        "Navigasi Command Center",
      ],
    },
    techStack: [
      { name: "Next.js 15" },
      { name: "Google Gemini 2.0" },
      { name: "Tailwind v4" },
      { name: "Framer Motion" },
    ],
    story: {
      en: "The goal was to break the 'Static Resume' curse. I built a system where users don't just read about my skills—they interact with them. The 'Command Center' allows zero-latency navigation, while the AI Agent acts as a 24/7 representative.",
      id: "Tujuannya adalah mematahkan kutukan 'Resume Statis'. Saya membangun sistem di mana pengguna tidak hanya membaca tentang skill saya—mereka berinteraksi dengannya. 'Command Center' memungkinkan navigasi tanpa jeda, sementara Agen AI bertindak sebagai perwakilan 24/7.",
    },
  },
  {
    id: "have-a-treat",
    title: "Have a Treat",
    shortDescription: {
      en: "Modern cafe platform featuring digital reservation and WhatsApp ordering.",
      id: "Platform kafe modern dengan reservasi digital dan pemesanan WhatsApp.",
    },
    fullDescription: {
      en: "A modern cafe web portal for Have a Treat cafe at Jakarta Garden City. It features a high-performance interactive menu with live category filters, digital table reservation, and a WhatsApp checkout engine that creates automated, pre-formatted order logs.",
      id: "Portal web kafe modern untuk Have a Treat di Jakarta Garden City. Menampilkan menu interaktif berkinerja tinggi dengan filter kategori langsung, reservasi meja digital, dan WhatsApp checkout engine untuk membuat pesan pesanan otomatis.",
    },
    tags: ["Next.js 14", "Tailwind CSS", "Framer Motion"],
    imageUrl: "/img/haveatreat_hero.png",
    githubUrl: "https://github.com/Rangga11268/haveatreat",
    liveUrl: "https://haveatreat.vercel.app",
    colSpan: "md:col-span-1",
    year: "2026",
    role: "Full Stack Developer",
    isLive: true,
    hasMobileApp: false,
    features: {
      en: [
        "WhatsApp Checkout Engine",
        "Live Filterable Interactive Menu",
        "Digital Table Booking System",
        "Smooth Parallax Ambiance Pages",
      ],
      id: [
        "Mesin Checkout WhatsApp",
        "Menu Interaktif dengan Filter Langsung",
        "Sistem Reservasi Meja Digital",
        "Halaman Galeri dengan Efek Paralaks",
      ],
    },
    techStack: [
      { name: "Next.js 14" },
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "Lucide React" },
    ],
    story: {
      en: "Designed to match the warm, aesthetic ambiance of the cafe. The WhatsApp ordering flow bridges the gap between digital ease and personal service, converting user selections into a neat, easily readable ticket for the barista.",
      id: "Dirancang untuk mencocokkan suasana hangat dan estetik kafe. Alur pemesanan WhatsApp menjembatani kemudahan digital dengan layanan personal, mengubah pilihan menu pengguna menjadi tiket pesanan yang rapi untuk barista.",
    },
  },
];
