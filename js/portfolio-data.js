// Edit this file to update the portfolio content; script.js renders the page from this data.
window.PORTFOLIO_DATA = {
  navigation: [
    { label: "Home", id: "home" },
    { label: "About Me", id: "about" },
    { label: "Education", id: "education" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Organization", id: "organization" },
    { label: "Contact", id: "contact" }
  ],
  profile: {
    name: "Abdul Malik",
    roles: ["Student", "Young Entrepreneur", "Technology Enthusiast"],
    tagline: "Think Big. Build Smart. Create Opportunities.",
    introduction: "Mahasiswa, pebisnis muda, dan penggemar teknologi yang memiliki semangat untuk terus belajar, berinovasi, dan membangun peluang.",
    heroImage: "assets/images/hero-portrait.jpg",
    aboutImage: "assets/images/about-portrait.png",
    aboutImageAlt: "Abdul Malik di dalam ruangan berlatar kota",
    biography: "Saya adalah mahasiswa semester 5 Universitas Annuqayah yang memiliki ketertarikan besar dalam dunia bisnis, teknologi, dan inovasi. Selain menjalani pendidikan, saya juga mengembangkan wawasan kewirausahaan dan membangun peluang usaha. Saya memiliki minat dalam pengembangan website, Internet of Things (IoT), robotika, serta trading dan analisis pasar. Di luar dunia akademik dan bisnis, saya aktif dalam organisasi Persaudaraan Setia Hati Terate (PSHT) sebagai Wakil Sekretaris Ranting Guluk-Guluk. Saya senang mempelajari hal baru, mengembangkan ide kreatif, membangun relasi, dan menciptakan peluang.",
    facts: [
      { label: "Nama", value: "Abdul Malik" },
      { label: "Umur", value: "21 Tahun" },
      { label: "Status", value: "Mahasiswa Semester 5" },
      { label: "Bidang", value: "Business & Technology" },
      { label: "Organisasi", value: "PSHT" },
      { label: "Minat", value: "Entrepreneurship, Programming, IoT, Robotics, Trading" }
    ],
    tags: ["Student", "Young Entrepreneur", "Technology Enthusiast", "Aspiring Web Developer", "Active Organization Member"]
  },
  education: {
    subtitle: "Perjalanan pendidikan saya saat ini.",
    items: [
      {
        title: "Mahasiswa Semester 5",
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
    subtitle: "Bidang yang sedang saya pelajari dan kembangkan.",
    items: [
      { title: "Web Development", icon: "💻", description: "Membangun website dengan fondasi web modern.", image: "assets/images/skill-web-development.jpg", accent: "#f3263b", tags: ["HTML", "CSS", "JavaScript", "PHP", "Website Development"] },
      { title: "IoT Development", icon: "📡", description: "Perangkat yang saling terhubung dan dapat dipantau.", image: "assets/images/skill-iot-development.jpg", accent: "#078aff", tags: ["ESP32", "Arduino", "Internet of Things", "IoT Monitoring"] },
      { title: "Robotics", icon: "🤖", description: "Merancang dan menguji prototipe robot.", image: "assets/images/skill-robotics.jpg", accent: "#18d84b", tags: ["Robotika", "Pengembangan prototipe", "Sistem kendali robot"] },
      { title: "Trading & Market Analysis", icon: "📈", description: "Membaca pasar dan grafik harga.", image: "assets/images/skill-trading-analysis.jpg", accent: "#f5a400", tags: ["Crypto", "Saham", "XAUUSD"] }
    ]
  },
  projects: {
    subtitle: "Tiga proyek teknologi yang saya kembangkan.",
    items: [
      {
        title: "Robot MALIK",
        icon: "🤖",
        image: "assets/images/robot-malik.jpg",
        description: "Pengembangan robot mini berbasis ESP32 dengan konsep integrasi teknologi, sensor, kamera, dan kecerdasan buatan.",
        tags: ["ESP32", "Sensor", "Kamera", "AI"],
        link: { label: "Detail Proyek", url: "https://cvtabungberkahjaya.great-site.net/" }
      },
      {
        title: "Smart River Cleaner",
        icon: "🌊",
        image: "assets/images/smart-river-cleaner.jpg",
        description: "Pengembangan prototipe sistem atau robot pembersih sungai untuk membantu mengatasi permasalahan sampah di lingkungan perairan.",
        tags: ["Prototipe", "Robotika", "Lingkungan"],
        detail: "Prototipe sistem atau robot pembersih sungai untuk membantu mengatasi sampah di lingkungan perairan."
      },
      {
        title: "Investasi Saham & Bitcoin",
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
    { title: "Entrepreneurship", image: "assets/images/interest-entrepreneurship.svg" },
    { title: "Technology", image: "assets/images/interest-technology.svg" },
    { title: "Web Development", image: "assets/images/interest-web-development.svg" },
    { title: "IoT", image: "assets/images/interest-iot.svg" },
    { title: "Robotics", image: "assets/images/interest-robotics.svg" },
    { title: "Trading", image: "assets/images/interest-trading.svg" },
    { title: "Organization", image: "assets/images/interest-organization.svg" },
    { title: "Self Development", image: "assets/images/interest-self-development.svg" }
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
    { type: "email", label: "Email", value: "maliktrader063@gmail.com", icon: "✉" },
    { type: "whatsapp", label: "WhatsApp", value: "081225964103", icon: "◉" },
    { type: "instagram", label: "Instagram", value: "4_d_3_k_54p4h", icon: "◎" }
  ],
  footer: {
    tagline: "Student | Young Entrepreneur | Technology Enthusiast",
    quote: "Building Business, Exploring Technology, Creating Opportunities.",
    links: ["about", "skills", "projects", "organization", "contact"]
  }
};
