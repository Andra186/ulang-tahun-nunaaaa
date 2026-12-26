/**
 * ============================================================================
 *  KONTEN WEBSITE ULANG TAHUN — NUHAA LAYYINA AZZAHRA
 * ============================================================================
 *  Halo! Semua teks di website ini (surat Harry Potter, caption tiap foto
 *  polaroid, catatan belakang polaroid, ucapan kue ulang tahun, dan kartu
 *  saku rahasia) dikumpulkan di file ini supaya kamu gampang banget mengeditnya
 *  di VS Code tanpa perlu menyentuh kode desain atau animasi.
 *
 *  Tips:
 *  - Untuk ganti isi surat utama, langsung edit bagian `letter.paragraphs`.
 *  - Untuk ganti musik latar pakai lagu MP3 sendiri, taruh file MP3-nya di
 *    folder `assets/music/` lalu isi `audio.customTrackUrl` di bawah.
 * ============================================================================
 */

window.BIRTHDAY_CONTENT = {
  recipient: {
    fullName: "Nuhaa Layyina Azzahra",
    shortName: "Nuhaa",
    monogram: "N",
    editionLabel: "VOLUME SPECIAL · EDISI ULANG TAHUN",
    dateStamp: "SPECIAL DELIVERY · OWL POST",
  },

  // Pengaturan amplop Harry Potter di halaman pembuka
  envelope: {
    toLine: "Miss Nuhaa Layyina Azzahra",
    addressLine1: "pacarnya andra,",
    addressLine2: "yang punya hosi",
    postmarkCity: "OWL POST",
    postmarkNote: "BY ANDRA",
    sealHint: "buka ajaaa",
  },

  // ==========================================================================
  // ISI SURAT HARRY POTTER (SILAKAN GANTI DENGAN TULISAN ASLIMU NANTI)
  // ==========================================================================
  letter: {
    eyebrow: "OWL POST · PERSONAL DISPATCH",
    salutation: "Untuk Nuhaa Layyina Azzahra,",
    // Setiap string di dalam tanda kurung siku [...] akan menjadi 1 paragraf
    // dengan animasi mengetik yang halus. Kamu bebas tambah atau kurangi paragraf.
    paragraphs: [
      "Selamat ulang tahun sayangkuu, selamat sudah 20 tahunn. karena kita sekarang lagi LDR, aku kepikiran untuk buatin bebi website kecil-kecilan. semoga suka yaa hehehe.",
      "Terima kasih sudah ada dihidupku sayangg, aku sangat bersyukur bisa jatuh cinta sama kamu. mata kamu, senyum kamu, ketawa kamu, suara kamu, semuanya bikin makin cinta.",
      "Semoga di umur yang ke-20 ini, apa yang kamu inginkan tercapai, jalannya di mudahkan dan dilancarkan, selalu sehat, dan banyak doa baik lainnya dari akuu.",
    ],
    closing: "With Love,",
    signature: "Andra",
    // Ubah ke false setelah kamu selesai mengisi teks surat aslimu
    showDraftHint: false,
  },

  // Bagian pembuka Scrapbook setelah surat selesai dibaca
  hero: {
    
    title: "Nuhaa Layyina Azzahra",
    typewriterLines: [
      "Selamat ulang tahun, Sayangku.",
     
    ],
    leadNote:
      "Rekap sedikit tahun inii.",
  },

  // Kategori chapter di galeri scrapbook
  chapters: [
    { id: "all", label: "Semua Kenangan", roman: "ALL" },
    { id: "us", label: "Kita & Langit Biru", roman: "I" },
    { id: "dates", label: "Kencan & Kudapan", roman: "II" },
    { id: "wandering", label: "Langkah & Cermin", roman: "III" },
    { id: "candid", label: "Potret Favoritmu", roman: "IV" },
  ],

  // ==========================================================================
  // 27 FOTO POLAROID
  // ==========================================================================
  // Cukup edit `backNote` di tiap foto untuk mengubah catatan di bagian belakang
  // polaroid saat fotonya diklik/dibalik.
  photos: [
    {
      id: 24,
      src: "assets/photos/photo-24.jpg",
      orient: "landscape",
      chapter: "us",
      featured: true,
      caption: "Dua jaket, satu frame favorit",
      dateLabel: "FOLIO NO. 01",
      backNote:
        "salah satu photobooth favorit akuuu.",
      tape: "blue-stripe",
      tilt: -2.4,
      objectPos: "center 30%",
    },
    {
      id: 5,
      src: "assets/photos/photo-05.jpg",
      orient: "portrait",
      chapter: "us",
      featured: true,
      caption: "Di bawah langit biru & riuh panggung",
      dateLabel: "FOLIO NO. 02",
      backNote:
        "nonton Wijaya80 sama bebiiii hehe senankkk.",
      tape: "gold-dot",
      tilt: 2.1,
      objectPos: "center 35%",
    },
    {
      id: 7,
      src: "assets/photos/photo-07.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: true,
      caption: "Bunga mawar & pipi cemberut paling lucu",
      dateLabel: "FOLIO NO. 03",
      backNote:
        "BEBI CANTIK BANGETTTTTTTTTTTTTTTTTT.",
      tape: "cream-washi",
      tilt: -1.8,
      objectPos: "center 30%",
    },
    {
      id: 4,
      src: "assets/photos/photo-04.jpg",
      orient: "landscape",
      chapter: "us",
      featured: true,
      caption: "Biru lembut di sebelahku",
      dateLabel: "FOLIO NO. 04",
      backNote:
        "goes to solooooo w bebiii.",
      tape: "porcelain",
      tilt: 1.9,
      objectPos: "center 28%",
    },
    {
      id: 17,
      src: "assets/photos/photo-17.jpg",
      orient: "portrait",
      chapter: "us",
      featured: false,
      caption: "Senyum paling terang hari itu",
      dateLabel: "FOLIO NO. 05",
      backNote:
        "kamu cantik banget yah kalo nyengirrrr.",
      tape: "blue-stripe",
      tilt: -2.8,
      objectPos: "center 25%",
    },
    {
      id: 15,
      src: "assets/photos/photo-15.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Bahagia versi sederhana: burger hangat",
      dateLabel: "FOLIO NO. 06",
      backNote:
        "terimakacii sudah kenalin aku sama burgerking heheheehehehe.",
      tape: "gold-dot",
      tilt: 2.4,
      objectPos: "center 30%",
    },
    {
      id: 11,
      src: "assets/photos/photo-11.jpg",
      orient: "landscape",
      chapter: "wandering",
      featured: false,
      caption: "Rapi sekali kita malam ini",
      dateLabel: "FOLIO NO. 07",
      backNote:
        "Kondangannnnnn bersama bebiii.",
      tape: "porcelain",
      tilt: -1.6,
      objectPos: "center 25%",
    },
    {
      id: 22,
      src: "assets/photos/photo-22.jpg",
      orient: "portrait",
      chapter: "wandering",
      featured: false,
      caption: "Udara pegunungan & langkah berdua",
      dateLabel: "FOLIO NO. 08",
      backNote:
        "hiking tipis-tipis lah ya.",
      tape: "cream-washi",
      tilt: 2.6,
      objectPos: "center 32%",
    },
    {
      id: 3,
      src: "assets/photos/photo-03.jpg",
      orient: "landscape",
      chapter: "us",
      featured: false,
      caption: "Lampu kota di malam kita",
      dateLabel: "FOLIO NO. 09",
      backNote:
        "selalu senang duduk di malioboro sama bebiii.",
      tape: "blue-stripe",
      tilt: -2.1,
      objectPos: "center 25%",
    },
    {
      id: 20,
      src: "assets/photos/photo-20.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Dua es krim & siang yang manis",
      dateLabel: "FOLIO NO. 10",
      backNote:
        "es krim malioooo.",
      tape: "gold-dot",
      tilt: 1.7,
      objectPos: "center 28%",
    },
    {
      id: 2,
      src: "assets/photos/photo-02.jpg",
      orient: "portrait",
      chapter: "candid",
      featured: false,
      caption: "Nuhaa dalam versi paling manis",
      dateLabel: "FOLIO NO. 11",
      backNote:
        "foto ini nih bikin tambah cinta.",
      tape: "porcelain",
      tilt: -2.5,
      objectPos: "center 26%",
    },
    {
      id: 6,
      src: "assets/photos/photo-06.jpg",
      orient: "landscape",
      chapter: "us",
      featured: false,
      caption: "Sedekat ini, selalu",
      dateLabel: "FOLIO NO. 12",
      backNote:
        "rambut kamu baguss bangett, aku sukaaa yang kaya ginii.",
      tape: "cream-washi",
      tilt: 2.2,
      objectPos: "center 26%",
    },
    {
      id: 1,
      src: "assets/photos/photo-01.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Sore tenang & segelas minuman dingin",
      dateLabel: "FOLIO NO. 13",
      backNote:
        "Candid dikit yah bebi.",
      tape: "blue-stripe",
      tilt: -1.9,
      objectPos: "center 32%",
    },
    {
      id: 10,
      src: "assets/photos/photo-10.jpg",
      orient: "portrait",
      chapter: "wandering",
      featured: false,
      caption: "Anggun dalam balutan marun",
      dateLabel: "FOLIO NO. 14",
      backNote:
        "imut banget yah my bebi.",
      tape: "gold-dot",
      tilt: 2.0,
      objectPos: "center 24%",
    },
    {
      id: 23,
      src: "assets/photos/photo-23.jpg",
      orient: "portrait",
      chapter: "candid",
      featured: false,
      caption: "Video call edisi masker malam",
      dateLabel: "FOLIO NO. 15",
      backNote:
        "WKWKWKWKWWKWKWKKWKWKWK.",
      tape: "porcelain",
      tilt: -2.7,
      objectPos: "center 42%",
    },
    {
      id: 9,
      src: "assets/photos/photo-09.jpg",
      orient: "portrait",
      chapter: "wandering",
      featured: false,
      caption: "Cermin wajib sebelum pulang",
      dateLabel: "FOLIO NO. 16",
      backNote:
        "cantik banget dah",
      tape: "cream-washi",
      tilt: 1.8,
      objectPos: "center 35%",
    },
    {
      id: 26,
      src: "assets/photos/photo-26.jpg",
      orient: "portrait",
      chapter: "candid",
      featured: false,
      caption: "Jaket biru tua & tatapan penasaran",
      dateLabel: "FOLIO NO. 17",
      backNote:
        "soon nanti ke london pake ini yah.",
      tape: "blue-stripe",
      tilt: -2.0,
      objectPos: "center 30%",
    },
    {
      id: 13,
      src: "assets/photos/photo-13.jpg",
      orient: "landscape",
      chapter: "candid",
      featured: false,
      caption: "Obrolan malam di luar ruangan",
      dateLabel: "FOLIO NO. 18",
      backNote:
        "MAM IKAAAAANNNNNNNN.",
      tape: "gold-dot",
      tilt: 2.3,
      objectPos: "center 30%",
    },
    {
      id: 21,
      src: "assets/photos/photo-21.jpg",
      orient: "portrait",
      chapter: "wandering",
      featured: false,
      caption: "Di antara pepohonan hijau & kabut tipis",
      dateLabel: "FOLIO NO. 19",
      backNote:
        "happy banget yah mukanyah WKWKWKWKWKWK.",
      tape: "porcelain",
      tilt: -1.7,
      objectPos: "center 28%",
    },
    {
      id: 16,
      src: "assets/photos/photo-16.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Take dua — kali ini lirik kamera!",
      dateLabel: "FOLIO NO. 20",
      backNote:
        "MELETZ.",
      tape: "cream-washi",
      tilt: 2.5,
      objectPos: "center 30%",
    },
    {
      id: 12,
      src: "assets/photos/photo-12.jpg",
      orient: "portrait",
      chapter: "wandering",
      featured: false,
      caption: "Koleksi mirror selfie nomor sekian",
      dateLabel: "FOLIO NO. 21",
      backNote:
        "berapa kali bebi kita foto di uniqlo WKWKWKWWKWKWK.",
      tape: "blue-stripe",
      tilt: -2.3,
      objectPos: "center 40%",
    },
    {
      id: 14,
      src: "assets/photos/photo-14.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Pemenang hadiah jajan hari ini",
      dateLabel: "FOLIO NO. 22",
      backNote:
        "cantik mulu heran gweh",
      tape: "gold-dot",
      tilt: 1.6,
      objectPos: "center 32%",
    },
    {
      id: 25,
      src: "assets/photos/photo-25.jpg",
      orient: "landscape",
      chapter: "dates",
      featured: false,
      caption: "Sedikit candid di depan cermin",
      dateLabel: "FOLIO NO. 23",
      backNote:
        "u know i cant smile without u *pake nada lagunyah.",
      tape: "porcelain",
      tilt: -2.2,
      objectPos: "center 32%",
    },
    {
      id: 19,
      src: "assets/photos/photo-19.jpg",
      orient: "portrait",
      chapter: "wandering",
      featured: false,
      caption: "Di balik cermin bundar",
      dateLabel: "FOLIO NO. 24",
      backNote:
        "SUKA BANGET SAMA FOTO INIIII.",
      tape: "cream-washi",
      tilt: 2.1,
      objectPos: "center 35%",
    },
    {
      id: 8,
      src: "assets/photos/photo-08.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Makan malam hangat penuh cerita",
      dateLabel: "FOLIO NO. 25",
      backNote:
        "happy anniversary bebiiiii",
      tape: "blue-stripe",
      tilt: -1.8,
      objectPos: "center 46%",
      cropStory: true,
    },
    {
      id: 18,
      src: "assets/photos/photo-18.jpg",
      orient: "landscape",
      chapter: "us",
      featured: false,
      caption: "Boncengan malam berdua",
      dateLabel: "FOLIO NO. 26",
      backNote:
        "lucu yah kaya pacaran jaman covid.",
      tape: "gold-dot",
      tilt: 1.9,
      objectPos: "center 35%",
    },
    {
      id: 27,
      src: "assets/photos/photo-27.jpg",
      orient: "portrait",
      chapter: "dates",
      featured: false,
      caption: "Makan bersama & senyum hangatmu",
      dateLabel: "FOLIO NO. 27",
      backNote:
        "PAGIISOREEEEEEEEEEEEEEE.",
      tape: "blue-stripe",
      tilt: -2.1,
      objectPos: "center 42%",
    },
  ],

  // Bagian Kue Ulang Tahun Cheesecake, Kucing Hitam & Buket Mawar
  cake: {
    eyebrow: "MAKE A WISH",
    title: "Kue ulang tahun buat bebiii",
    subtitle: "Make a wish duluu, terus tiup lilinnya bareng hosi.",
    afterWishTitle: "Semoga semua doa bebi dikabulkan yaaahh",
    afterWishMessage:
      "Selamat ulang tahun sayangku cintaku manisku cantikkuuuu.",
    catLines: [
      "meow meow meow meow (nada selamat ulang tahun)!",
      "hosi mau kuenyah",
      
      
      
    ],
    bouquetTitle: "Bunga buat bebiiii",
    bouquetNotes: [
      "Mawar virtual dulu yah, yang aslinya nyusul.",
      
    ],
  },

  // 4 Kartu Saku Rahasia di bagian bawah scrapbook (bisa kamu edit bebas!)
  pocketNotes: [
    {
      tag: "NO. I",
      title: "Favorit aku",
      body: "Aku suka banget sama mata kamu sayang (walaupun udh berkali-kali aku bilang, tapi emang bener), aku suka senyum kamu, aku suka cara kamu ngomong ke aku, aku suka semuanya dari kamu, selalu kaya gitu yah sama aku.",
    },
    {
      tag: "NO. II",
      title: "Aku disini, sayang.",
      body: "Kalo hari kamu lagi berat, lagi cape, lagi banyak pikiran, aku disini sayang buat kamu, aku dengerin, aku temenin, dan peluk.",
    },
    {
      tag: "NO. III",
      title: "Harapan di Usia Barumu",
      body: "Semoga apa yang di inginkan bebi tercapai, sehat selalu, bahagia selalu, dan sama aku terus hehehe.",
    },
    {
      tag: "NO. IV",
      title: "Aku Sayang Kamu",
      body: "Aku pengen selalu ada di samping kamu, sayang. Aku sayang kamu, Nuhaa Layyina Azzahra.",
    },
  ],

  // Pengaturan Playlist Spotify ("Nunaa")
  playlist: {
    eyebrow: "SOUNDTRACK",
    title: "Playlist untuk Nunaa",
    subtitle: "Putar lagunya sambil lanjut scroll ke bawah.",
    note: "Lagu-lagu yang selalu bikin keinget kamu.",
    spotifyUrl:
      "https://open.spotify.com/playlist/0TWr9FWCRPWeUZ6S5J5DZ5?si=ynr2SFtWSF6bfNEkfVANsg",
    embedUrl:
      "https://open.spotify.com/embed/playlist/0TWr9FWCRPWeUZ6S5J5DZ5?utm_source=generator&theme=0",
    coverImage: "assets/photos/photo-24.jpg",
  },

  // Pengaturan Musik Latar (Opsional: isi path MP3 lokal jika ingin lagu sendiri)
  audio: {
    // Contoh jika nanti kamu taruh lagu di folder assets: "assets/lagu-kita.mp3"
    // Jika dibiarkan kosong "", website akan memainkan melodi kotak musik lembut buatan otomatis.
    customTrackUrl: "",
    trackLabel: "Celestial Music Box",
  },
};
