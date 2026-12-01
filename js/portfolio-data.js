// Edit this file to update the portfolio content; script.js renders the page from this data.
window.PORTFOLIO_DATA = {
  navigation: [
    { label: "Beranda", id: "home" },
    { label: "Profil", id: "about" },
    { label: "Pendidikan", id: "education" },
    { label: "Keahlian", id: "skills" },
    { label: "Proyek", id: "projects" },
    { label: "Organisasi", id: "organization" },
    { label: "Kontak", id: "contact" }
  ],
  profile: {
    name: "Abdul Malik",
    roles: ["Mahasiswa Teknologi Informasi", "Kandidat PKL", "Web & IoT Enthusiast"],
    tagline: "Membangun Solusi Digital dengan Teknologi",
    introduction: "Mahasiswa Teknologi Informasi Universitas Annuqayah yang tertarik pada pengembangan web, IoT, dan robotika. Saat ini saya mempersiapkan diri untuk kesempatan PKL di PT Anargya Nusa Raya.",
    heroImage: "assets/images/hero-portrait.jpg",
    aboutImage: "assets/images/about-portrait.png",
    aboutImageAlt: "Abdul Malik di dalam ruangan berlatar kota",
    biography: "Saya mahasiswa semester 5 Program Studi Teknologi Informasi di Universitas Annuqayah. Minat saya meliputi pengembangan web, Internet of Things (IoT), dan robotika, yang saya eksplorasi melalui proyek-proyek pembelajaran. Saya juga aktif sebagai Wakil Sekretaris PSHT Ranting Guluk-Guluk. Saya siap belajar, berkolaborasi, dan mengembangkan pengalaman profesional melalui kesempatan PKL.",
    facts: [
      { label: "Status", value: "Mahasiswa Semester 5" },
      { label: "Program Studi", value: "Teknologi Informasi" },
      { label: "Fokus", value: "Web, IoT, dan Robotika" },
      { label: "Tujuan", value: "Praktik Kerja Lapangan (PKL)" },
      { label: "Organisasi", value: "Wakil Sekretaris PSHT" }
    ],
    tags: ["Teknologi Informasi", "Pengembangan Web", "Internet of Things", "Robotika", "Siap untuk PKL"]
  },
  education: {
    subtitle: "Latar belakang pendidikan dan fokus studi saya.",
    items: [
      {
        title: "Teknologi Informasi — Semester 5",
        image: "assets/images/formal.jpg",
        imageAlt: "Foto formal Abdul Malik",
        details: [
          { label: "Perguruan Tinggi", value: "Universitas Annuqayah, Sumenep" },
          { label: "Program Studi", value: "Teknologi Informasi" },
          { label: "Fakultas", value: "Teknik dan Transformasi Digital" }
        ]
      }
    ]
  },
  skills: {
    subtitle: "Area teknologi yang sedang saya pelajari melalui perkuliahan dan proyek.",
    items: [
      { title: "Web Development", description: "Membangun website dengan fondasi web modern.", image: "assets/images/3d-web-development.svg", imageAlt: "Ilustrasi isometrik laptop pengembangan web", tags: ["HTML", "CSS", "JavaScript", "PHP", "Website Development"] },
      { title: "IoT Development", description: "Perangkat yang saling terhubung dan dapat dipantau.", image: "assets/images/3d-iot-systems.svg", imageAlt: "Ilustrasi isometrik papan IoT dan sensor", tags: ["ESP32", "Arduino", "Internet of Things", "IoT Monitoring"] },
      { title: "Robotics", description: "Merancang dan menguji prototipe robot.", image: "assets/images/3d-robotics.svg", imageAlt: "Ilustrasi isometrik lengan robot", tags: ["Robotika", "Pengembangan prototipe", "Sistem kendali robot"] },
      { title: "Trading & Market Analysis", description: "Membaca pasar dan grafik harga.", image: "assets/images/3d-data-analysis.svg", imageAlt: "Ilustrasi isometrik analisis data dan grafik", tags: ["Crypto", "Saham", "XAUUSD"] }
    ]
  },
  projects: {
    subtitle: "Proyek pembelajaran dan eksplorasi yang menggambarkan minat teknis saya.",
    filters: [
      { label: "Semua Proyek", value: "all" },
      { label: "IoT", value: "iot" },
      { label: "Robotika", value: "robotics" },
      { label: "Analisis Data", value: "analysis" }
    ],
    items: [
      {
        title: "Robot MALIK",
        category: "iot",
        image: "assets/images/robot-malik.jpg",
        imageAlt: "Prototipe Robot MALIK berbasis ESP32",
        description: "Pengembangan robot mini berbasis ESP32 dengan konsep integrasi teknologi, sensor, kamera, dan kecerdasan buatan.",
        tags: ["ESP32", "Sensor", "Kamera", "AI"],
        link: { label: "Detail Proyek", url: "https://cvtabungberkahjaya.great-site.net/" }
      },
      {
        title: "Smart River Cleaner",
        category: "robotics",
        image: "assets/images/smart-river-cleaner.jpg",
        imageAlt: "Prototipe Smart River Cleaner",
        description: "Pengembangan prototipe sistem atau robot pembersih sungai untuk membantu mengatasi permasalahan sampah di lingkungan perairan.",
        tags: ["Prototipe", "Robotika", "Lingkungan"],
        detail: "Prototipe sistem atau robot pembersih sungai untuk membantu mengatasi sampah di lingkungan perairan."
      },
      {
        title: "Analisis Pasar Saham & Aset Digital",
        category: "analysis",
        images: [
          { src: "assets/images/investment-stocks.jpg", alt: "Tampilan terkait saham" },
          { src: "assets/images/investment-bitcoin.jpg", alt: "Tampilan terkait Bitcoin" }
        ],
        description: "Mempelajari pengembangan aset melalui saham dan Bitcoin dengan riset pasar, perencanaan, dan pengelolaan risiko.",
        tags: ["Saham", "Bitcoin", "Analisis pasar", "Manajemen risiko"],
        links: [
          { label: "Saham · Stockbit", url: "https://stockbit.com/" },
          { label: "Bitcoin · FLOQ", url: "https://floq.id/" }
        ]
      }
    ]
  },
  organization: {
    title: "Persaudaraan Setia Hati Terate (PSHT)",
    positions: ["Wakil Sekretaris", "Ranting Guluk-Guluk"],
    description: "Saya aktif dalam organisasi Persaudaraan Setia Hati Terate (PSHT) dan menjalankan tanggung jawab organisasi sebagai Wakil Sekretaris di Ranting Guluk-Guluk.",
    values: ["Kepemimpinan", "Administrasi", "Komunikasi", "Koordinasi", "Disiplin", "Tanggung jawab", "Persaudaraan", "Pengembangan karakter"],
    photos: [
      { src: "assets/images/psht-organization-1.jpe", alt: "Abdul Malik dalam kegiatan PSHT" },
      { src: "assets/images/psht-organization-2.png", alt: "Abdul Malik bersama anggota PSHT" },
      { src: "assets/images/psht-organization-3.jpe", alt: "Dokumentasi kegiatan organisasi PSHT" }
    ]
  },
  interests: [
    { title: "Entrepreneurship" },
    { title: "Technology" },
    { title: "Web Development" },
    { title: "IoT" },
    { title: "Robotics" },
    { title: "Trading" },
    { title: "Organization" },
    { title: "Self Development" }
  ],
  gallery: [
    { src: "assets/images/seminar-b.jpg", alt: "Presentasi analisis grafik" },
    { src: "assets/images/pier.jpg", alt: "Di dermaga" },
    { src: "assets/images/seminar-a.jpg", alt: "Di ruang kelas" },
    { src: "assets/images/moment-workshop.png", alt: "Analisis grafik bersama teman" },
    { src: "assets/images/desk-trading.jpg", alt: "Meja kerja" },
    { src: "assets/images/moment-abdul-malik.jpg", alt: "Momen terbaru Abdul Malik" },
    { src: "assets/images/moment-market-analysis.png", alt: "Analisis pasar dengan dua laptop" },
    { src: "assets/images/moment-night-coding.png", alt: "Bekerja dengan laptop pada malam hari" }
  ],
  contacts: [
    { type: "email", label: "Email", value: "maliktrader063@gmail.com" },
    { type: "whatsapp", label: "WhatsApp", value: "081225964103" },
    { type: "instagram", label: "Instagram", value: "4_d_3_k_54p4h" }
  ],
  footer: {
    tagline: "Mahasiswa Teknologi Informasi | Kandidat PKL",
    quote: "Belajar, membangun, dan memberi dampak melalui teknologi.",
    links: ["about", "skills", "projects", "organization", "contact"]
  }
};
