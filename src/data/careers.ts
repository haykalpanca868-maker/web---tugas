export interface CareerLadderStep {
  level: string;
  role: string;
  duration: string;
  note: string;
}

export interface RoadmapStage {
  stage: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  resources: string;
}

export interface Profession {
  id: string;
  title: string;
  shortTitle: string;
  category: "Teknologi & Bisnis" | "Layanan Publik" | "Kesehatan & Edukasi";
  tagline: string;
  image: string;
  imageAlt: string;
  overview: string;
  orientation: string;
  collaboration: string;
  salaries: {
    entry: string;
    mid: string;
    senior: string;
    intl: string;
    allowances: string;
  };
  education: string;
  certifications: string;
  shift: string;
  workEnv: string;
  outlook: string;
  careerLadder: CareerLadderStep[];
  tasks: string[];
  hardSkills: string[];
  softSkills: string[];
  pros: string[];
  cons: string[];
  roadmap: RoadmapStage[];
}

export const HERO_IMAGE = "/src/assets/images/hero_manager_office_1796029840226.jpg";

export const PROFESSIONS: Profession[] = [
  {
    id: "programmer",
    title: "Programmer",
    shortTitle: "Programmer",
    category: "Teknologi & Bisnis",
    tagline:
      "Merancang, menulis kode, menguji, dan memelihara aplikasi web, mobile, maupun sistem perangkat lunak skala besar.",
    image: "/src/assets/images/prof_programmer_1796029839876.jpg",
    imageAlt: "Programmer menulis kode program pada layar monitor di studio teknologi modern",
    overview:
      "Programmer atau Software Engineer mengubah kebutuhan bisnis dan masalah pengguna menjadi produk perangkat lunak yang cepat, aman, dan mudah digunakan. Profesi ini mencakup pengembangan antarmuka pengguna (frontend), logika server dan basis data (backend), hingga otomatisasi infrastruktur cloud.",
    orientation: "Keandalan Sistem, Kecepatan Eksekusi & Pengalaman Pengguna",
    collaboration: "Product Manager, UI/UX Designer, QA Engineer & Tim Infrastruktur Cloud",
    salaries: {
      entry: "Rp 6.500.000 – Rp 11.000.000 / bulan (Junior Developer)",
      mid: "Rp 14.000.000 – Rp 26.000.000 / bulan (Mid-Level Software Engineer)",
      senior: "Rp 28.000.000 – Rp 55.000.000 / bulan (Senior / Staff Engineer)",
      intl: "USD 4.500 – USD 11.000 / bulan (Remote Global & Singapura)",
      allowances:
        "Tunjangan perangkat kerja (laptop), fleksibilitas kerja remote/hybrid, asuransi swasta, dan bonus tahunan atau opsi saham.",
    },
    education: "S1 Teknik Informatika / Sistem Informasi atau jalur Bootcamper & Otodidak Berportofolio",
    certifications:
      "AWS Certified Developer, Google Cloud Engineer, Oracle Java, atau sertifikasi keamanan aplikasi (tidak wajib, tetapi memperkuat profil).",
    shift: "Jam kerja fleksibel (Senin–Jumat), sering mendukung sistem kerja hybrid atau remote",
    workEnv: "Perusahaan teknologi, perbankan digital, konsultan IT, maupun agensi perangkat lunak",
    outlook: "Permintaan tetap tinggi untuk spesialisasi AI engineering, cloud, dan keamanan siber",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Junior Programmer",
        duration: "0 – 2 Tahun",
        note: "Mengerjakan fitur terdefinisi, memperbaiki bug aplikasi, dan belajar standar kode tim lewat code review.",
      },
      {
        level: "Tingkat 02",
        role: "Software Engineer",
        duration: "2 – 5 Tahun",
        note: "Merancang modul fitur secara mandiri, mengoptimalkan kueri database, dan menulis unit/integration test.",
      },
      {
        level: "Tingkat 03",
        role: "Senior / Tech Lead",
        duration: "5 – 8 Tahun",
        note: "Menentukan arsitektur sistem, membimbing programmer junior, dan menjaga keandalan layanan produksi.",
      },
      {
        level: "Tingkat 04",
        role: "Principal Engineer / CTO",
        duration: "9+ Tahun",
        note: "Merumuskan strategi teknologi jangka panjang perusahaan serta memecahkan tantangan skalabilitas lintas tim.",
      },
    ],
    tasks: [
      "Menerjemahkan spesifikasi produk menjadi kode program yang bersih, terstruktur, dan terdokumentasi.",
      "Membangun API, integrasi layanan pihak ketiga, dan rancangan skema basis data yang efisien.",
      "Melakukan debugging, pengujian otomatis, serta peninjauan kode (code review) bersama rekan tim.",
      "Mengelola repositori kode dengan Git dan memantau performa aplikasi setelah rilis ke pengguna.",
      "Berdiskusi rutin dalam sprint planning untuk memperkirakan waktu pengerjaan fitur baru.",
    ],
    hardSkills: [
      "Bahasa Pemrograman (TypeScript, JavaScript, Python, Go, atau Java)",
      "Basis Data Relasional & Non-Relasional (PostgreSQL, MySQL, Redis)",
      "Version Control (Git), REST/GraphQL API & Containerization (Docker)",
      "Pengujian Perangkat Lunak, Keamanan Dasar & Cloud Deployment",
    ],
    softSkills: [
      "Pemecahan Masalah Logis & Ketekunan saat Debugging",
      "Komunikasi Teknis yang Jelas ke Tim Non-Teknis",
      "Kemampuan Belajar Cepat Mengikuti Pembaruan Teknologi",
      "Kolaborasi Terbuka saat Menerima Masukan Code Review",
    ],
    pros: [
      "Fleksibilitas kerja jarak jauh (remote) dan peluang menembus pasar kerja internasional.",
      "Jalur masuk terbuka luas berdasarkan portofolio nyata, tidak terpaku satu latar belakang ijazah.",
      "Kompensasi kompetitif sejak tingkat awal hingga jenjang arsitek sistem.",
    ],
    cons: [
      "Teknologi dan kerangka kerja cepat berubah sehingga menuntut belajar mandiri terus-menerus.",
      "Jadwal rilis ketat atau gangguan sistem mendadak (on-call) dapat memicu kelelahan mental.",
      "Duduk di depan layar berjam-jam menuntut kedisiplinan menjaga kesehatan fisik dan mata.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Logika Pemrograman & Fundamental Web",
        duration: "Bulan 1 – 6",
        summary:
          "Menguasai dasar algoritma, struktur data, HTML, CSS, JavaScript, serta cara kerja HTTP dan Git.",
        deliverables: [
          "Memahami tipe data, perulangan, fungsi, dan struktur data dasar",
          "Membangun 3 proyek web interaktif statis & dinamis",
          "Terbiasa menggunakan GitHub untuk mengelola kode",
        ],
        resources: "Kurikulum Informatika, Dokumentasi MDN Web Docs, Komunitas Developer Lokal",
      },
      {
        stage: "Tahap 02",
        title: "Spesialisasi Stack & Proyek Full-Stack",
        duration: "Bulan 6 – 12",
        summary:
          "Mendalami framework frontend/backend modern serta merancang database nyata lengkap dengan autentikasi.",
        deliverables: [
          "Aplikasi web penuh (CRUD, login, dan integrasi API) yang sudah online",
          "Penguasaan SQL dasar dan pengelolaan REST API",
          "Portofolio proyek yang dapat diuji langsung oleh perekrut",
        ],
        resources: "Program Magang Teknologi, Hackathon, Sertifikasi Cloud Dasar",
      },
      {
        stage: "Tahap 03",
        title: "Pengalaman Industri & Praktik Rekayasa",
        duration: "Tahun 1 – 3",
        summary:
          "Masuk ke tim engineering profesional, membiasakan diri dengan automated testing, CI/CD, dan pemantauan error.",
        deliverables: [
          "Kontribusi rutin pada aplikasi produksi dengan pengguna nyata",
          "Penguasaan penulisan unit test dan optimasi performa aplikasi",
          "Kemampuan bekerja dalam ritme Agile / Scrum",
        ],
        resources: "Perusahaan Teknologi, Startup, atau Tim IT Korporasi",
      },
      {
        stage: "Tahap 04",
        title: "Arsitektur Sistem & Kepemimpinan Teknis",
        duration: "Tahun 4+",
        summary:
          "Naik ke posisi Senior atau Tech Lead yang merancang skalabilitas sistem dan membina engineer baru.",
        deliverables: [
          "Dokumen rancangan arsitektur sistem (RFC / System Design)",
          "Pengelolaan keamanan, keandalan, dan efisiensi biaya infrastruktur",
          "Kepemimpinan teknis lintas divisi produk dan bisnis",
        ],
        resources: "Konferensi Rekayasa Perangkat Lunak, Sertifikasi Arsitektur Cloud",
      },
    ],
  },
  {
    id: "akuntansi",
    title: "Akuntansi",
    shortTitle: "Akuntansi",
    category: "Teknologi & Bisnis",
    tagline:
      "Menyusun laporan keuangan, mengelola perpajakan, mengaudit transaksi, dan menjaga kesehatan finansial perusahaan.",
    image: "/src/assets/images/prof_akuntansi_1796030243973.jpg",
    imageAlt: "Akuntan memeriksa laporan keuangan, neraca, dan kalkulator di meja kerja kantor",
    overview:
      "Profesi Akuntansi berperan menjaga transparansi, kepatuhan hukum, dan akurasi seluruh arus kas organisasi. Mulai dari pencatatan jurnal harian, pelaporan pajak, hingga audit laporan keuangan tahunan, akuntan memastikan pimpinan perusahaan mengambil keputusan berbasis angka yang valid.",
    orientation: "Akurasi Pencatatan, Kepatuhan Pajak & Kesehatan Arus Kas",
    collaboration: "Tim Keuangan, Manajemen Eksekutif, Auditor Eksternal & Konsultan Pajak",
    salaries: {
      entry: "Rp 5.500.000 – Rp 8.500.000 / bulan (Junior Accounting / Tax Staff)",
      mid: "Rp 10.500.000 – Rp 18.500.000 / bulan (Senior Accountant / Finance Supervisor)",
      senior: "Rp 22.000.000 – Rp 42.000.000 / bulan (Finance Controller / Audit Manager)",
      intl: "SGD 5.500 – SGD 11.500 / bulan (Regional Controller / Big Four Senior)",
      allowances:
        "Tunjangan sertifikasi profesi (Brevet/CPA), lembur musim tutup buku/audit, asuransi kesehatan, dan bonus kinerja tahunan.",
    },
    education: "S1 Akuntansi atau D3/D4 Akuntansi dan Perpajakan",
    certifications:
      "Brevet Pajak A & B, Chartered Accountant (CA Indonesia), CPA (Certified Public Accountant), atau BKP (Konsultan Pajak).",
    shift: "Senin–Jumat reguler; intensitas jam kerja meningkat pada masa tutup buku bulanan & audit tahunan",
    workEnv: "Kantor Akuntan Publik (KAP), departemen keuangan korporasi, perbankan, dan firma konsultan",
    outlook: "Kebutuhan stabil di setiap perusahaan dengan permintaan tinggi pada akuntan yang menguasai ERP & analitik data",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Accounting & Tax Staff",
        duration: "0 – 2 Tahun",
        note: "Mencatat jurnal transaksi, rekonsiliasi bank, mengelola faktur pajak, dan membantu tutup buku bulanan.",
      },
      {
        level: "Tingkat 02",
        role: "Senior Accountant / Auditor",
        duration: "3 – 5 Tahun",
        note: "Menyusun laporan keuangan konsolidasi PSAK, menganalisis varian anggaran, dan memimpin tim audit lapangan.",
      },
      {
        level: "Tingkat 03",
        role: "Accounting Manager / Controller",
        duration: "6 – 9 Tahun",
        note: "Mengawasi seluruh kontrol internal keuangan, strategi efisiensi pajak yang patuh aturan, dan pelaporan direksi.",
      },
      {
        level: "Tingkat 04",
        role: "Partner KAP / CFO",
        duration: "10+ Tahun",
        note: "Menandatangani opini audit resmi (CPA) atau mengarahkan strategi pendanaan dan investasi perusahaan.",
      },
    ],
    tasks: [
      "Memverifikasi bukti transaksi, mencatat jurnal penyesuaian, dan melakukan rekonsiliasi saldo kas serta piutang.",
      "Menyusun laporan posisi keuangan (neraca), laporan laba rugi, dan arus kas sesuai standar PSAK.",
      "Menghitung, melaporkan, dan merekonsiliasi kewajiban perpajakan bulanan (PPh, PPN) maupun SPT tahunan.",
      "Mengoperasikan sistem akuntansi atau ERP (seperti SAP, Accurate, Oracle) untuk integrasi data operasional.",
      "Menyiapkan kertas kerja pemeriksaan saat proses audit internal maupun audit eksternal berlangsung.",
    ],
    hardSkills: [
      "Standar Akuntansi Keuangan (PSAK / IFRS) & Analisis Laporan Keuangan",
      "Perpajakan Indonesia (Brevet A & B, e-Faktur, Coretax)",
      "Perangkat Lunak ERP & Akuntansi (SAP, Oracle, Accurate, Xero)",
      "Pengolahan Data Keuangan Lanjutan (Excel Formula, Pivot, Power Query)",
    ],
    softSkills: [
      "Ketelitian Tinggi & Integritas Etika Profesi",
      "Manajemen Waktu Ketat Menghadapi Tenggat Tutup Buku",
      "Kemampuan Menjelaskan Angka Keuangan secara Sederhana",
      "Sikap Kritis dalam Mendeteksi Selisih Data",
    ],
    pros: [
      "Dibutuhkan di hampir semua jenis industri sehingga prospek kerja sangat stabil sepanjang waktu.",
      "Jenjang kenaikan karier dan peningkatan gaji terstruktur rapi berdasarkan pengalaman & sertifikasi.",
      "Peluang membuka praktik konsultan pajak atau kantor jasa akuntansi mandiri di level senior.",
    ],
    cons: [
      "Beban kerja memuncak dan sering lembur saat periode tutup buku akhir bulan serta musim audit (Januari–April).",
      "Kesalahan kecil dalam pelaporan pajak atau angka laporan dapat berdampak hukum maupun denda.",
      "Pekerjaan bersifat repetitif jika belum beralih ke peran analisis strategis atau manajerial.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Pendidikan Dasar Akuntansi & Excel",
        duration: "Tahun 1 – 4",
        summary:
          "Menyelesaikan studi Akuntansi sambil menguasai siklus akuntansi penuh, PSAK dasar, dan olah data spreadsheet.",
        deliverables: [
          "Ijazah D3/S1 Akuntansi",
          "Menguasai penyusunan neraca, laba rugi, dan arus kas",
          "Pengalaman magang di bagian keuangan atau KAP",
        ],
        resources: "Fakultas Ekonomi & Bisnis, Ikatan Akuntan Indonesia (IAI) Muda",
      },
      {
        stage: "Tahap 02",
        title: "Sertifikasi Perpajakan & Sistem ERP",
        duration: "Tahun 4 – 5",
        summary:
          "Mengambil kursus resmi Brevet A & B serta menguasai minimal satu software akuntansi industri.",
        deliverables: [
          "Sertifikat Brevet Pajak A & B",
          "Kemahiran operasional software akuntansi / modul keuangan ERP",
          "Rekam jejak pengelolaan tutup buku bulanan secara mandiri",
        ],
        resources: "Ikatan Konsultan Pajak Indonesia (IKPI), Lembaga Pelatihan Brevet Resmi",
      },
      {
        stage: "Tahap 03",
        title: "Kredensial Profesi (CA / CPA)",
        duration: "Tahun 5 – 8",
        summary:
          "Mengikuti ujian sertifikasi akuntan profesional untuk membuka akses ke jabatan manajer keuangan atau auditor berlisensi.",
        deliverables: [
          "Lulus ujian Chartered Accountant (CA) atau CPA Indonesia",
          "Pengalaman memimpin audit laporan keuangan atau konsolidasi grup",
          "Kemampuan merancang sistem pengendalian internal (SOP Keuangan)",
        ],
        resources: "Ikatan Akuntan Indonesia (IAI), Institut Akuntan Publik Indonesia (IAPI)",
      },
      {
        stage: "Tahap 04",
        title: "Kepemimpinan Finansial & Praktik Mandiri",
        duration: "Tahun 8+",
        summary:
          "Menjabat sebagai Finance Controller, Direktur Keuangan (CFO), atau mendirikan Kantor Jasa Akuntan / Konsultan Pajak.",
        deliverables: [
          "Izin Akuntan Beregister Negara (RNA) & izin praktik bila independen",
          "Pengelolaan strategi anggaran, pendanaan, dan manajemen risiko korporasi",
          "Dewan pengarah keuangan perusahaan",
        ],
        resources: "Pusat Pembinaan Profesi Keuangan (PPPK) Kemenkeu RI",
      },
    ],
  },
  {
    id: "polisi",
    title: "Polisi",
    shortTitle: "Polisi",
    category: "Layanan Publik",
    tagline:
      "Menjaga keamanan dan ketertiban masyarakat, menegakkan hukum secara adil, serta memberikan perlindungan publik.",
    image: "/src/assets/images/prof_polisi_1796029839558.jpg",
    imageAlt: "Anggota kepolisian berseragam dinas lengkap bertugas di halaman markas kepolisian",
    overview:
      "Anggota Kepolisian Negara Republik Indonesia (Polri) bertugas memelihara keamanan dan ketertiban masyarakat (Kamtibmas), menegakkan hukum, serta memberikan perlindungan, pengayoman, dan pelayanan kepada warga. Penugasannya mencakup bidang lalu lintas, reserse kriminal, intelijen, siber, hingga pembinaan masyarakat.",
    orientation: "Keamanan Publik, Penegakan Hukum & Pelayanan Masyarakat",
    collaboration: "Kejaksaan, Pengadilan, TNI, Pemerintah Daerah & Tokoh Masyarakat",
    salaries: {
      entry: "Rp 4.500.000 – Rp 6.800.000 / bulan (Gaji Pokok + Tunjangan Kinerja Tamtama/Bintara)",
      mid: "Rp 7.500.000 – Rp 12.500.000 / bulan (Perwira Pertama + Tunjangan Jabatan)",
      senior: "Rp 15.000.000 – Rp 32.000.000+ / bulan (Perwira Menengah / Pimpinan Satuan)",
      intl: "Tugas Misi Perdamaian PBB (FPU/IPO) dengan tunjangan penugasan internasional",
      allowances:
        "Tunjangan kinerja (tukin) sesuai kelas jabatan, tunjangan keluarga, fasilitas asuransi/rumah sakit Bhayangkara, perumahan dinas, dan pensiun negara.",
    },
    education: "SMA/SMK (Jalur Tamtama/Bintara/Akpol) atau S1/D4 (Jalur SIPSS)",
    certifications:
      "Pendidikan Pembentukan Polri (Akpol, Setukpa, SPN, atau Pusdik) serta kejuruan penyidik/lalu lintas/siber.",
    shift: "Sistem piket bergilir (24 jam operasional untuk unit patroli/SPKT) serta siaga nasional",
    workEnv: "Kantor kepolisian (Polsek, Polres, Polda, Mabes), lapangan patroli, dan unit investigasi",
    outlook: "Rekrutmen rutin tahunan negara dengan pengembangan pesat pada unit kejahatan siber dan forensik digital",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Bintara Muda / Inspektur Dua (Lulusan Akpol/SIPSS)",
        duration: "0 – 4 Tahun",
        note: "Melaksanakan patroli lapangan, pelayanan SPKT, pengaturan lalu lintas, atau staf unit penyidikan dasar.",
      },
      {
        level: "Tingkat 02",
        role: "Perwira Pertama (Ipda – AKP) / Bintara Senior",
        duration: "5 – 10 Tahun",
        note: "Memimpin unit/regu operasional (Kanit Reskrim, Kanit Lantas) dan bertanggung jawab atas penyelidikan kasus.",
      },
      {
        level: "Tingkat 03",
        role: "Perwira Menengah (Kompol – Kombes Pol)",
        duration: "11 – 20 Tahun",
        note: "Menjabat Kapolsek besar, Kapolres, atau Kepala Bidang di tingkat Polda setelah lulus sekolah staf pimpinan.",
      },
      {
        level: "Tingkat 04",
        role: "Perwira Tinggi (Brigjen – Jenderal Polisi)",
        duration: "20+ Tahun",
        note: "Memimpin komando kewilayahan tingkat provinsi (Kapolda) atau merumuskan kebijakan keamanan nasional.",
      },
    ],
    tasks: [
      "Melakukan patroli rutin untuk mencegah gangguan keamanan dan memberikan rasa aman di ruang publik.",
      "Menerima laporan dan pengaduan masyarakat melalui Sentra Pelayanan Kepolisian Terpadu (SPKT).",
      "Melakukan penyelidikan, pengumpulan barang bukti, dan penyidikan tindak pidana sesuai KUHAP.",
      "Mengatur ketertiban lalu lintas, menangani kecelakaan jalan raya, dan menerbitkan administrasi SIM/STNK.",
      "Membangun komunikasi aktif dengan warga (Bhabinkamtibmas) untuk deteksi dini konflik sosial.",
    ],
    hardSkills: [
      "Hukum Pidana (KUHP/KUHAP), Prosedur Penyidikan & Olah TKP",
      "Ketangkasan Fisik, Bela Diri Polri & Keselamatan Penggunaan Senjata",
      "Investigasi Forensik Digital / Kejahatan Siber (untuk unit spesialis)",
      "Manajemen Pengendalian Massa & Penanganan Situasi Krisis",
    ],
    softSkills: [
      "Disiplin Tinggi, Integritas Moral & Ketahanan Mental",
      "Pengambilan Keputusan Cepat di Bawah Tekanan",
      "Komunikasi Persuasif dan Empati kepada Masyarakat",
      "Kerja Sama Tim dan Kepatuhan pada Rantai Komando",
    ],
    pros: [
      "Stabilitas karier jangka panjang sebagai aparatur negara lengkap dengan jaminan kesehatan dan pensiun.",
      "Pendidikan pembentukan ditanggung negara dan jalur kenaikan pangkat terstruktur jelas.",
      "Kesempatan pengabdian langsung dalam menjaga ketertiban masyarakat maupun misi perdamaian PBB.",
    ],
    cons: [
      "Risiko keselamatan fisik tinggi saat menangani kejahatan, kerusuhan, atau bencana alam.",
      "Jam kerja tidak menentu termasuk tugas malam, akhir pekan, dan siaga hari raya.",
      "Penempatan dinas dapat berpindah-pindah ke seluruh wilayah Indonesia.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Persiapan Akademik, Kesehatan & Fisik",
        duration: "6 – 18 Bulan Sebelum Seleksi",
        summary:
          "Menjaga nilai akademik SMA/Sarjana, kebugaran jasmani (lari, renang, pull-up), dan kelengkapan administrasi kependudukan.",
        deliverables: [
          "Nilai rapor/ijazah memenuhi syarat jalur (Bintara, Akpol, atau SIPSS)",
          "Rekam kesehatan prima (bebas buta warna, postur & gigi sesuai syarat)",
          "Catatan kelakuan baik (SKCK) bersih tanpa pelanggaran hukum",
        ],
        resources: "Portal Resmi Penerimaan Polri (penerimaan.polri.go.id), Polres Setempat",
      },
      {
        stage: "Tahap 02",
        title: "Seleksi Terpadu & Pendidikan Pembentukan",
        duration: "5 Bulan – 4 Tahun (Tergantung Jalur)",
        summary:
          "Mengikuti tes psikologi, akademik, kesamaptaan jasmani, hingga menyelesaikan pendidikan di SPN atau Akademi Kepolisian.",
        deliverables: [
          "Lulus seleksi daerah dan pusat secara transparan",
          "Menyelesaikan pendidikan dasar kepribadian, hukum, dan taktis Polri",
          "Dilantik resmi menyandang pangkat pertama dinas",
        ],
        resources: "Akademi Kepolisian (Akpol), Sekolah Polisi Negara (SPN), Lemdiklat Polri",
      },
      {
        stage: "Tahap 03",
        title: "Penugasan Fungsi Teknis & Sertifikasi Penyidik",
        duration: "Tahun 1 – 8",
        summary:
          "Bertugas di satuan kewilayahan serta mengambil pendidikan kejuruan seperti Reserse, Lantas, Intelkam, atau Siber.",
        deliverables: [
          "Pengalaman operasional di tingkat Polsek/Polres",
          "Sertifikat Pendidikan Pengembangan Spesialisasi (Dikbangspes)",
          "Penilaian kinerja berkala untuk kenaikan pangkat reguler",
        ],
        resources: "Pusdik Polri, Biro SDM Polda",
      },
      {
        stage: "Tahap 04",
        title: "Sekolah Staf & Kepemimpinan Satuan",
        duration: "Tahun 9+",
        summary:
          "Menempuh pendidikan lanjutan (PTIK/STIK, Sespimmen, Sespimti) untuk menduduki jabatan pimpinan satuan wilayah.",
        deliverables: [
          "Lulus PTIK / Sespim Polri sesuai golongan kepangkatan",
          "Rekam jejak memimpin satuan atau unit strategis",
          "Kualifikasi jabatan pimpinan wilayah atau pejabat utama",
        ],
        resources: "STIK-PTIK, Sespim Lemdiklat Polri",
      },
    ],
  },
  {
    id: "manager",
    title: "Manager",
    shortTitle: "Manager",
    category: "Teknologi & Bisnis",
    tagline:
      "Memimpin tim lintas fungsi, merencanakan target strategis, mengelola anggaran, dan memastikan pencapaian kinerja bisnis.",
    image: "/src/assets/images/hero_manager_office_1796029840226.jpg",
    imageAlt: "Manager perusahaan bekerja dengan laptop menganalisis target kinerja bisnis di ruang kantor modern",
    overview:
      "Seorang Manager bertanggung jawab menghubungkan visi pimpinan puncak dengan eksekusi tim sehari-hari. Baik sebagai Operational Manager, Project Manager, maupun Business Manager, peran ini memastikan sumber daya manusia, anggaran, serta proses kerja berjalan efektif untuk mencapai target perusahaan.",
    orientation: "Pencapaian Target Bisnis, Pengembangan Tim & Efisiensi Operasional",
    collaboration: "Anggota Tim Divisi, HRD, Keuangan, Klien Utama & Direksi Perusahaan",
    salaries: {
      entry: "Rp 9.000.000 – Rp 15.000.000 / bulan (Assistant Manager / Team Lead)",
      mid: "Rp 16.000.000 – Rp 30.000.000 / bulan (Manager Operasional / Proyek)",
      senior: "Rp 32.000.000 – Rp 65.000.000 / bulan (Senior Manager / Head of Division)",
      intl: "SGD 7.000 – SGD 15.000 / bulan (Regional Manager Asia Pasifik)",
      allowances:
        "Bonus pencapaian KPI triwulanan/tahunan, tunjangan kendaraan/transportasi, asuransi keluarga, dan fasilitas pengembangan eksekutif.",
    },
    education: "S1 Manajemen, Bisnis, Teknik Industri, atau bidang relevan (nilai tambah S2/MBA)",
    certifications:
      "PMP (Project Management Professional), Certified Manager, Six Sigma Green/Black Belt, atau Scrum Master.",
    shift: "Jam kerja kantor penuh waktu dengan fleksibilitas koordinasi jika ada target mendesak",
    workEnv: "Perusahaan korporasi, ritel nasional, manufaktur, perbankan, hingga perusahaan rintisan",
    outlook: "Kebutuhan konsisten di seluruh sektor bagi pemimpin yang cakap mengelola data dan manusia",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Supervisor / Team Lead",
        duration: "2 – 4 Tahun Pengalaman Awal",
        note: "Mengawasi pekerjaan 3–8 staf, menyusun jadwal operasional harian, dan melaporkan capaian mingguan.",
      },
      {
        level: "Tingkat 02",
        role: "Assistant Manager",
        duration: "4 – 6 Tahun",
        note: "Mengelola proyek departemen, menyiapkan laporan anggaran, dan mewakili manajer dalam rapat lintas tim.",
      },
      {
        level: "Tingkat 03",
        role: "Department Manager",
        duration: "6 – 10 Tahun",
        note: "Memegang tanggung jawab penuh atas target KPI divisi, rekrutmen staf, evaluasi kinerja, dan efisiensi biaya.",
      },
      {
        level: "Tingkat 04",
        role: "General Manager / VP / Direktur",
        duration: "10+ Tahun",
        note: "Menentukan strategi ekspansi bisnis, memimpin beberapa departemen sekaligus, dan melapor langsung ke CEO/Dewan.",
      },
    ],
    tasks: [
      "Menjabarkan target tahunan perusahaan menjadi rencana kerja kuartalan dan indikator KPI yang terukur.",
      "Membagi tugas secara adil, memantau progres proyek, serta mengatasi hambatan kerja anggota tim.",
      "Melakukan sesi evaluasi rutin (1-on-1), memberikan umpan balik konstruktif, dan merancang pengembangan karier staf.",
      "Menyusun serta mengendalikan anggaran operasional departemen agar pengeluaran tetap efisien.",
      "Menjadi penghubung komunikasi antara divisi internal dengan klien strategis atau jajaran direksi.",
    ],
    hardSkills: [
      "Perencanaan Strategis, Penyusunan Anggaran & Analisis KPI",
      "Manajemen Proyek (Agile, Waterfall, OKR & Manajemen Risiko)",
      "Pengolahan Data Bisnis (Dashboard BI, Excel Lanjutan)",
      "Pemahaman Hukum Ketenagakerjaan & SOP Operasional",
    ],
    softSkills: [
      "Kepemimpinan Empatik & Kemampuan Memotivasi Tim",
      "Negosiasi, Resolusi Konflik & Pengambilan Keputusan Tegas",
      "Komunikasi Eksekutif yang Ringkas dan Jelas",
      "Ketahanan Menghadapi Tekanan Target Bisnis",
    ],
    pros: [
      "Keterampilan kepemimpinan berlaku lintas industri sehingga mudah berpindah sektor bisnis.",
      "Paket kompensasi, bonus kinerja, dan jejaring profesional berkembang sangat cepat.",
      "Memiliki kewenangan nyata dalam membentuk budaya kerja dan arah keberhasilan tim.",
    ],
    cons: [
      "Menanggung tanggung jawab penuh apabila target tim gagal tercapai meskipun kesalahan terjadi di level operasional.",
      "Padatnya jadwal rapat koordinasi sering menyita waktu fokus kerja pribadi.",
      "Tantangan mengelola konflik interpersonal serta menjaga motivasi staf di masa sulit.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Penguasaan Spesialisasi Teknis & Eksekusi Mandiri",
        duration: "Tahun 1 – 3",
        summary:
          "Menunjukkan kinerja unggul sebagai kontributor individu (staf/spesialis) agar memahami seluk-beluk pekerjaan lapangan.",
        deliverables: [
          "Rekam jejak konsisten melampaui target individu",
          "Inisiatif memperbaiki alur kerja atau membantu rekan baru",
          "Menguasai dasar pelaporan kinerja berbasis data",
        ],
        resources: "Program Management Trainee (MT), Organisasi Profesi",
      },
      {
        stage: "Tahap 02",
        title: "Transisi Menjadi Team Lead / Supervisor",
        duration: "Tahun 3 – 5",
        summary:
          "Mengambil peran kepemimpinan pertama atas tim kecil sambil melatih kemampuan delegasi dan manajemen waktu.",
        deliverables: [
          "Berhasil memimpin minimal 1–2 proyek lintas divisi",
          "Pelatihan kepemimpinan dasar & teknik coaching staf",
          "Pengalaman melakukan wawancara kandidat dan evaluasi kinerja",
        ],
        resources: "Pelatihan Leadership Internal, Sertifikasi Scrum / Project Management",
      },
      {
        stage: "Tahap 03",
        title: "Sertifikasi Manajemen & Tanggung Jawab Anggaran",
        duration: "Tahun 5 – 8",
        summary:
          "Mengelola departemen penuh termasuk pengendalian biaya (P&L) dan sertifikasi manajemen terakreditasi.",
        deliverables: [
          "Sertifikasi PMP, Six Sigma, atau gelar pascasarjana MBA/MM",
          "Pengelolaan penuh anggaran divisi dan pencapaian KPI tahunan",
          "Peningkatan produktivitas serta retensi anggota tim",
        ],
        resources: "PMI Indonesia, PPM Manajemen, Sekolah Bisnis Terakreditasi",
      },
      {
        stage: "Tahap 04",
        title: "Kepemimpinan Eksekutif (GM / VP / C-Level)",
        duration: "Tahun 9+",
        summary:
          "Mengarahkan strategi perusahaan multi-departemen dan mengambil keputusan investasi bisnis skala korporasi.",
        deliverables: [
          "Portofolio pertumbuhan pendapatan atau efisiensi skala besar",
          "Jejaring mitra strategis tingkat eksekutif",
          "Pengawasan transformasi organisasi jangka panjang",
        ],
        resources: "Asosiasi Manajemen Indonesia, Forum Eksekutif Industri",
      },
    ],
  },
  {
    id: "dokter",
    title: "Dokter",
    shortTitle: "Dokter",
    category: "Kesehatan & Edukasi",
    tagline:
      "Melakukan pemeriksaan medis, menegakkan diagnosis akurat, merencanakan terapi, dan menjaga keselamatan pasien.",
    image: "/src/assets/images/prof_dokter_1796029840938.jpg",
    imageAlt: "Dokter Indonesia berjas putih dengan stetoskop meninjau catatan medis pasien di rumah sakit",
    overview:
      "Dokter bertugas memeriksa kondisi fisik dan psikis pasien, menganalisis hasil pemeriksaan penunjang (laboratorium dan radiologi), menegakkan diagnosis berbasis bukti medis, serta meresepkan obat atau tindakan medis yang tepat. Karier ini menuntut dedikasi tinggi, pembelajaran seumur hidup, dan kepatuhan ketat pada etika kedokteran.",
    orientation: "Keselamatan Pasien, Diagnosis Berbasis Bukti & Empati Klinis",
    collaboration: "Perawat, Apoteker, Analis Laboratorium, Dokter Spesialis Lain & Manajemen RS",
    salaries: {
      entry: "Rp 7.000.000 – Rp 12.000.000 / bulan (Dokter Umum / IGD Klinik & RS)",
      mid: "Rp 15.000.000 – Rp 28.000.000 / bulan (Dokter Umum Senior / Penanggung Jawab Klinik)",
      senior: "Rp 35.000.000 – Rp 95.000.000+ / bulan (Dokter Spesialis / Konsultan)",
      intl: "SGD 8.000 – SGD 22.000 / bulan (Singapura, Australia & Timur Tengah)",
      allowances:
        "Jasa medis per tindakan/pasien, insentif jaga malam IGD, tunjangan daerah khusus (jika ASN/PPPK), dan biaya seminar SKP.",
    },
    education: "S1 Kedokteran (S.Ked) + Pendidikan Profesi Dokter / Koas (dr.) + Internship",
    certifications:
      "UKMPPD, STR (Surat Tanda Registrasi) dari KKI/Kemenkes, SIP (Surat Izin Praktik), serta sertifikat ACLS/ATLS.",
    shift: "Sistem shift (pagi, sore, malam IGD) atau jadwal poliklinik terstruktur",
    workEnv: "Rumah sakit pemerintah/swasta, puskesmas, klinik pratama, dan praktik mandiri",
    outlook: "Permintaan tinggi dan berkelanjutan terutama untuk pemerataan dokter umum dan spesialis di berbagai daerah",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Dokter Internship",
        duration: "1 Tahun Pasca-Sumpah",
        note: "Memantapkan kemandirian praktik klinis di rumah sakit dan puskesmas di bawah pendampingan dokter pembimbing.",
      },
      {
        level: "Tingkat 02",
        role: "Dokter Umum Praktisi",
        duration: "Tahun 2 – 5",
        note: "Menangani pasien poliklinik, kegawatdaruratan IGD, skrining kesehatan kerja, atau manajemen klinik.",
      },
      {
        level: "Tingkat 03",
        role: "Dokter Spesialis (Sp.)",
        duration: "Tahun 6 – 12",
        note: "Menempuh pendidikan PPDS (4–5 tahun) di bidang seperti Penyakit Dalam, Anak, Bedah, atau Anestesi.",
      },
      {
        level: "Tingkat 04",
        role: "Dokter Subspesialis / Kepala Komite Medik",
        duration: "12+ Tahun",
        note: "Menangani kasus kompleks tingkat tersier, menjadi konsultan ahli, serta membimbing dokter muda.",
      },
    ],
    tasks: [
      "Melakukan anamnesis (wawancara keluhan) dan pemeriksaan fisik pasien secara menyeluruh.",
      "Menginterpretasikan hasil tes darah, rontgen, CT-Scan, atau rekam jantung (EKG) untuk menegakkan diagnosis.",
      "Menentukan rencana pengobatan, meresepkan obat rasional, atau melakukan tindakan medis gawat darurat.",
      "Memberikan edukasi kesehatan, pola hidup sehat, dan persetujuan tindakan medis (informed consent) kepada keluarga.",
      "Mencatat rekam medis pasien secara lengkap dan akurat sesuai standar akreditasi fasilitas kesehatan.",
    ],
    hardSkills: [
      "Penegakan Diagnosis Klinis & Tata Laksana Penyakit Berbasis Bukti",
      "Penanganan Kegawatdaruratan Medis (ATLS / ACLS / BCLS)",
      "Farmakologi Klinis & Interpretasi Pemeriksaan Penunjang",
      "Prosedur Tindakan Medis Minor hingga Spesialistik",
    ],
    softSkills: [
      "Empati Mendalam & Komunikasi Tenang saat Menyampaikan Kabar Medis",
      "Ketelitian Tinggi & Ketenangan Mengambil Keputusan di IGD",
      "Etika Profesi dan Menjaga Kerahasiaan Pasien",
      "Semangat Belajar Seumur Hidup Mengikuti Jurnal Medis Terbaru",
    ],
    pros: [
      "Profesi mulia dengan dampak langsung menyelamatkan nyawa dan meningkatkan kualitas hidup pasien.",
      "Kebutuhan tenaga medis selalu tinggi dan dihargai secara sosial maupun finansial di seluruh dunia.",
      "Fleksibilitas jalur karier ke praktik klinis, manajemen rumah sakit, riset kesehatan, atau akademisi.",
    ],
    cons: [
      "Masa pendidikan paling panjang (minimal 6–7 tahun hingga siap praktik mandiri, plus 4–5 tahun bila mengambil spesialis).",
      "Jam kerja panjang termasuk jaga malam, akhir pekan, dan paparan risiko penyakit menular.",
      "Beban emosional serta tanggung jawab hukum medis yang sangat besar.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Pendidikan Sarjana Kedokteran (Pre-Klinik)",
        duration: "Tahun 1 – 3.5",
        summary:
          "Mempelajari anatomi, fisiologi, patologi, serta dasar ilmu penyakit di Fakultas Kedokteran terakreditasi.",
        deliverables: [
          "Lulus Sarjana Kedokteran (S.Ked)",
          "Menguasai pemeriksaan fisik dasar dan keterampilan laboratorium klinis",
          "Pengetahuan dasar komunikasi dokter-pasien",
        ],
        resources: "Fakultas Kedokteran Terakreditasi, Ikatan Senat Mahasiswa Kedokteran",
      },
      {
        stage: "Tahap 02",
        title: "Kepaniteraan Klinik (Koas) & UKMPPD",
        duration: "Tahun 4 – 5.5",
        summary:
          "Menjalani rotasi praktik langsung di berbagai departemen rumah sakit pendidikan sebelum mengikuti ujian kompetensi nasional.",
        deliverables: [
          "Lulus stase klinik (Penyakit Dalam, Bedah, Anak, Obgyn, IGD)",
          "Lulus Uji Kompetensi Mahasiswa Program Profesi Dokter (UKMPPD)",
          "Pengambilan Sumpah Dokter (gelar dr.)",
        ],
        resources: "Rumah Sakit Pendidikan, Kolegium & Kemenkes RI",
      },
      {
        stage: "Tahap 03",
        title: "Program Internship, STR & Izin Praktik (SIP)",
        duration: "Tahun 6 – 7",
        summary:
          "Menyelesaikan program pemahiran klinis 1 tahun untuk memperoleh surat izin praktik mandiri resmi.",
        deliverables: [
          "Surat Tanda Registrasi (STR) Seumur Hidup dari Kemenkes/KKI",
          "Surat Izin Praktik (SIP) melalui dinas kesehatan setempat",
          "Sertifikat kegawatdaruratan ACLS dan ATLS aktif",
        ],
        resources: "Konsil Kesehatan Indonesia, Ikatan Dokter Indonesia (IDI), Kemenkes SatuSehat SDMK",
      },
      {
        stage: "Tahap 04",
        title: "Pendidikan Spesialis (PPDS) atau Praktik Lanjutan",
        duration: "Tahun 8+",
        summary:
          "Melanjutkan spesialisasi klinis, magister administrasi rumah sakit (MARS), atau riset kesehatan masyarakat.",
        deliverables: [
          "Gelar Dokter Spesialis (Sp.) atau Magister Kesehatan",
          "Kualifikasi konsultan layanan spesialistik di rumah sakit rujukan",
          "Kontribusi aktif pada penelitian atau pengajaran klinis",
        ],
        resources: "Program Pendidikan Dokter Spesialis (PPDS), Kolegium Spesialis Nasional",
      },
    ],
  },
  {
    id: "guru",
    title: "Guru",
    shortTitle: "Guru",
    category: "Kesehatan & Edukasi",
    tagline:
      "Membimbing proses belajar siswa, merancang kurikulum pengajaran kreatif, dan membentuk karakter generasi penerus.",
    image: "/src/assets/images/prof_guru_1796029842123.jpg",
    imageAlt: "Guru sekolah tersenyum mendampingi siswa belajar di ruang kelas yang terang dan hangat",
    overview:
      "Guru adalah pendidik profesional yang merencanakan pembelajaran, membimbing siswa memahami ilmu pengetahuan, menilai perkembangan akademik dan karakter, serta berkolaborasi dengan orang tua. Di era digital, guru juga mengintegrasikan teknologi pembelajaran interaktif untuk menyesuaikan metode ajar dengan kebutuhan tiap siswa.",
    orientation: "Pemahaman Siswa, Pertumbuhan Karakter & Pembelajaran Bermakna",
    collaboration: "Kepala Sekolah, Sesama Guru Mata Pelajaran, Guru BK & Orang Tua Siswa",
    salaries: {
      entry: "Rp 3.800.000 – Rp 6.500.000 / bulan (Guru Swasta / PPPK Pemula)",
      mid: "Rp 7.000.000 – Rp 12.500.000 / bulan (Guru Tersertifikasi / Sekolah Nasional Plus)",
      senior: "Rp 14.000.000 – Rp 28.000.000 / bulan (Wakil Kepala Sekolah / Sekolah Internasional)",
      intl: "USD 3.000 – USD 6.500 / bulan (Guru Sekolah Internasional / Pengajar Luar Negeri)",
      allowances:
        "Tunjangan Profesi Guru (TPG) sebesar 1x gaji pokok setelah sertifikasi PPG, tunjangan jabatan struktural, serta cuti liburan akademik.",
    },
    education: "S1 Pendidikan (S.Pd) atau S1 Non-Kependidikan + Pendidikan Profesi Guru (PPG)",
    certifications:
      "Sertifikat Pendidik (melalui PPG Prajabatan / Dalam Jabatan) serta sertifikat bahasa Inggris (IELTS/TOEFL) untuk sekolah internasional.",
    shift: "Jam sekolah pagi–sore (Senin–Jumat), ditambah persiapan materi ajar dan koreksi tugas",
    workEnv: "Sekolah negeri/swasta, sekolah internasional, lembaga kursus, serta platform edukasi digital",
    outlook: "Kebutuhan berkelanjutan dengan pertumbuhan tinggi untuk guru STEM, Bahasa Inggris, dan Pendidikan Khusus",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Guru Pemula / Asisten Pengajar",
        duration: "0 – 2 Tahun",
        note: "Mengajar kelas sesuai modul ajar, mendampingi kegiatan siswa, dan menyusun evaluasi belajar dasar.",
      },
      {
        level: "Tingkat 02",
        role: "Guru Profesional Tersertifikasi (PPG)",
        duration: "3 – 6 Tahun",
        note: "Merancang metode pembelajaran terdiferensiasi, menjadi wali kelas, dan meraih tunjangan profesi resmi.",
      },
      {
        level: "Tingkat 03",
        role: "Koordinator Kurikulum / Wakil Kepala Sekolah",
        duration: "7 – 11 Tahun",
        note: "Mengawasi mutu pengajaran lintas kelas, membimbing guru muda, dan menyusun program akademik sekolah.",
      },
      {
        level: "Tingkat 04",
        role: "Kepala Sekolah / Konsultan Pendidikan",
        duration: "12+ Tahun",
        note: "Memimpin tata kelola sekolah secara menyeluruh, kemitraan yayasan/dinas, dan inovasi kebijakan belajar.",
      },
    ],
    tasks: [
      "Menyusun rencana pelaksanaan pembelajaran (modul ajar) yang interaktif sesuai capaian kurikulum.",
      "Mengajar di kelas dengan pendekatan variatif—diskusi, eksperimen, maupun proyek kelompok.",
      "Membuat soal evaluasi, memeriksa tugas siswa, dan memberikan umpan balik personal atas kemajuan belajar.",
      "Berkomunikasi rutin dengan orang tua mengenai perkembangan akademik, minat bakat, dan perilaku siswa.",
      "Mengikuti pelatihan guru berkelanjutan untuk memperbarui keterampilan pedagogi dan teknologi kelas.",
    ],
    hardSkills: [
      "Pedagogi & Perancangan Kurikulum (Kurikulum Merdeka / Cambridge / IB)",
      "Metode Asesmen Diagnostik, Formatif & Sumatif Siswa",
      "Penggunaan Teknologi Edukasi (LMS, Quiz Interaktif, Media Presentasi)",
      "Penguasaan Mendalam Materi Bidang Studi yang Diajarkan",
    ],
    softSkills: [
      "Kesabaran Luar Biasa & Kecerdasan Emosional Menghadapi Anak/Remaja",
      "Kemampuan Berbicara di Depan Umum yang Menarik",
      "Manajemen Kelas yang Tegas namun Hangat",
      "Kreativitas dalam Menjelaskan Konsep Sulit menjadi Mudah",
    ],
    pros: [
      "Kepuasan batin mendalam melihat siswa tumbuh berprestasi dan berkarakter baik.",
      "Jadwal kerja teratur mengikuti kalender pendidikan dengan libur semester terstruktur.",
      "Peluang karier di sekolah internasional atau pengembangan konten edukasi digital sangat menjanjikan.",
    ],
    cons: [
      "Kesenjangan kesejahteraan masih cukup terasa bagi guru honorer sebelum lolos PPPK atau sertifikasi.",
      "Beban administrasi pengajaran dan koreksi tugas kerap terbawa hingga waktu istirahat di rumah.",
      "Memerlukan energi emosional tinggi untuk menjaga fokus puluhan siswa dengan karakter berbeda.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Studi Sarjana (S1 Pendidikan / Bidang Ilmu)",
        duration: "Tahun 1 – 4",
        summary:
          "Menyelesaikan kuliah kependidikan atau bidang studi murni sambil aktif mengajar privat atau program kampus mengajar.",
        deliverables: [
          "Ijazah S1 (S.Pd atau S1 linier)",
          "Pengalaman praktik mengajar lapangan (PPL) di sekolah",
          "Portofolio modul ajar dan media belajar kreatif",
        ],
        resources: "LPTK / Universitas Pendidikan, Program Kampus Mengajar",
      },
      {
        stage: "Tahap 02",
        title: "Pendidikan Profesi Guru (PPG)",
        duration: "Tahun 4 – 5",
        summary:
          "Mengikuti program sertifikasi pendidik resmi agar memenuhi standar kompetensi guru profesional nasional.",
        deliverables: [
          "Lulus seleksi dan perkuliahan PPG Prajabatan / Dalam Jabatan",
          "Memperoleh Sertifikat Pendidik (Serdik) resmi",
          "Terdaftar aktif pada sistem Dapodik / akun GTK",
        ],
        resources: "Direktorat Jenderal GTK Kemendikdasmen, LPTK Penyelenggara PPG",
      },
      {
        stage: "Tahap 03",
        title: "Penempatan Tetap & Pengembangan Spesialisasi",
        duration: "Tahun 5 – 9",
        summary:
          "Mengajar penuh waktu sebagai ASN/PPPK atau guru tetap yayasan swasta/internasional dan meraih tunjangan profesi.",
        deliverables: [
          "Penerimaan Tunjangan Profesi Guru (TPG)",
          "Sertifikasi tambahan (misalnya Guru Penggerak atau pelatihan Cambridge/IB)",
          "Inovasi pembelajaran yang diakui di tingkat sekolah/wilayah",
        ],
        resources: "Platform Merdeka Mengajar, Asosiasi Guru Bidang Studi",
      },
      {
        stage: "Tahap 04",
        title: "Kepemimpinan Sekolah & Pengawas Pendidikan",
        duration: "Tahun 10+",
        summary:
          "Meniti jalur struktural sebagai Wakil Kepala Sekolah, Kepala Sekolah, atau Pengawas Mutu Pendidikan.",
        deliverables: [
          "Sertifikat Calon Kepala Sekolah / Gelar S2 Manajemen Pendidikan",
          "Pengelolaan akreditasi dan mutu sekolah secara menyeluruh",
          "Peran mentor bagi generasi guru baru",
        ],
        resources: "Balai Guru Penggerak, Dinas Pendidikan Daerah",
      },
    ],
  },
  {
    id: "pilot",
    title: "Pilot",
    shortTitle: "Pilot",
    category: "Layanan Publik",
    tagline:
      "Mengoperasikan pesawat terbang secara aman, mengelola navigasi udara, dan memastikan keselamatan penerbangan.",
    image: "/src/assets/images/prof_pilot_1796029841438.jpg",
    imageAlt: "Pilot komersial berseragam di kokpit pesawat modern melihat bentangan awan pagi",
    overview:
      "Pilot komersial bertanggung jawab penuh atas keselamatan ratusan penumpang, awak kabin, serta pesawat sejak tahap persiapan terbang (preflight), lepas landas, navigasi jelajah, hingga pendaratan mulus di bandara tujuan. Profesi ini menuntut ketelitian prosedur tinggi, kesehatan prima, dan kemampuan kerja sama kokpit (CRM) yang solid.",
    orientation: "Keselamatan Penerbangan Mutlak, Presisi Prosedur & Ketenangan Kokpit",
    collaboration: "Co-Pilot (First Officer), Awak Kabin, Petugas ATC, Teknisi Pesawat & Flight Dispatcher",
    salaries: {
      entry: "Rp 18.000.000 – Rp 32.000.000 / bulan (Junior First Officer)",
      mid: "Rp 38.000.000 – Rp 65.000.000 / bulan (Senior First Officer)",
      senior: "Rp 75.000.000 – Rp 140.000.000+ / bulan (Captain Penerbangan Komersial)",
      intl: "USD 8.000 – USD 18.000 / bulan (Maskapai Timur Tengah, Eropa & Asia Timur)",
      allowances:
        "Uang terbang per jam (flight pay), tunjangan penginapan hotel saat layover, asuransi kehilangan lisensi (loss of license), dan tiket keluarga.",
    },
    education: "Lulusan SMA/Sederajat yang menempuh Sekolah Penerbangan terakreditasi (STPI / Sekolah Pilot Swasta)",
    certifications:
      "PPL (Private Pilot License), CPL (Commercial Pilot License) + IR (Instrument Rating), ATPL (Airline Transport Pilot License), Type Rating, dan Medex Kelas 1.",
    shift: "Jadwal terbang bergilir (roster) mengikuti rute domestik/internasional dan aturan batas waktu terbang",
    workEnv: "Kokpit pesawat komersial/kargo, ruang briefing kru bandara, dan simulator penerbangan",
    outlook: "Kebutuhan jangka panjang terus tumbuh seiring pemulihan serta ekspansi armada penerbangan Asia Pasifik",
    careerLadder: [
      {
        level: "Tingkat 01",
        role: "Cadet / Second Officer",
        duration: "0 – 1.5 Tahun (200 – 500 Jam Terbang)",
        note: "Menyelesaikan pelatihan Type Rating pesawat jet komersial dan belajar operasional rute nyata.",
      },
      {
        level: "Tingkat 02",
        role: "First Officer (Co-Pilot)",
        duration: "2 – 6 Tahun (500 – 3.500 Jam Terbang)",
        note: "Berbagi kendali terbang, komunikasi radio ATC, dan pemantauan instrumen bersama Captain.",
      },
      {
        level: "Tingkat 03",
        role: "Captain (Pilot in Command)",
        duration: "7 – 14 Tahun (3.500+ Jam Terbang & ATPL)",
        note: "Memegang otoritas komando tertinggi di pesawat serta memutuskan seluruh aspek keselamatan penerbangan.",
      },
      {
        level: "Tingkat 04",
        role: "Instructor / Check Pilot / Chief Pilot",
        duration: "15+ Tahun",
        note: "Menguji kompetensi pilot lain di simulator, melatih kapten baru, dan menyusun standar keselamatan maskapai.",
      },
    ],
    tasks: [
      "Memeriksa laporan cuaca penerbangan, rencana rute (flight plan), serta perhitungan bahan bakar sebelum terbang.",
      "Melakukan inspeksi keliling pesawat (walk-around check) bersama teknisi dan memeriksa seluruh instrumen kokpit.",
      "Berkomunikasi aktif dengan menara pengawas lalu lintas udara (ATC) menggunakan fraseologi penerbangan standar.",
      "Mengendalikan pesawat saat lepas landas, fase jelajah, pendekatan, hingga pendaratan dalam berbagai kondisi cuaca.",
      "Menangani prosedur darurat di simulator berkala setiap 6 bulan untuk menjaga kesiapan lisensi.",
    ],
    hardSkills: [
      "Navigasi Instrumen (IFR/VFR), Meteorologi Penerbangan & Aerodinamika",
      "Pengoperasian Sistem Avionik Modern (EFIS / FMS / Autopilot)",
      "Kemampuan Bahasa Inggris Penerbangan (ICAO Aviation English Level 4+)",
      "Perhitungan Berat & Keseimbangan Pesawat (Weight & Balance)",
    ],
    softSkills: [
      "Ketenangan Ekstrem dan Pengambilan Keputusan Cepat saat Darurat",
      "Crew Resource Management (CRM) & Komunikasi Kokpit Tanpa Ego",
      "Disiplin Ketat Mengikuti Daftar Periksa (Checklist)",
      "Manajemen Istirahat dan Kebugaran Tubuh Menghadapi Jet Lag",
    ],
    pros: [
      "Kompensasi sangat tinggi sejak level First Officer hingga Captain beserta fasilitas perjalanan keluarga.",
      "Kesempatan menjelajahi berbagai kota dan negara selama bertugas.",
      "Sistem kerja terukur ketat oleh regulasi keselamatan internasional sehingga libur antar-roster terjamin.",
    ],
    cons: [
      "Biaya pendidikan sekolah penerbang awal sangat besar serta harus membiayai konversi lisensi bila diperlukan.",
      "Wajib lolos tes kesehatan medis Kelas 1 secara rutin setiap 6 bulan; gangguan kesehatan tertentu dapat menghentikan izin terbang.",
      "Sering jauh dari keluarga pada akhir pekan, hari libur nasional, dan jadwal terbang dini hari.",
    ],
    roadmap: [
      {
        stage: "Tahap 01",
        title: "Tes Kesehatan Medex Kelas 1 & Masuk Sekolah Pilot",
        duration: "Bulan 1 – 6",
        summary:
          "Memastikan kondisi mata, jantung, dan fisik lolos uji Balai Kesehatan Penerbangan sebelum mendaftar sekolah penerbangan resmi.",
        deliverables: [
          "Sertifikat Medis Kelas 1 dari Balai Kesehatan Penerbangan (Hatpen)",
          "Lulus tes bakat terbang, matematika, fisika, dan bahasa Inggris",
          "Diterima di sekolah penerbangan resmi (STPI Curug / sekolah berizin DKUPPU)",
        ],
        resources: "DKUPPU Kementerian Perhubungan, Sekolah Tinggi Penerbangan Indonesia",
      },
      {
        stage: "Tahap 02",
        title: "Meraih Lisensi PPL, CPL & Instrument Rating",
        duration: "12 – 18 Bulan Pendidikan",
        summary:
          "Menempuh kelas teori darat (ground school) dan jam terbang latih hingga memperoleh lisensi pilot komersial.",
        deliverables: [
          "Private Pilot License (PPL) & Commercial Pilot License (CPL)",
          "Instrument Rating (IR) & Multi-Engine Rating",
          "Sertifikat ICAO Aviation English minimal Level 4",
        ],
        resources: "Direktorat Kelaikudaraan dan Pengoperasian Pesawat Udara (DKUPPU)",
      },
      {
        stage: "Tahap 03",
        title: "Seleksi Maskapai & Pelatihan Type Rating",
        duration: "Tahun 2 – 4",
        summary:
          "Mengikuti rekrutmen maskapai, menjalani pelatihan khusus tipe pesawat komersial (misal Airbus A320 / Boeing 737), dan terbang sebagai First Officer.",
        deliverables: [
          "Lisensi Type Rating pesawat komersial aktif",
          "Lulus line training bersama instruktur maskapai",
          "Mengumpulkan jam terbang menuju syarat ATPL",
        ],
        resources: "Maskapai Penerbangan Nasional & Internasional, Pusat Simulator Resmi",
      },
      {
        stage: "Tahap 04",
        title: "Lisensi ATPL & Kualifikasi Captain",
        duration: "Tahun 7+",
        summary:
          "Memenuhi minimum jam terbang (umumnya 1.500–3.500+ jam sesuai kebijakan maskapai), lulus ujian ATPL penuh, dan menjalani upgrade command menjadi Captain.",
        deliverables: [
          "Airline Transport Pilot License (ATPL) aktif",
          "Lulus Command Upgrade Assessment & Simulator Check",
          "Bertugas sebagai Pilot in Command (Captain)",
        ],
        resources: "ICAO Standards, Otoritas Penerbangan Sipil (DGCA Indonesia)",
      },
    ],
  },
];
