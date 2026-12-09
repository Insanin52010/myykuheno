/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
/*
  DATA PORTOFOLIO — Insanin Kamilia An Nisaa
  Semua isi & alamat gambar diatur di berkas ini.
*/
window.DATA = {
  // ---------- Identitas ----------
  nama: "Insanin Kamilia An Nisaa",
  namaPanggilan: "Insanin",
  namaRaksasa: "Portofolio",
  kota: "Singosari — Malang, Jawa Timur",
  logo: "img/sekolah/logo-smk.jpg",
  foto: "img/foto-profill.jpg",
  fotoAlt: "Potret Insanin Kamilia An Nisaa",
  og: "img/foto-profill.jpg",

  // ---------- Detail Data Pribadi ----------
  dataPribadi: [
    { label: "Tempat / Tanggal Lahir", nilai: "Malang, 20 Mei 2010" },
    { label: "Jenis Kelamin", nilai: "Perempuan" },
    { label: "Status", nilai: "Pelajar" },
    { label: "Kewarganegaraan", nilai: "Indonesia" }
  ],

  // ---------- Kemampuan Bahasa ----------
  judulBahasa: "Kemampuan {bahasa}",
  ketBahasa: "Bahasa yang saya kuasai sehari-hari maupun yang sedang aktif saya pelajari.",
  bahasa: [
    { nama: "Bahasa Indonesia", persen: 95, ket: "Bahasa ibu" },
    { nama: "Bahasa Inggris", persen: 63, ket: "Menengah" },
    { nama: "Filipina (Tagalog)", persen: 15, ket: "Masih belajar" },
    { nama: "Filipina (Iloilo / Hiligaynon)", persen: 7, ket: "Dasar / Pengenalan" },
    { nama: "Filipina (Cebu)", persen: 2, ket: "Dasar / Pengenalan" }
  ],

  // ---------- Hobi ----------
  judulHobi: "Hobi & {minat pribadi}",
  hobi: [
    { nama: "Bermain Basket", ikon: "bintang" },
    { nama: "Mendengarkan Musik", ikon: "megafon" },
    { nama: "Menonton Film", ikon: "laptop" },
    { nama: "Belajar AI", ikon: "labu" },
    { nama: "Belajar Bahasa Filipina", ikon: "globe" }
  ],

  // ---------- Hero ----------
  sapaan: "Halo, saya Insanin",
  peran: "Siswi PPLG / RPL & {kreator proyek AI}",
  lencana: { objek: "img/objek/medal.webp", teks: "Gemini Certified Student & 20 Besar Olimpiade PMR VI · Kelas 11 PPLG/RPL" },
  pil: ["Siswi Kelas 11 PPLG / RPL — SMKN 5 Malang", "Gemini Certified Student (K12) & 20 Besar Olimpiade PMR VI"],
  latar: "Menempuh pendidikan kejuruan jurusan {PPLG / RPL} di {SMKN 5 Malang} dengan fokus pengembangan web (localhost & Vercel), aplikasi mobile ({FlutLab.io & GitHub Actions}), basis data phpMyAdmin, dan eksplorasi {Mapil AI}.",
  lead: "Saya mempelajari pemrograman web, aplikasi mobile Flutter, dan database secara praktik dari kelas 10 hingga kelas 11, aktif berorganisasi sebagai Sekretaris 1 di PMR Wira SMKN 5 Malang, meraih sertifikasi Google for Education, dan membangun berbagai proyek digital.",
  email: "insaninkamiliaannisaa@gmail.com",
  sosial: [
    { nama: "Email", url: "mailto:insaninkamiliaannisaa@gmail.com", ikon: "email" },
    { nama: "GitHub", url: "https://github.com/Insanin52010", ikon: "github" },
    { nama: "Instagram", url: "https://www.instagram.com/myykuheno?bqrl=MTlqbTh5cXltZmo2bg==", ikon: "instagram" },
    { nama: "YouTube", url: "https://www.youtube.com/@xyzdhja", ikon: "youtube" }
  ],

  // ---------- Kontak Bawah (Di bawah Komentar Pengunjung) ----------
  kontakBawah: [
    {
      label: "Email",
      nilai: "insaninkamiliaannisaa@gmail.com",
      url: "mailto:insaninkamiliaannisaa@gmail.com",
      ikon: "email"
    },
    {
      label: "Instagram",
      nilai: "@myykuheno",
      url: "https://www.instagram.com/myykuheno?bqrl=MTlqbTh5cXltZmo2bg==",
      ikon: "instagram"
    }
  ],

  // ---------- Marquee "Perjalanan Sekolah & Teknologi" ----------
  judulKlien: "Sekolah & teknologi yang saya pelajari",
  klien: [
    { nama: "SMKN 5 Malang (PPLG / RPL)", logo: "img/sekolah/logo-smk.jpg" },
    { nama: "Google for Education · Gemini Certified", logo: "img/sertifikat-gemini.jpeg" },
    { nama: "20 Besar Kota Malang · Olimpiade PMR VI", logo: "img/sertifikat-opon.jpeg" },
    { nama: "Organisasi & Kepalangmerahan PMR Wira", logo: "img/sertifikat-pmr.png" },
    { nama: "MTs Almaarif 02 Singosari", logo: "img/sekolah/logo-mts.jpg" },
    { nama: "SDN Langlang Singosari Malang", logo: "img/sekolah/logo-sd.jpg" },
    { nama: "FlutLab.io · Flutter Mobile · GitHub Actions", logo: "img/objek/laptop.webp" },
    { nama: "HTML · CSS · JavaScript · PHP", logo: "img/objek/dna.webp" },
    { nama: "phpMyAdmin (MySQL) · CRUD · Vercel", logo: "img/objek/cylinder.webp" }
  ],

  // ---------- Pernyataan ----------
  pernyataan: {
    sapa: "Kenapa pemrograman & AI?",
    teks: "Dari praktik coding dasar di localhost, membangun aplikasi mobile di FlutLab.io dengan GitHub Actions, mengelola database MySQL, hingga mendeploy web ke Vercel dan berkarya lewat Mapil AI — semua dimulai dari rasa ingin tahu dan berani mencoba.",
    kiri: [
      { ikon: "laptop", teks: "FlutLab.io, Flutter & GitHub Actions" },
      { ikon: "dokumen", teks: "HTML, CSS, JS, PHP & CRUD" },
      { ikon: "grafik", teks: "phpMyAdmin, Python & Node.js" }
    ],
    kanan: [
      { ikon: "bintang", teks: "Gemini Certified Student (K12)" },
      { ikon: "megafon", teks: "Mapil AI (Gemini, Flow, Suno)" },
      { ikon: "tim", teks: "Sekretaris 1 PMR Wira SMKN 5 Malang" }
    ]
  },

  // ---------- Pengalaman Berorganisasi (Di atas Prestasi & Sertifikat) ----------
  judulOrganisasi: "Pengalaman {berorganisasi & kegiatan PMR}",
  ketOrganisasi: "Klik pada setiap kartu pengalaman organisasi untuk melihat pop-up detail lengkap, dokumentasi, sertifikat, maupun lokasi Google Maps.",
  jabatanOrganisasi: [
    {
      status: "Jabatan Saat Ini",
      jabatan: "Sekretaris 1 — Ekstrakurikuler PMR Wira",
      tempat: "SMK Negeri 5 Malang",
      tugas: "Bertanggung jawab membawa dan mencetak (menge-print) daftar absensi kegiatan ekstrakurikuler PMR secara rutin, serta pernah membantu rekan mengetik proposal pengajuan anggaran dana kegiatan ke pihak sekolah."
    },
    {
      status: "Riwayat Kepengurusan",
      jabatan: "Ketua PMR",
      tempat: "Palang Merah Remaja (PMR)",
      tugas: "Pernah dipercaya menjabat sebagai Ketua PMR yang mengoordinasikan jalannya kegiatan kepalangmerahan, pembagian tugas anggota, serta komunikasi internal organisasi."
    }
  ],
  organisasi: [
    {
      urutan: "01 · Pertemuan Rutin #1",
      waktu: "21 Desember 2025",
      judul: "Pertemuan Rutin Bulanan ke-1 (Di Luar Sekolah)",
      tempat: "Ijen Kopitiam",
      alamat: "Jl. Besar Ijen No.90-92, Oro-oro Dowo, Kec. Klojen, Kota Malang, Jawa Timur 65119",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ijen+Kopitiam+Jl.+Besar+Ijen+No.90-92+Kota+Malang",
      kehadiranFasilitator: "Fasilitator Hadir",
      foto: "img/pertemuan1.jpeg",
      deskripsi: "Pertemuan rutin pertama di luar sekolah bersama fasilitator. Agenda pertemuan membahas sesi tanya jawab kepada setiap divisi oleh Ketua Umum (Ketum), penjaringan kandidat/kontingen yang akan mengikuti lomba OPON VI, dilanjutkan sesi foto bersama serta berbincang santai sebelum pulang."
    },
    {
      urutan: "02 · Kompetisi Nasional & Sertifikat",
      waktu: "Sabtu, 31 Januari 2026 · Pagi Hari",
      judul: "Lomba Olimpiade PMR Online VI (OPON VI) — 20 Besar Kota Malang",
      tempat: "Kontingen PMR Wira SMKN 5 Malang",
      alamat: "SMK Negeri 5 Malang · No. Sertifikat: 2330/TAPRESNESIA.OPON6/11/2026",
      mapsUrl: "",
      verifikasiUrl: "https://serdig.id/opon6/?filter_13=SMKN+5+MALANG&gv_search=&mode=any#gv-view-5993-1",
      verifikasiLabel: "Cek Data Resmi SerDig.id",
      kehadiranFasilitator: "3 Anggota Kontingen · 20 Besar",
      galeri: [
        {
          src: "img/opon6.jpeg",
          judulSlide: "Dokumentasi Lomba OPON VI (Sabtu Pagi)",
          ketSlide: "Pelaksanaan lomba Olimpiade PMR Online VI se-Indonesia pada Sabtu pagi bersama kontingen PMR SMKN 5 Malang (Almira Zahra Ayudinata, Insanin Kamilia An Nisaa, dan Naffa Verlita Nagita Zelfa)."
        },
        {
          src: "img/sertifikat-opon.jpeg",
          contain: true,
          judulSlide: "Sertifikat Resmi 20 Besar Tingkat Kota Malang",
          ketSlide: "Sertifikat penghargaan peringkat 20 Besar Tingkat Kota Malang jenjang PMR Wira (No. 2330/TAPRESNESIA.OPON6/11/2026) oleh PT Talenta Prestasi Indonesia & PMI Provinsi Jawa Timur."
        }
      ],
      deskripsi: "Mengikuti perlombaan Olimpiade PMR Online VI (OPON VI) se-Indonesia pada Sabtu pagi, 31 Januari 2026. Kontingen dari PMR SMKN 5 Malang terdiri dari 3 siswi: Almira Zahra Ayudinata, Insanin Kamilia An Nisaa, dan Naffa Verlita Nagita Zelfa, serta berhasil meraih peringkat 20 Besar Tingkat Kota Malang."
    },
    {
      urutan: "03 · Pertemuan Rutin #2",
      waktu: "Sabtu, 31 Januari 2026 · Sore Hari",
      judul: "Pertemuan Rutin Bulanan ke-2 (Di Luar Sekolah)",
      tempat: "The Weekend Cafe & Workspace (Tegalgondo)",
      alamat: "Jl. Raya Tegalgondo No.221A, Wunutsari, Tegalgondo, Kec. Karang Ploso, Kabupaten Malang, Jawa Timur 65152",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Weekend+Cafe+%26+Workspace+Jl.+Raya+Tegalgondo+No.221A+Malang",
      kehadiranFasilitator: "Fasilitator Tidak Hadir",
      foto: "",
      catatanFoto: "Dokumentasi foto bersama pada pertemuan ke-2 ini tidak tersimpan di arsip pribadi.",
      deskripsi: "Dilaksanakan pada sore hari setelah mengikuti lomba OPON VI di pagi harinya. Pertemuan berlangsung santai sembari ngopi bersama dan membahas hal-hal ringan seputar kegiatan anggota."
    },
    {
      urutan: "04 · Rapat Persiapan",
      waktu: "Beberapa Minggu Sebelum MPLS (Sepulang Sekolah)",
      judul: "Pertemuan Pembahasan Demo Ekstrakurikuler PMR",
      tempat: "Kantin Sekolah — SMK Negeri 5 Malang",
      alamat: "3JCM+7QG, Jl. Terusan Ikan Piranha Atas No.50, Tunjungsekar, Kec. Lowokwaru, Kota Malang, Jawa Timur 65142",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=3JCM%2B7QG+SMK+Negeri+5+Malang+Jl.+Terusan+Ikan+Piranha+Atas+No.50",
      kehadiranFasilitator: "Rapat Internal Tim Demo",
      foto: "",
      catatanFoto: "Rapat koordinasi sepulang sekolah di area kantin SMKN 5 Malang.",
      deskripsi: "Pertemuan koordinasi sepulang sekolah beberapa minggu sebelum pelaksanaan MPLS. Agenda utama membahas penentuan pemeran demo ekstrakurikuler PMR, penyusunan alur pertunjukan demo, serta pembagian peran masing-masing anggota."
    },
    {
      urutan: "05 · Tugas Jaga MPLS",
      waktu: "16 Juli 2026",
      judul: "Jaga Medis & Pengawasan Kegiatan PBB MPLS",
      tempat: "Lapangan Tunjungsekar",
      alamat: "Jl. Ikan Tombro Sel. II, Tunjungsekar, Kec. Lowokwaru, Kota Malang, Jawa Timur 65142",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lapangan+Tunjungsekar+Jl.+Ikan+Tombro+Sel.+II+Kota+Malang",
      kehadiranFasilitator: "Tim Jaga (6 Anggota PMR)",
      galeri: [
        {
          src: "img/jaga mpls1.jpeg",
          judulSlide: "Slide 1 · Tim Jaga Medis PMR di Lapangan",
          ketSlide: "Bersama rekan tim PMR yang bertugas siaga medis selama kegiatan PBB MPLS berlangsung."
        },
        {
          src: "img/jaga mpls.jpeg",
          judulSlide: "Slide 2 · Suasana Barisan Peserta PBB MPLS",
          ketSlide: "Peserta PBB terdiri dari murid baru serta siswa/siswi kelas 11 yang memiliki poin pelanggaran tinggi maupun yang jarang/tidak pernah mengikuti ekstrakurikuler wajib Pramuka saat kelas 10."
        }
      ],
      deskripsi: "Pada tanggal 16 Juli 2026, saya bersama 5 teman anggota PMR bertugas jaga medis di Lapangan Tunjungsekar pada kegiatan PBB MPLS. Peserta PBB tidak hanya diikuti oleh murid baru, tetapi juga siswa/siswi kelas 11 yang memiliki poin pelanggaran tinggi serta yang jarang atau tidak pernah mengikuti ekstrakurikuler wajib Pramuka di kelas 10."
    },
    {
      urutan: "06 · Demo Ekstrakurikuler",
      waktu: "17 Juli 2026",
      judul: "Demo Ekstrakurikuler PMR Wira (MPLS)",
      tempat: "SMK Negeri 5 Malang",
      alamat: "Jl. Terusan Ikan Piranha Atas No.50, Tunjungsekar, Kec. Lowokwaru, Kota Malang, Jawa Timur 65142",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=SMK+Negeri+5+Malang+Jl.+Terusan+Ikan+Piranha+Atas+No.50+Kota+Malang",
      kehadiranFasilitator: "10–11 Pemeran Tim Demo",
      galeri: [
        {
          src: "img/demos.jpeg",
          judulSlide: "Slide 1 · Penanganan Patah Tulang Tangan Kanan",
          ketSlide: "Saya berperan sebagai salah satu tim medis yang memberikan pertolongan pertama pembidaian pada korban patah tulang di tangan sebelah kanan."
        },
        {
          src: "img/demos1.JPG",
          judulSlide: "Slide 2 · Arahan & Nasihat Guru",
          ketSlide: "Momen guru memberikan nasihat dan arahan kepada para siswa/siswi di sela kegiatan."
        },
        {
          src: "img/demos2.JPG",
          judulSlide: "Slide 3 · Penanganan Pendarahan di Kepala",
          ketSlide: "Simulasi pertolongan pertama oleh tim medis PMR pada korban yang mengalami pendarahan di bagian kepala."
        },
        {
          src: "img/demos3.JPG",
          judulSlide: "Slide 4 · Aksi Full Team Demo PMR",
          ketSlide: "Penampilan seluruh pemeran demo ekstrakurikuler PMR (sekitar 10–11 anggota) di hadapan peserta MPLS."
        },
        {
          src: "img/demos4.JPG",
          judulSlide: "Slide 5 · Penutup Full Team",
          ketSlide: "Seluruh anggota tim demo PMR Wira memberikan salam penghormatan sebagai penutup pertunjukan."
        }
      ],
      deskripsi: "Kegiatan demo ekstrakurikuler PMR Wira dilaksanakan pada tanggal 17 Juli 2026 dengan jumlah pemeran sekitar 10–11 anggota. Dalam penampilan ini saya berperan sebagai salah satu tim medis yang menangani korban patah tulang di tangan sebelah kanan."
    },
    {
      urutan: "07 · Orientasi PMR WIRA VOHI5MA",
      waktu: "19-20 September 2026",
      judul: "Orientsi PMR WIRA SMKN 5 Malang",
      tempat: "SMKN 5 Malang",
      alamat: "Jl. Terusan Ikan Piranha Atas No.50, Tunjungsekar, Kec. Lowokwaru, Kota Malang, Jawa Timur 65142",
      mapsUrl: "https://maps.app.goo.gl/1voABYoy6xBqn4iX8",
      kehadiranFasilitator: "Orientasi PMR WIRA",
      galeri: [
        {
          src: "img/orientasi.jpg",
          judulSlide: "Slide 1 · Hari ke-1 Orientasi PMR WIRA",
          ketSlide: "Setelah apel pagi, panitia melakukan sesi foto bersama."
        },
        {
          src: "img/orientasi1.jpg",
          judulSlide: "Slide 2 · Sesi foto panitia orientasi",
          ketSlide: "Setelah apel pagi, panitia melakukan sesi foto bersama."
                },
        {
          src: "img/orientasi3.jpg",
          judulSlide: "Slide 3 · Hari ke-2 Orientasi PMR WIRA",
          ketSlide: "Pada Hari ke-2 pengurus PMR WIRA angkatan 24-25 datang ke sekolah untuk mengikuti kegiatan orientasi. Panitia dan Pengurus angkatan 24-25 melalkukan sesi potret bersama."
                },
        {
          src: "img/orientasi4.jpg",
          judulSlide: "Slide 4 · Setelah kegiatan pengukuhan/pelantikan",
          ketSlide: "Setelah kegiatan pengukuhankita melakukan sesi potret bersama (peserta, panitia, pengurus angkatan 24-25)."
                },
        {
          src: "img/orientasi5.jpg",
          judulSlide: "Slide 5 · Apel penutupan kegiatan orientasi",
          ketSlide: "Setelah kegiatan pengukuhan, peserta dan panitia ganti baju. setelah ganti baju kita melaksanakan apel penutupan, sebagai penghujung acara ini. Serta penyematan syal kepada anggota baru PMR WIRA SMKN 5 Malang."
                  },
        {
          src: "img/orientasi6.jpg",
          judulSlide: "Slide 6 · Sesi foto bersama setelah apel penutupan",
          ketSlide: "Setelah apel penutupan, seluruh peserta, panitia, pengurus 24 - 25, pemateri, dan fasilitator melakukan sesi foto bersama."
                },
      ],
      deskripsi: "Pada tanggal 19-20 September 2026, PMR WIRA SMK Negeri 5 Malang mengadakan kegiatan orientasi.Kegiatan ini dilaksanakan di SMK Negeri 5 Malang, peserta orientasi adalah kelas 10 dan 11. panitia kegiatan ini adalah pengurus PMR WIRA SMK Negeri 5 Malang."
    },
  ],

  // ---------- Prestasi & Sertifikat ----------
  judulPrestasi: "Prestasi & {sertifikat resmi}",
  ketPrestasi: "Sertifikasi kompetensi AI, prestasi olimpiade, dan sertifikat kepalangmerahan PMR yang saya raih selama bersekolah di SMKN 5 Malang. Klik gambar atau tombol Preview untuk memperbesar.",
  prestasi: [
    {
      peringkat: "Sertifikasi Resmi Google for Education",
      judul: "Gemini Certified Student (K12)",
      kategori: "Google AI in Education · Kompetensi Dasar Kecerdasan Buatan",
      penyelenggara: "Google for Education",
      tanggal: "2026",
      nomor: "Kualifikasi K12 · Google AI",
      foto: "img/sertifikat-gemini.jpeg",
      objek: "img/objek/medal.webp",
      bisaPreview: true,
      catatan: "Sertifikat kualifikasi resmi dari Google for Education yang membuktikan pemahaman pengetahuan, keterampilan, dan kompetensi dasar dalam memanfaatkan Google AI di bidang pendidikan secara bertanggung jawab dan efektif."
    },
    {
      peringkat: "20 Besar Tingkat Kota Malang",
      judul: "Olimpiade PMR Online VI se-Indonesia Tahun 2026 (OPON VI)",
      kategori: "Jenjang PMR Wira · Palang Merah Remaja",
      penyelenggara: "PT Talenta Prestasi Indonesia (TAPRESNESIA) & PMI Provinsi Jawa Timur",
      tanggal: "7 Februari 2026",
      nomor: "No. Sertifikat: 2330/TAPRESNESIA.OPON6/11/2026",
      foto: "img/sertifikat-opon.jpeg",
      objek: "img/objek/medal.webp",
      bisaPreview: true,
      verifikasiUrl: "https://serdig.id/opon6/?filter_13=SMKN+5+MALANG&gv_search=&mode=any#gv-view-5993-1",
      catatan: "Meraih peringkat 20 Besar Tingkat Kota Malang mewakili SMKN 5 Malang dalam ajang Olimpiade PMR Online VI se-Indonesia Tahun 2026 (OPON VI) jenjang PMR Wira."
    },
    {
      peringkat: "Sertifikat Palang Merah Remaja (PMR)",
      judul: "Sertifikat Kegiatan & Kompetensi PMR Wira",
      kategori: "Ekstrakurikuler PMR · SMK Negeri 5 Malang",
      penyelenggara: "Palang Merah Remaja (PMR) Wira SMKN 5 Malang",
      tanggal: "2026",
      nomor: "Jenjang PMR Wira",
      foto: "img/sertifikat-pmr.png",
      objek: "img/objek/medal.webp",
      bisaPreview: true,
      catatan: "Sertifikat penghargaan dan partisipasi aktif dalam kegiatan kepalangmerahan, pertolongan pertama, serta pembinaan karakter kemanusiaan di Palang Merah Remaja (PMR) Wira SMKN 5 Malang."
    }
  ],

  // ---------- Riwayat Pendidikan ----------
  judulSekolah: "Jejak {pendidikan & lokasi sekolah}",
  ketSekolah: "Klik tombol Google Maps pada tiap kartu untuk melihat alamat dan rute langsung ke sekolah saya.",
  sekolah: [
    {
      jenjang: "Sekolah Menengah Kejuruan (Sekarang — Kelas 11)",
      nama: "SMK Negeri 5 Malang",
      jurusan: "Jurusan PPLG / RPL (Pengembangan Perangkat Lunak dan Gim)",
      tahun: "Kelas 10 – Kelas 11 (Aktif)",
      alamat: "Jl. Terusan Ikan Piranha Atas No. 50, Tunjungsekar, Kec. Lowokwaru, Kota Malang, Jawa Timur 65142",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=SMK+Negeri+5+Malang+Jl.+Terusan+Ikan+Piranha+Atas+No.50+Kota+Malang",
      logo: "img/sekolah/logo-smk.jpg",
      foto: "img/sekolah/foto-smk.jpg",
      catatan: "Mempelajari HTML, CSS, JS, FlutLab.io (Flutter), GitHub Actions, Python, Node.js, GitHub, phpMyAdmin (MySQL), CRUD, PHP, memilih Mapil AI, serta menjabat sebagai Sekretaris 1 di organisasi PMR Wira SMKN 5 Malang."
    },
    {
      jenjang: "Madrasah Tsanawiyah (MTs)",
      nama: "MTs Almaarif 02 Singosari",
      jurusan: "Pendidikan Menengah Pertama",
      tahun: "Lulus",
      alamat: "Jl. Sidomulyo No. 98, Pagentan, Kec. Singosari, Kabupaten Malang, Jawa Timur 65153",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=MTs+Almaarif+02+Singosari+Jl.+Sidomulyo+No.98+Singosari+Malang",
      logo: "img/sekolah/logo-mts.jpg",
      foto: "img/sekolah/foto-mts.jpg",
      catatan: "Menyelesaikan pendidikan tingkat MTs di Singosari, Kabupaten Malang sebelum melanjutkan ke SMKN 5 Malang."
    },
    {
      jenjang: "Sekolah Dasar (SD)",
      nama: "SDN Langlang Singosari Malang",
      jurusan: "Pendidikan Dasar",
      tahun: "Lulus",
      alamat: "Jl. Raya Langlang, Langlang III, Desa Langlang, Kec. Singosari, Kabupaten Malang, Jawa Timur 65153",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=SD+Negeri+Langlang+Jalan+Raya+Langlang+Singosari+Malang",
      logo: "img/sekolah/logo-sd.jpg",
      foto: "img/sekolah/foto-sd.jpg",
      catatan: "Menempuh pendidikan dasar di SDN Langlang, Kecamatan Singosari, Kabupaten Malang."
    }
  ],

  // ---------- Keahlian & Bahasa Pemrograman ----------
  judulSkill: "Bahasa pemrograman & {perangkat yang dipelajari}",
  ketSkill: "Materi yang sudah saya pelajari dan praktikkan selama bersekolah di SMKN 5 Malang.",
  skill: [
    { nama: "FlutLab.io & Flutter Mobile", kategori: "Mobile App", persen: 82, level: "Mahir / Praktik", foto: "img/skill/github-vercel.svg", ket: "Membangun antarmuka aplikasi Android menggunakan FlutLab.io, terhubung ke GitHub, dan build otomatis via GitHub Actions." },
    { nama: "HTML & CSS", kategori: "Frontend Web", persen: 80, level: "Mahir / Menengah", foto: "img/skill/html-css.svg", ket: "Menyusun struktur halaman web semantik dan tata letak responsif." },
    { nama: "JavaScript (JS)", kategori: "Interaktivitas", persen: 65, level: "Menengah", foto: "img/skill/javascript.svg", ket: "Membuat logika halaman web, animasi, dan interaksi pengguna." },
    { nama: "PHP & CRUD", kategori: "Backend Web", persen: 84, level: "Mahir", foto: "img/skill/php-crud.svg", ket: "Membangun fitur Create, Read, Update, Delete dinamis berbasis server lokal." },
    { nama: "phpMyAdmin (MySQL)", kategori: "Database", persen: 86, level: "Mahir", foto: "img/skill/mysql.svg", ket: "Merancang tabel, relasi, dan mengelola basis data secara terstruktur." },
    { nama: "Python, Node.js, GitHub & Vercel", kategori: "Workflow & Deploy", persen: 86, level: "Mahir", foto: "img/skill/python-node.svg", ket: "Pengelolaan kode di GitHub, otomatisasi build CI/CD GitHub Actions, localhost, dan deploy web via Vercel." }
  ],

  // ---------- Karya ----------
  judulKarya: "{n} karya, {web, aplikasi mobile & proyek AI}",
  judulRak: "Semua {n} karya & proyek",
  ketRak: "Kumpulan aplikasi mobile Flutter (FlutLab.io + GitHub Actions), skrip Python, website Vercel, proyek kelas 10, video YouTube, serta karya Mapil AI.",
  karya: [
    {
      id: "website-titik-temu", unggulan: true,
      label: "Website Titik Temu (Kolaborasi)", objek: "img/objek/laptop.webp",
      judul: "Website Titik Temu {Pengelolaan Nilai Ekstrakurikuler}",
      sampul: "img/karya/titem.jpeg",
      galeri: [
        {
          src: "img/karya/titem.jpeg",
          judulSlide: "Slide 1 · Desain UI/UX (Figma)",
          ketSlide: "Rancangan desain antarmuka (UI/UX) Website Titik Temu yang dibuat di Figma sebelum tahap pengkodean."
        },
        {
          src: "img/karya/titem1.jpeg",
          judulSlide: "Slide 2 · Tampilan Website Titik Temu",
          ketSlide: "Implementasi antarmuka utama Website Titik Temu untuk akses admin dan pengguna."
        },
        {
          src: "img/karya/titem2.jpeg",
          judulSlide: "Slide 3 · Fitur Pengelolaan Nilai Ekstrakurikuler",
          ketSlide: "Halaman pencatatan dan pengelolaan data nilai ekstrakurikuler siswa-siswi."
        }
      ],
      klien: "Projek Kolaborasi · SMKN 5 Malang", peran: "Tim Pengembang Web", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/drive/folders/1qP_7p25lV-3pEuKCztFScbF3Q2msiNB7?usp=sharing",
      linkLabel: "Buka Folder Projek (G-Drive)",
      tag: ["Projek Kolaborasi", "Web Development", "Nilai Ekskul"],
      ringkas: "Website Titik Temu adalah projek kolaborasi yang digunakan oleh admin dan pihak sekolah untuk mengelola data serta nilai ekstrakurikuler siswa-siswi secara terstruktur.",
      angkaSamping: [{ b: "Kolaborasi", t: "pengembangan web berbasis tim" }, { b: "Nilai Ekskul", t: "kelola data siswa & admin" }],
      tantangan: "Menyediakan sistem pengelolaan nilai ekstrakurikuler siswa-siswi yang rapi bagi admin sekaligus menyelaraskan pembagian tugas dalam pengerjaan tim kolaborasi.",
      dilakukan: "Saya bersama tim berkolaborasi merancang dan membangun website Titik Temu dengan fitur pengelolaan nilai ekstrakurikuler untuk admin dan siswa, lalu menyimpan berkas projeknya di Google Drive.",
      hasil: [
        "Website Titik Temu berhasil dikembangkan secara kolaboratif untuk mempermudah pencatatan dan pengelolaan nilai ekstrakurikuler siswa-siswi.",
        "Seluruh berkas projek tersimpan rapi dan dapat diakses melalui tautan Google Drive."
      ],
      statistik: [{ b: "Titik Temu", t: "website kolaborasi" }, { b: "Admin & Siswa", t: "sistem nilai ekskul" }, { b: "G-Drive", t: "folder projek" }],
      bagian: [{ t: "Perancangan & pengembangan fitur website bersama tim", p: "kolaborasi" }, { t: "Pengujian pengelolaan nilai & dokumentasi Drive", p: "kolaborasi" }],
      pelajaran: "Mengerjakan projek kolaborasi melatih koordinasi tim, pembagian peran yang jelas, serta ketelitian dalam menyusun alur pengelolaan data admin dan siswa."
    },
    {
      id: "python-shape-of-my-heart", unggulan: true,
      label: "Lagu Shape of My Heart (.py)", objek: "img/objek/dna.webp",
      judul: "Program Python {Lagu Shape of My Heart (.py)}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Pemrograman Python · SMKN 5 Malang", peran: "Python Developer", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/file/d/1qLNLhx1b0540xi8JL0uIk1iP4xHxg2Ta/view?usp=drive_link",
      linkLabel: "Unduh / Lihat File (.py)",
      tag: ["Python", "File .py", "Lirik & Timing"],
      ringkas: "Program skrip Python (shape of my heart.py) yang menampilkan lirik lagu Shape of My Heart secara berurutan dengan pengaturan jeda waktu ketikan di terminal.",
      angkaSamping: [{ b: "Python (.py)", t: "eksekusi skrip di terminal" }, { b: "Timing", t: "sinkronisasi lirik lagu" }],
      tantangan: "Mengatur ritme kemunculan setiap baris dan huruf lirik lagu Shape of My Heart di konsol Python agar selaras dengan tempo musiknya.",
      dilakukan: "Saya menulis kode program Python menggunakan modul pengaturan jeda waktu (time.sleep) dan perulangan karakter, lalu mengunggah file skrip .py ke Google Drive.",
      hasil: [
        "Skrip Python shape of my heart.py berjalan lancar di terminal dengan animasi ketikan lirik yang rapi.",
        "File aplikasi/skrip tersedia dan dapat diunduh langsung melalui tautan Google Drive."
      ],
      statistik: [{ b: "Python", t: "file .py aktif" }, { b: "Terminal", t: "tampilan lirik" }, { b: "G-Drive", t: "siap diunduh" }],
      bagian: [{ t: "Penulisan kode & pengaturan jeda waktu lirik", p: "sendiri" }, { t: "Pengujian & publikasi file ke Google Drive", p: "sendiri" }],
      pelajaran: "Membuat program lirik lagu melatih pemahaman kontrol alur perulangan (looping) dan pengaturan jeda waktu (delay) pada bahasa pemrograman Python."
    },
    {
      id: "app-tempat-wisata", unggulan: true,
      label: "App Tempat Wisata (Flutter)", objek: "img/objek/laptop.webp",
      judul: "Aplikasi Mobile {Informasi Tempat Wisata}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Pemrograman Mobile · SMKN 5 Malang", peran: "Mobile App Developer", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/file/d/1cXH64DZF1Y-vzkS5JCfvOB6n9R3mSM0-/view?usp=drive_link",
      linkLabel: "Unduh Aplikasi",
      videoUrl: "https://drive.google.com/file/d/1lojF5mOhOhgZ-JX_ZJZSGeGEmcixelup/view?usp=drive_link",
      videoLabel: "Demo GitHub & Drive",
      demoHpUrl: "",
      demoHpLabel: "Demo Penggunaan di HP",
      tag: ["FlutLab.io", "GitHub Actions", "Aplikasi Mobile"],
      ringkas: "Aplikasi mobile katalog tempat wisata yang dikembangkan melalui FlutLab.io, dihubungkan ke repositori GitHub, dan di-build menjadi file aplikasi menggunakan GitHub Actions.",
      angkaSamping: [{ b: "FlutLab.io", t: "pengembangan UI mobile" }, { b: "GitHub", t: "build via GitHub Actions" }],
      tantangan: "Menyajikan daftar destinasi wisata dalam tampilan aplikasi Android yang rapi sekaligus menerapkan alur build otomatis dari GitHub Actions.",
      dilakukan: "Saya merancang tampilan daftar tempat wisata di FlutLab.io, menghubungkan proyek ke GitHub untuk menjalankan workflow GitHub Actions, serta mendokumentasikan proses unduh ZIP dari GitHub, ekstrak, rename file, hingga unggah ke Google Drive.",
      hasil: [
        "File aplikasi mobile Tempat Wisata berhasil di-build melalui GitHub Actions dan diunggah ke Google Drive.",
        "Video demonstrasi alur download ZIP dari GitHub, ekstraksi, penggantian nama file, dan upload ke Google Drive berhasil dibuat."
      ],
      statistik: [{ b: "FlutLab.io", t: "Flutter IDE" }, { b: "CI/CD", t: "GitHub Actions" }, { b: "Android", t: "aplikasi siap pasang" }],
      bagian: [{ t: "Pembuatan kode aplikasi di FlutLab.io", p: "sendiri" }, { t: "Integrasi GitHub Actions & dokumentasi Drive", p: "sendiri" }],
      pelajaran: "Menghubungkan FlutLab.io dengan GitHub Actions mempermudah proses kompilasi aplikasi Android tanpa membebani spesifikasi laptop."
    },
    {
      id: "app-menu-makanan-mobile", unggulan: true,
      label: "App Menu Makanan (Flutter)", objek: "img/objek/cylinder.webp",
      judul: "Aplikasi Mobile {Daftar Menu Makanan}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Pemrograman Mobile · SMKN 5 Malang", peran: "Mobile App Developer", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/file/d/1pEAnaaKHo-BPgn5FyNdSwpQMpEGUDsJD/view?usp=drive_link",
      linkLabel: "Unduh Aplikasi",
      videoUrl: "https://drive.google.com/file/d/1cqd_F_PI69vtReTeKWci0D4vYbILnkxm/view?usp=drive_link",
      videoLabel: "Demo GitHub (Shortcut)",
      demoHpUrl: "",
      demoHpLabel: "Demo Penggunaan di HP",
      tag: ["FlutLab.io", "GitHub Actions", "Menu Makanan"],
      ringkas: "Aplikasi mobile daftar menu makanan yang dibangun di FlutLab.io dan dikompilasi melalui GitHub Actions, dilengkapi video demo manajemen file yang lebih praktis dan ringkas.",
      angkaSamping: [{ b: "Mobile App", t: "katalog menu makanan" }, { b: "Shortcut", t: "alur ekspor & upload cepat" }],
      tantangan: "Menyempurnakan tampilan daftar menu makanan versi mobile dari rancangan menu dasar sebelumnya serta mempercepat alur pengelolaan hasil build.",
      dilakukan: "Saya mengembangkan tampilan daftar menu makanan lengkap di FlutLab.io, melakukan build lewat GitHub Actions, serta merekam video demo langkah download ZIP, ekstrak, rename, dan upload ke Drive dengan metode shortcut yang lebih ringkas.",
      hasil: [
        "Aplikasi mobile Menu Makanan berhasil dipublikasikan di Google Drive dan siap diunduh.",
        "Video panduan lengkap dengan alur shortcut praktis berhasil didokumentasikan."
      ],
      statistik: [{ b: "FlutLab.io", t: "desain menu mobile" }, { b: "GitHub", t: "Actions build" }, { b: "Praktis", t: "alur pengelolaan file" }],
      bagian: [{ t: "Pengembangan aplikasi di FlutLab.io", p: "sendiri" }, { t: "Build GitHub Actions & video demo shortcut", p: "sendiri" }],
      pelajaran: "Penguasaan shortcut pengelolaan file (download ZIP, ekstrak, rename, dan upload) sangat menghemat waktu saat mengarsipkan hasil build aplikasi."
    },
    {
      id: "app-rumus-ohm", unggulan: true,
      label: "App Rumus Hukum Ohm (Flutter)", objek: "img/objek/flask.webp",
      judul: "Aplikasi Mobile {Kalkulator Rumus Hukum Ohm}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Pemrograman Mobile · SMKN 5 Malang", peran: "Mobile App Developer", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/file/d/12ELtAevdzAHW49RgK289_be2qjlq4LbU/view?usp=drive_link",
      linkLabel: "Unduh Aplikasi",
      demoHpUrl: "",
      demoHpLabel: "Demo Penggunaan di HP",
      tag: ["FlutLab.io", "GitHub Actions", "Kalkulator Ohm"],
      ringkas: "Aplikasi mobile perhitungan rumus Hukum Ohm (tegangan, arus, dan hambatan) yang dibuat menggunakan FlutLab.io dan di-build melalui GitHub Actions.",
      angkaSamping: [{ b: "V = I × R", t: "perhitungan otomatis" }, { b: "GitHub", t: "build GitHub Actions" }],
      tantangan: "Menerapkan logika input angka dan rumus kelistrikan Hukum Ohm ke dalam antarmuka aplikasi mobile yang mudah digunakan.",
      dilakukan: "Saya menulis logika perhitungan rumus Hukum Ohm beserta tampilan input-output di FlutLab.io, lalu menghubungkannya ke GitHub untuk proses build lewat GitHub Actions.",
      hasil: [
        "Aplikasi mobile Rumus Ohm berhasil dikompilasi dan tersedia untuk diunduh melalui Google Drive.",
        "Memahami penerapan operasi aritmatika dan pengolahan input pengguna di lingkungan Flutter."
      ],
      statistik: [{ b: "Rumus Ohm", t: "logika perhitungan" }, { b: "FlutLab.io", t: "pengembangan kode" }, { b: "GitHub", t: "Actions build" }],
      bagian: [{ t: "Perancangan logika rumus & UI di FlutLab.io", p: "sendiri" }, { t: "Kompilasi via GitHub Actions", p: "sendiri" }],
      pelajaran: "Membangun aplikasi kalkulator rumus melatih ketelitian dalam menangani input pengguna dan menampilkan hasil perhitungan secara akurat."
    },
    {
      id: "app-menu-dasar", unggulan: true,
      label: "App Menu Dasar (Prototipe Flutter)", objek: "img/objek/swatches.webp",
      judul: "Aplikasi Mobile {Struktur Tampilan Menu Dasar}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Pemrograman Mobile · SMKN 5 Malang", peran: "Mobile App Developer", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/file/d/1fHnHY8i-kvc94fcMpojjPNztq7JFXzQx/view?usp=drive_link",
      linkLabel: "Unduh Aplikasi",
      demoHpUrl: "",
      demoHpLabel: "Demo Penggunaan di HP",
      tag: ["FlutLab.io", "GitHub Actions", "Prototipe Menu"],
      ringkas: "Aplikasi mobile tahap awal untuk melatih penyusunan struktur layout menu di FlutLab.io sebelum dikembangkan menjadi aplikasi Menu Makanan yang lengkap.",
      angkaSamping: [{ b: "Tahap Awal", t: "fondasi layout menu" }, { b: "FlutLab.io", t: "eksperimen komponen UI" }],
      tantangan: "Memahami dasar penataan tata letak item menu, navigasi, dan komposisi widget di FlutLab.io.",
      dilakukan: "Saya membuat rancangan dasar tampilan menu di FlutLab.io, menguji alur build melalui GitHub Actions, lalu menjadikannya pijakan untuk proyek aplikasi Menu Makanan.",
      hasil: [
        "Berhasil menghasilkan build aplikasi mobile versi awal dan menyimpannya di Google Drive.",
        "Menjadi fondasi struktur kode untuk pengembangan aplikasi Menu Makanan berikutnya."
      ],
      statistik: [{ b: "Prototipe", t: "dasar struktur menu" }, { b: "FlutLab.io", t: "latihan widget" }, { b: "GitHub", t: "Actions build" }],
      bagian: [{ t: "Penyusunan layout dasar di FlutLab.io", p: "sendiri" }, { t: "Build melalui GitHub Actions", p: "sendiri" }],
      pelajaran: "Memulai dari prototipe sederhana membantu memahami struktur dasar komponen sebelum menambahkan konten yang lebih kompleks."
    },
    {
      id: "app-tabel-mobile", unggulan: true,
      label: "App Tampilan Tabel (Flutter)", objek: "img/objek/barchart.webp",
      judul: "Aplikasi Mobile {Penyajian Data Berbentuk Tabel}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Pemrograman Mobile · SMKN 5 Malang", peran: "Mobile App Developer", tahun: "Kelas 11",
      linkLive: "https://drive.google.com/file/d/1G_1PGmGRIN-sYwFpAANpr4LOF__zFiv3/view?usp=drive_link",
      linkLabel: "Unduh Aplikasi",
      demoHpUrl: "",
      demoHpLabel: "Demo Penggunaan di HP",
      tag: ["FlutLab.io", "GitHub Actions", "Data Tabel"],
      ringkas: "Aplikasi mobile yang menampilkan susunan data terstruktur dalam bentuk baris dan kolom tabel menggunakan FlutLab.io dan GitHub Actions.",
      angkaSamping: [{ b: "Tabel Data", t: "baris & kolom rapi" }, { b: "GitHub", t: "build GitHub Actions" }],
      tantangan: "Mengatur tampilan tabel agar tetap terbaca jelas dan proporsional pada ukuran layar perangkat mobile.",
      dilakukan: "Saya menyusun struktur widget tabel di FlutLab.io, menghubungkan repositori ke GitHub, dan menghasilkan file aplikasi melalui GitHub Actions.",
      hasil: [
        "Aplikasi mobile Tampilan Tabel berhasil di-build dan tersedia di Google Drive.",
        "Memahami teknik penyajian informasi terstruktur dalam format tabel di layar smartphone."
      ],
      statistik: [{ b: "Tabel", t: "data baris & kolom" }, { b: "FlutLab.io", t: "layout responsif" }, { b: "GitHub", t: "Actions build" }],
      bagian: [{ t: "Pembuatan struktur tabel di FlutLab.io", p: "sendiri" }, { t: "Build via GitHub Actions", p: "sendiri" }],
      pelajaran: "Penyajian data dalam bentuk tabel di aplikasi mobile membutuhkan pengaturan lebar kolom dan jarak teks yang pas agar nyaman dibaca."
    },
    {
      id: "website-ekskul", unggulan: true,
      label: "Website Ekskul (Kelas 11)", objek: "img/objek/laptop.webp",
      judul: "Website Ekskul online {di-deploy lewat Vercel}",
      sampul: "img/sekolah/foto-smk.jpg",
      klien: "Proyek Kelas 11 · SMKN 5 Malang", peran: "Pengembang Web", tahun: "Kelas 11",
      linkLive: "https://ekskul-khaki.vercel.app/",
      linkLabel: "Buka Website Ekskul",
      tag: ["HTML/CSS/JS", "Vercel", "Online Live"],
      ringkas: "Website informasi ekstrakurikuler yang saya buat di kelas 11 dan sudah dapat diakses secara online melalui Vercel.",
      angkaSamping: [{ b: "Kelas 11", t: "proyek web publik pertama" }, { b: "Vercel", t: "hosting cepat & mudah" }],
      tantangan: "Menghadirkan website ekstrakurikuler yang informatif dan dapat diakses siapa saja secara online, tidak hanya berjalan di komputer lokal.",
      dilakukan: "Saya merancang tampilan dan struktur website ekskul, lalu men-deploy proyeknya menggunakan Vercel karena prosesnya praktis dan mudah dikelola.",
      hasil: [
        "Website berhasil tayang dan dapat diakses langsung di https://ekskul-khaki.vercel.app/.",
        "Memahami alur publikasi website dari lingkungan lokal ke hosting online."
      ],
      statistik: [{ b: "Live", t: "ekskul-khaki.vercel.app" }, { b: "Kelas 11", t: "PPLG / RPL" }, { b: "Vercel", t: "platform deploy" }],
      bagian: [{ t: "Perancangan tampilan & kode", p: "sendiri" }, { t: "Deploy & pengujian di Vercel", p: "sendiri" }],
      pelajaran: "Mendeploy proyek ke Vercel membuat karya yang tadinya hanya ada di komputer lokal bisa langsung dilihat dan digunakan orang lain."
    },
    {
      id: "gform-pendaftaran-orientasi", unggulan: true,
      label: "Form Pendaftaran Orientasi", objek: "img/objek/report.webp",
      judul: "Pembuatan Halaman {Google Form Pendaftaran Orientasi}",
      sampul: "img/pendaftaran.png",
      klien: "Tugas Praktik Digital · SMKN 5 Malang", peran: "Perancang Formulir Digital", tahun: "Kelas 11",
      linkLive: "https://forms.gle/7DexsNSxupSPbnxC7",
      linkLabel: "Buka Google Form",
      videoUrl: "https://drive.google.com/file/d/1CCJEYwPf5KIZGhSm6odpwzTV9-v7WTFR/view?usp=sharing",
      videoLabel: "Video Demo",
      tag: ["Google Form", "Administrasi Digital", "Orientasi"],
      ringkas: "Merancang halaman formulir pendaftaran kegiatan orientasi berbasis Google Form yang terstruktur, mudah diisi peserta, dan siap merekap data otomatis.",
      angkaSamping: [{ b: "G-Form", t: "formulir pendaftaran online" }, { b: "Otomatis", t: "rekap data peserta rapi" }],
      tantangan: "Menyusun alur pengisian data pendaftaran orientasi agar jelas, tidak membingungkan calon peserta, serta meminimalkan kesalahan input data.",
      dilakukan: "Saya membuat halaman Google Form pendaftaran orientasi lengkap dengan pembagian bagian (section), validasi kolom wajib isi, pilihan opsi yang terstruktur, serta mendokumentasikan alur pengisiannya dalam video demo.",
      hasil: [
        "Halaman Google Form pendaftaran orientasi tersusun rapi dan siap diakses melalui tautan https://forms.gle/7DexsNSxupSPbnxC7.",
        "Video demonstrasi penggunaan formulir berhasil direkam dan dibagikan melalui Google Drive."
      ],
      statistik: [{ b: "G-Form", t: "forms.gle aktif" }, { b: "Terstruktur", t: "validasi & bagian jelas" }, { b: "Video Demo", t: "dokumentasi alur" }],
      bagian: [{ t: "Perancangan struktur pertanyaan & validasi", p: "sendiri" }, { t: "Pengujian & perekaman video demo", p: "sendiri" }],
      pelajaran: "Penataan bagian dan validasi pertanyaan di Google Form sangat membantu menjaga kerapian data pendaftaran peserta."
    },
    {
      id: "video-ai-gemini-flow-1", unggulan: true,
      label: "Video Mapil AI (Gemini & Google Flow #1)", objek: "img/objek/clapperboard.webp",
      judul: "Kreasi Video AI {dengan Gemini AI & Google Flow}",
      sampul: "https://i.ytimg.com/vi/QrTLM50fk44/hqdefault.jpg",
      klien: "Tugas Mapil AI · SMKN 5 Malang", peran: "Kreator Video AI", tahun: "Kelas 11",
      youtubeUrl: "https://youtu.be/QrTLM50fk44?si=7bKnNX-9UF6fPmqL",
      tag: ["Mapil AI", "Gemini AI", "Google Flow"],
      ringkas: "Hasil tugas mata pelajaran pilihan (Mapil) AI membuat video kreatif menggunakan bantuan Gemini AI untuk penyusunan ide/prompt dan Google Flow untuk menghasilkan adegan video.",
      angkaSamping: [{ b: "Gemini AI", t: "penyusunan ide & prompt" }, { b: "Google Flow", t: "generasi visual video" }],
      tantangan: "Menyusun rangkaian prompt yang detail agar alur cerita dan tampilan visual video yang dihasilkan terlihat selaras.",
      dilakukan: "Saya merancang konsep dan prompt adegan menggunakan Gemini AI, lalu mengolahnya menjadi video utuh melalui Google Flow dan mengunggahnya ke YouTube.",
      hasil: [
        "Berhasil memproduksi video berbasis AI yang menarik untuk tugas Mapil AI.",
        "Memahami cara menggabungkan Gemini AI dan Google Flow dalam pembuatan konten video."
      ],
      statistik: [{ b: "Gemini AI", t: "konsep & prompt" }, { b: "Google Flow", t: "pembuatan video" }, { b: "YouTube", t: "publikasi karya" }],
      bagian: [{ t: "Perancangan prompt di Gemini AI", p: "sendiri" }, { t: "Pembuatan video di Google Flow", p: "sendiri" }],
      pelajaran: "Detail deskripsi suasana dan gerakan dalam prompt sangat memengaruhi kualitas hasil video dari Google Flow."
    },
    {
      id: "video-ai-gemini-flow-2", unggulan: true,
      label: "Video Mapil AI (Gemini & Google Flow #2)", objek: "img/objek/camera.webp",
      judul: "Eksplorasi Video AI Lanjutan {Gemini AI & Google Flow}",
      sampul: "https://i.ytimg.com/vi/PmkAcOdZu1E/hqdefault.jpg",
      klien: "Tugas Mapil AI · SMKN 5 Malang", peran: "Kreator Video AI", tahun: "Kelas 11",
      youtubeUrl: "https://youtu.be/PmkAcOdZu1E?si=HCPegOrD1Oio0Ks1",
      tag: ["Mapil AI", "Gemini AI", "Google Flow"],
      ringkas: "Video karya kedua pada tugas Mapil AI dengan konsep cerita dan visual berbeda, kembali memanfaatkan kolaborasi Gemini AI dan Google Flow.",
      angkaSamping: [{ b: "Karya #2", t: "konsep visual berbeda" }, { b: "Mapil AI", t: "kelas 11 SMKN 5 Malang" }],
      tantangan: "Menghadirkan nuansa, gaya visual, dan alur cerita baru yang berbeda dari proyek video AI pertama.",
      dilakukan: "Saya menyusun variasi prompt baru di Gemini AI serta merangkai klip video berbeda menggunakan Google Flow hingga siap ditonton di YouTube.",
      hasil: [
        "Menghasilkan video AI kedua dengan tema dan transisi visual yang segar.",
        "Melatih konsistensi pengaturan prompt untuk berbagai skenario video."
      ],
      statistik: [{ b: "Video #2", t: "tema berbeda" }, { b: "Google Flow", t: "visual AI" }, { b: "YouTube", t: "hasil publikasi" }],
      bagian: [{ t: "Eksplorasi ide & prompt baru", p: "sendiri" }, { t: "Generate video & upload YouTube", p: "sendiri" }],
      pelajaran: "Eksperimen berulang dengan struktur prompt membantu menghasilkan variasi visual AI yang lebih kaya."
    },
    {
      id: "video-tutorial-gdrive", unggulan: true,
      label: "Tutorial Google Drive (YouTube)", objek: "img/objek/report.webp",
      judul: "Video Panduan {Cara Upload & Kelola File di Google Drive}",
      sampul: "https://i.ytimg.com/vi/DGlqGi8Oyy0/hqdefault.jpg",
      klien: "Tugas Praktik Digital · SMKN 5 Malang", peran: "Pembuat Tutorial", tahun: "Kelas 11",
      youtubeUrl: "https://youtu.be/DGlqGi8Oyy0?si=y-mlUK_5EJ9X45Fn",
      tag: ["Tutorial", "Google Drive", "Cloud Storage"],
      ringkas: "Video tutorial langkah demi langkah mengenai cara mengunggah (upload), mengatur folder, dan membagikan file secara rapi di Google Drive.",
      angkaSamping: [{ b: "Tutorial", t: "panduan praktik langsung" }, { b: "G-Drive", t: "manajemen file cloud" }],
      tantangan: "Menjelaskan langkah penggunaan fitur Google Drive secara runtut dan mudah dipahami oleh penonton.",
      dilakukan: "Saya merekam layar praktik langsung mulai dari cara upload file, membuat folder terstruktur, hingga mengatur akses berbagi tautan di Google Drive.",
      hasil: [
        "Video panduan tersusun jelas dan praktis untuk diikuti pemula.",
        "Mendokumentasikan keterampilan pengelolaan penyimpanan cloud sehari-hari."
      ],
      statistik: [{ b: "Tutorial", t: "langkah demi langkah" }, { b: "Google Drive", t: "cloud storage" }, { b: "YouTube", t: "video edukasi" }],
      bagian: [{ t: "Perekaman layar & penjelasan", p: "sendiri" }, { t: "Editing & upload ke YouTube", p: "sendiri" }],
      pelajaran: "Membuat video tutorial melatih penyampaian langkah teknis secara sistematis dan komunikatif."
    },
    {
      id: "video-biografi-tokoh", unggulan: true,
      label: "Video Biografi Tokoh (Editing)", objek: "img/objek/swatches.webp",
      judul: "Video Biografi Tokoh Terkenal {dengan Teknik Video Editing}",
      sampul: "https://i.ytimg.com/vi/D03xrRgxFgo/hqdefault.jpg",
      klien: "Tugas Proyek Video & Editing · SMKN 5 Malang", peran: "Video Editor", tahun: "Kelas 11",
      youtubeUrl: "https://youtu.be/D03xrRgxFgo?si=fgFLLJXVArd8dT4K",
      tag: ["Video Editing", "Biografi Tokoh", "Storytelling"],
      ringkas: "Proyek penyuntingan video (video editing) yang mengisahkan perjalanan hidup dan inspirasi tokoh terkenal secara visual dan informatif.",
      angkaSamping: [{ b: "Editing", t: "transisi, teks & audio" }, { b: "Biografi", t: "kisah tokoh terkenal" }],
      tantangan: "Memadukan narasi biografi, potongan gambar pendukung, musik latar, serta teks keterangan agar video nyaman disimak.",
      dilakukan: "Saya menyusun materi biografi tokoh, mengatur alur cerita, lalu melakukan penyuntingan video meliputi pemotongan klip, transisi, teks, dan penyelarasan audio.",
      hasil: [
        "Video biografi tampil rapi dengan alur penyampaian yang menarik.",
        "Mengasah kemampuan dasar hingga menengah dalam penyuntingan video."
      ],
      statistik: [{ b: "Editing", t: "visual & audio sync" }, { b: "Biografi", t: "tokoh terkenal" }, { b: "YouTube", t: "hasil karya" }],
      bagian: [{ t: "Penyusunan materi biografi", p: "sendiri" }, { t: "Video editing & final render", p: "sendiri" }],
      pelajaran: "Keseimbangan antara ritme potongan gambar, musik latar, dan kejelasan teks membuat cerita biografi lebih hidup."
    },
    {
      id: "menu-makanan", unggulan: true,
      label: "Menu Makanan Web (Kelas 10)", objek: "img/objek/cylinder.webp",
      judul: "Aplikasi Web Menu Makanan {berbasis localhost & database}",
      sampul: "img/karya/sistem-info.svg",
      klien: "Tugas Praktik Kelas 10 · SMKN 5 Malang", peran: "Siswi PPLG / RPL", tahun: "Kelas 10",
      tag: ["Localhost", "PHP & CRUD", "phpMyAdmin"],
      ringkas: "Proyek latihan kelas 10 membuat sistem daftar menu makanan di server localhost sebagai sarana mempraktikkan, memahami, dan menjelaskan alur kode.",
      angkaSamping: [{ b: "Localhost", t: "dijalankan di server lokal" }, { b: "CRUD", t: "latihan database & logika" }],
      tantangan: "Memahami cara kerja pembuatan tampilan menu makanan beserta pengelolaan datanya dengan mengikuti arahan guru di kelas 10.",
      dilakukan: "Saya mempraktikkan langkah demi langkah pembuatan menu makanan di localhost, menyusun database di phpMyAdmin, serta melatih kemampuan menjelaskan cara kerja programnya.",
      hasil: [
        "Berhasil menjalankan proyek menu makanan secara lancar di lingkungan localhost.",
        "Memahami konsep dasar alur data dan mampu menjelaskan fungsi tiap bagian kode (belum diunggah ke GitHub maupun di-hosting karena difokuskan untuk pemahaman konsep di kelas)."
      ],
      statistik: [{ b: "100%", t: "berjalan di localhost" }, { b: "Kelas 10", t: "fondasi pemrograman" }, { b: "MySQL", t: "phpMyAdmin" }],
      bagian: [{ t: "Praktik pembuatan di localhost", p: "sendiri" }, { t: "Presentasi & pemahaman alur", p: "sendiri" }],
      pelajaran: "Mengikuti arahan guru sambil benar-benar mempraktikkan dan mampu menjelaskan kembali jauh lebih penting daripada sekadar menyalin kode."
    },
    {
      id: "komik-modul-ai", unggulan: true,
      label: "Komik & Modul SD (Mapil AI)", objek: "img/objek/funnel.webp",
      judul: "Pembuatan Komik Edukasi & {Modul Belajar SD dengan AI}",
      sampul: "img/karya/video-edukasi.svg",
      klien: "Mata Pelajaran Pilihan (Mapil) AI · Kelas 11", peran: "Kreator Konten AI", tahun: "Kelas 11",
      tag: ["Mapil AI", "Komik Digital", "Modul SD"],
      ringkas: "Memanfaatkan kecerdasan buatan pada Mapil AI kelas 11 untuk menyusun cerita bergambar (komik) dan materi modul pembelajaran tingkat SD yang menarik.",
      angkaSamping: [{ b: "2+", t: "format media edukasi" }, { b: "Mapil AI", t: "proyek kelas 11" }],
      tantangan: "Menyajikan materi ajar tingkat Sekolah Dasar dan alur cerita komik agar mudah dipahami, runtut, dan menarik secara visual.",
      dilakukan: "Saya merancang prompt terstruktur untuk menyusun alur cerita komik, menghasilkan ilustrasi yang konsisten, serta menyusun isi modul SD yang rapi dan komunikatif.",
      hasil: [
        "Menghasilkan komik digital dengan alur cerita yang runtut dan ekspresif.",
        "Menyusun modul pembelajaran SD yang siap baca dengan bahasa yang ramah anak."
      ],
      statistik: [{ b: "Komik", t: "cerita visual AI" }, { b: "Modul SD", t: "bahan ajar terstruktur" }, { b: "Kelas 11", t: "Mapil AI" }],
      bagian: [{ t: "Perancangan konsep & prompt", p: "sendiri" }, { t: "Penyusunan komik & modul", p: "sendiri" }],
      pelajaran: "Kualitas hasil AI sangat bergantung pada ketepatan prompt, kreativitas ide, dan ketelitian saat menyusun ulang hasilnya."
    },
    {
      id: "musik-poster-foto-ai", unggulan: true,
      label: "Lagu Suno AI, Poster & Edit Foto", objek: "img/objek/barchart.webp",
      judul: "Kreasi Lagu Suno AI, {Desain Poster & Transformasi Foto}",
      sampul: "img/karya/tim-kreatif.svg",
      klien: "Mata Pelajaran Pilihan (Mapil) AI · Kelas 11", peran: "Kreator Multimedia AI", tahun: "Kelas 11",
      tag: ["Suno AI", "Poster AI", "Ubah Foto AI"],
      ringkas: "Eksplorasi multimedia kreatif di Mapil AI meliputi pembuatan lagu orisinal menggunakan Suno AI, desain poster, hingga pengubahan gaya foto.",
      angkaSamping: [{ b: "Suno AI", t: "produksi musik & lirik" }, { b: "3", t: "jenis karya multimedia" }],
      tantangan: "Memadukan elemen audio, tipografi visual poster, dan pengolahan gambar berbasis AI agar sesuai dengan tema yang diinginkan.",
      dilakukan: "Saya menulis lirik dan mengatur genre musik di Suno AI, merancang komposisi poster digital, serta bereksperimen mengubah gaya dan suasana foto menggunakan tools AI.",
      hasil: [
        "Tercipta karya lagu digital menggunakan Suno AI lengkap dengan aransemen dan vokal.",
        "Menghasilkan berbagai desain poster dan hasil ubah foto yang estetis untuk tugas Mapil AI."
      ],
      statistik: [{ b: "Suno AI", t: "lagu & aransemen" }, { b: "Poster", t: "desain visual" }, { b: "Foto AI", t: "transformasi gaya" }],
      bagian: [{ t: "Penulisan lirik & generate Suno AI", p: "sendiri" }, { t: "Pembuatan poster & ubah foto", p: "sendiri" }],
      pelajaran: "AI membantu mempercepat eksplorasi ide kreatif lintas media — dari audio, gambar, hingga materi edukasi."
    }
  ],

  // ---------- Angka ----------
  judulAngka: "Ringkasan {perjalanan belajar saya}",
  ketAngka: "Fokus pada praktik langsung di SMKN 5 Malang, pengembangan aplikasi mobile FlutLab.io & GitHub Actions, pemrograman Python, database, web, hingga Mapil AI.",
  angka: [
    { nilai: "11+", satuan: "teknologi", ket: "FlutLab.io (Flutter), GitHub Actions, HTML, CSS, JS, Python, Node.js, GitHub, phpMyAdmin (MySQL), CRUD, dan PHP yang dipelajari di SMKN 5 Malang.", sumber: "Jurusan PPLG / RPL", sumberKet: "Kelas 10 – Kelas 11" },
    { nilai: "16+", satuan: "karya", ket: "Program Python Shape of My Heart (.py), 5 Aplikasi Mobile Flutter, Website Ekskul di Vercel, Google Form Orientasi, 4 video YouTube, komik, modul SD, dan Suno AI.", sumber: "Python, Mobile, Web & AI", sumberKet: "SMKN 5 Malang" }
  ],

  // ---------- Cara kerja ----------
  judulCara: "Cara saya {belajar & berkarya}",
  cara: [
    { judul: "Pahami & Praktikkan", ket: "Mengikuti penjelasan guru, mempraktikkan langsung di localhost, phpMyAdmin, Python, dan FlutLab.io, lalu memastikan saya bisa menjelaskan alurnya.", objek: "img/objek/flask.webp" },
    { judul: "Bangun & Eksplorasi", ket: "Mengembangkan aplikasi mobile Flutter, skrip Python, website dengan HTML/CSS/JS/PHP, maupun bereksperimen membuat video AI, lagu, komik, dan poster.", objek: "img/objek/swatches.webp" },
    { judul: "Publikasikan", ket: "Mengompilasi aplikasi lewat GitHub Actions ke Google Drive, mengunggah web ke Vercel, serta memublikasikan video ke YouTube.", objek: "img/objek/paperplane.webp" }
  ],

  // ---------- Tentang ----------
  judulTentang: "Siswi SMKN 5 Malang {yang suka coding & AI}",
  tentang: [
    "Nama lengkap saya Insanin Kamilia An Nisaa. Saat ini saya duduk di bangku kelas 11 SMK Negeri 5 Malang mengambil jurusan PPLG/RPL (Pengembangan Perangkat Lunak dan Gim), serta menjabat sebagai Sekretaris 1 di ekstrakurikuler Palang Merah Remaja (PMR) Wira SMKN 5 Malang.",
    "Perjalanan pendidikan saya dimulai dari SDN Langlang Singosari Malang, berlanjut ke MTs Almaarif 02 Singosari, hingga sekarang di SMKN 5 Malang. Di sekolah, saya terbiasa berlatih di localhost menggunakan HTML, CSS, JavaScript, PHP, CRUD, phpMyAdmin (MySQL), pemrograman Python, membangun aplikasi mobile lewat FlutLab.io dan GitHub Actions, men-deploy website ke Vercel, serta berkarya di Mapil AI."
  ],
  pengalaman: [
    { peran: "Sekretaris 1 Ekstrakurikuler PMR Wira (Saat Ini)", tempat: "Palang Merah Remaja (PMR) Wira SMKN 5 Malang", mulai: "Kelas 11", selesai: "Sekarang" },
    { peran: "Ketua PMR (Riwayat Kepengurusan)", tempat: "Palang Merah Remaja (PMR)", mulai: "Periode", selesai: "Sebelumnya" },
    { peran: "Gemini Certified Student (K12)", tempat: "Google for Education (Google AI in Education)", mulai: "Sertifikat", selesai: "2026" },
    { peran: "20 Besar Tingkat Kota Malang — Olimpiade PMR VI (OPON VI)", tempat: "TAPRESNESIA & PMI Provinsi Jawa Timur", mulai: "Feb", selesai: "2026" },
    { peran: "Sertifikat Kegiatan & Kepalangmerahan PMR Wira", tempat: "Palang Merah Remaja (PMR) SMKN 5 Malang", mulai: "Sertifikat", selesai: "2026" },
    { peran: "Siswi Kelas 11 — Jurusan PPLG / RPL", tempat: "SMK Negeri 5 Malang", mulai: "Kelas 10", selesai: "Sekarang (Kelas 11)" },
    { peran: "Peserta Mata Pelajaran Pilihan (Mapil)", tempat: "Mapil AI (Gemini AI, Google Flow, Suno AI, Komik)", mulai: "Kelas 11", selesai: "Sekarang" },
    { peran: "Alumni Pendidikan Menengah & Dasar", tempat: "MTs Almaarif 02 Singosari & SDN Langlang", mulai: "SD", selesai: "MTs" }
  ],

  // ---------- Ajakan & Komentar ----------
  judulAjak: "Media sosial & {tinggalkan komentar}",
  ketAjak: "Ikuti media sosial saya di bawah ini atau tulis komentar, masukan, maupun apresiasi kamu langsung pada kolom komentar.",
  tombolAjak: "Buka Website Ekskul",
  urlAjak: "https://ekskul-khaki.vercel.app/",
  komentarAwal: [
    {
      nama: "Pengunjung Portofolio",
      waktu: "Baru saja",
      isi: "Keren sekali karya website, aplikasi mobile, dan proyek AI-nya, semangat terus belajarnya di SMKN 5 Malang!"
    }
  ]
};