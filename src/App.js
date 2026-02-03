import React, { useState, useEffect } from 'react';
import { BookOpen, FileText, Save, Printer, User, Calendar, CheckCircle, List, Layout, PenTool, Clipboard, Download, ChevronDown, MapPin } from 'lucide-react';

// --- DATASET DARI DOKUMEN CPTP ---
const CURRICULUM_DATA = [
  // KELAS 7 SEMESTER 1
  { kelas: "7", semester: "1", elemen: "Menyimak", kode: "7.1.1", topik: "Teks Deskripsi", tp: "Menganalisis informasi berupa gagasan dan pesan dalam teks deskripsi yang didengar.", iktp: ["memahami struktur dan kebahasaan teks deskripsi", "memahami ide pokok dan gagasan penjelas dalam teks deskripsi", "menganalisis gagasan dalam teks deskripsi"] },
  { kelas: "7", semester: "1", elemen: "Menulis", kode: "7.1.2", topik: "Teks Deskripsi", tp: "Menulis gagasan, pandangan, arahan, pesan, pengalaman dalam bentuk teks deskripsi.", iktp: ["menentukan objek yang akan dideskripsikan", "menyusun gagasan berdasarkan objek yang diamati dalam bentuk kerangka karangan", "menulis gagasan dalam bentuk teks deskripsi secara lengkap sesuai kerangka karangan"] },
  { kelas: "7", semester: "1", elemen: "Membaca dan Memirsa", kode: "7.1.3", topik: "Teks Fantasi/Puisi Rakyat", tp: "Memahami informasi berupa pesan dari teks fantasi/puisi rakyat untuk menemukan makna yang tersurat dan tersirat.", iktp: ["memahami struktur dan kebahasaan teks Fantasi/Puisi Rakyat", "memahami informasi berupa pesan dalam teks fantasi", "memahami informasi berupa pesan dalam teks puisi rakyat"] },
  { kelas: "7", semester: "1", elemen: "Berbicara", kode: "7.1.4", topik: "Teks Fantasi/Puisi Rakyat", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks fantasi/puisi rakyat.", iktp: ["menentukan tema atau topik puisi rakyat", "menyusun gagasan, pandangan berdasarkan topik yang dipilih dalam bentuk puisi rakyat", "mempresentasikan gagasan dan pandangan dalam bentuk teks puisi rakyat"] },
  { kelas: "7", semester: "1", elemen: "Menulis", kode: "7.1.5", topik: "Teks Fantasi/Puisi Rakyat", tp: "Menulis gagasan, pandangan, arahan, pesan, pengalaman, dan/atau imajinasi dalam bentuk teks fantasi/puisi rakyat.", iktp: ["menentukan tema teks fantasi berdasarkan fakta, pengalaman dan imajinasi", "menyusun kerangka teks fantasi berdasarkan topik yang dipilih", "menulis gagasan dalam bentuk teks fantasi secara utuh"] },
  { kelas: "7", semester: "1", elemen: "Menyimak", kode: "7.1.6", topik: "Teks Prosedur", tp: "Menganalisis informasi berupa arahan dari teks prosedur yang didengar.", iktp: ["memahami informasi berupa struktur dan kebahasaan teks prosedur", "menganalisis informasi berupa arahan dalam teks prosedur"] },
  { kelas: "7", semester: "1", elemen: "Menulis", kode: "7.1.7", topik: "Teks Prosedur", tp: "Menulis gagasan, pandangan, arahan, pesan, pengalaman dalam bentuk teks prosedur.", iktp: ["menentukan topik yang akan disusun menjadi teks prosedur", "menyusun kerangka teks prosedur secara logis, kritis, dan kreatif sesuai topik yang dipilih", "menulis teks prosedur secara logis, kritis, dan kreatif sesuai struktur"] },

  // KELAS 7 SEMESTER 2
  { kelas: "7", semester: "2", elemen: "Menyimak", kode: "7.2.1", topik: "Teks Berita", tp: "Menganalisis informasi berupa gagasan dan pesan dalam teks berita yang didengar.", iktp: ["memahami struktur dan kebahasaan teks berita", "menentukan informasi berupa fakta dan opini dalam teks berita", "mengeksplorasi informasi dalam teks berita"] },
  { kelas: "7", semester: "2", elemen: "Berbicara", kode: "7.2.2", topik: "Teks Berita", tp: "Menyajikan ungkapan kepedulian dari teks berita.", iktp: ["menentukan topik aktual berdasarkan analisis lingkungan sekitar", "menyusun kerangka teks berita dari topik aktual yang telah ditentukan", "menulis teks berita berdasarkan kerangka", "menyajikan teks berita dan bentuk multimoda"] },
  { kelas: "7", semester: "2", elemen: "Membaca dan Memirsa", kode: "7.2.3", topik: "Buku Fiksi dan Nonfiksi", tp: "Menggunakan sumber informasi lain untuk menilai akurasi dan kualitas data serta membandingkan informasi pada buku fiksi dan nonfiksi.", iktp: ["memahami unsur-unsur buku fiksi dan nonfiksi", "menganalisis unsur-unsur buku fiksi dan nonfiksi", "menggunakan informasi unsur-unsur untuk membandingkan kedua buku"] },
  { kelas: "7", semester: "2", elemen: "Menulis", kode: "7.2.4", topik: "Buku Fiksi dan Nonfiksi", tp: "Menulis ungkapan kepedulian dan/atau pendapat pro/kontra tentang buku fiksi atau nonfiksi.", iktp: ["menentukan kekurangan dan kelebihan pada sebuah buku", "menyusun kerangka tanggapan", "menulis pendapat pro dan kontra tentang buku fiksi dan nonfiksi"] },
  { kelas: "7", semester: "2", elemen: "Membaca dan Memirsa", kode: "7.2.5", topik: "Teks Surat", tp: "Memahami informasi berupa gagasan, pikiran, pandangan, arahan atau pesan dari teks surat untuk menemukan makna yang tersurat dan tersirat.", iktp: ["memahami struktur dan kebahasaan dalam surat resmi dan surat pribadi", "memahami informasi berupa gagasan dalam surat resmi dan surat pribadi"] },
  { kelas: "7", semester: "2", elemen: "Menulis", kode: "7.2.6", topik: "Teks Surat", tp: "Menulis gagasan, pandangan, arahan, pesan, pengalaman dalam bentuk teks surat.", iktp: ["menentukan topik yang akan disusun menjadi teks surat pribadi", "menyusun kerangka teks surat pribadi dan surat pribadi", "menulis gagasan dalam bentuk teks surat pribadi"] },

  // KELAS 8 SEMESTER 1
  { kelas: "8", semester: "1", elemen: "Membaca dan Memirsa", kode: "8.1.1", topik: "Teks LHO", tp: "Mengevaluasi kualitas dan/atau kredibilitas pada teks laporan hasil observasi.", iktp: ["memahami struktur dan kebahasaan teks LHO", "menganalisis informasi dalam teks LHO", "mengevaluasi kualitas dan kredibilitas teks LHO"] },
  { kelas: "8", semester: "1", elemen: "Menulis", kode: "8.1.2", topik: "Teks LHO", tp: "Menulis gagasan dan pengalaman dalam bentuk teks LHO.", iktp: ["menentukan topik teks LHO berdasarkan hasil analisis lingkungan", "menyusun kerangka teks LHO berdasarkan topik yang dipilih", "menulis gagasan dan pengalaman dalam bentuk teks LHO"] },
  { kelas: "8", semester: "1", elemen: "Membaca dan Memirsa", kode: "8.1.3", topik: "Teks Iklan, Slogan, Poster", tp: "Memahami informasi berupa gagasan, pikiran, pandangan, arahan atau pesan dari teks iklan, slogan, poster untuk menemukan makna yang tersurat dan tersirat.", iktp: ["memahami struktur dan kebahasaan teks iklan, slogan, dan poster", "memahami informasi dalam teks iklan, slogan dan poster", "menemukan makna tersurat dan tersirat dalam teks iklan, slogan, dan poster"] },
  { kelas: "8", semester: "1", elemen: "Berbicara", kode: "8.1.4", topik: "Teks Iklan, Slogan, Poster", tp: "Menyajikan ungkapan kepedulian dari iklan, slogan, poster.", iktp: ["menentukan topik iklan/poster dari analisis permasalahan gender/keberagaman", "menyusun iklan, slogan atau poster dari topik yang dipilih", "menyajikan ungkapan kepedulian dari iklan, slogan, atau poster"] },
  { kelas: "8", semester: "1", elemen: "Membaca dan Memirsa", kode: "8.1.5", topik: "Teks Artikel Ilmiah Populer", tp: "Mengevaluasi kualitas dan/atau kredibilitas pada artikel ilmiah populer.", iktp: ["memahami struktur dan kebahasaan teks artikel ilmiah populer", "menganalisis informasi dalam teks artikel ilmiah populer", "mengevaluasi teks artikel ilmiah populer yang dibaca"] },
  { kelas: "8", semester: "1", elemen: "Menulis", kode: "8.1.6", topik: "Teks Artikel Ilmiah Populer", tp: "Menulis gagasan, pandangan, arahan, pesan, pengalaman dalam bentuk teks artikel ilmiah populer.", iktp: ["menentukan permasalahan dari analisis lingkungan sekitar", "menyusun kerangka artikel ilmiah populer", "menulis artikel ilmiah populer dengan struktur dan kebahasaan yang tepat"] },

  // KELAS 8 SEMESTER 2
  { kelas: "8", semester: "2", elemen: "Menyimak", kode: "8.2.1", topik: "Teks Ulasan", tp: "Menganalisis informasi berupa gagasan, pandangan dari teks ulasan yang didengar.", iktp: ["memahami struktur dan kebahasaan teks ulasan", "menganalisis gagasan pokok dan gagasan penjelas dalam teks ulasan"] },
  { kelas: "8", semester: "2", elemen: "Menulis", kode: "8.2.2", topik: "Teks Ulasan", tp: "Menulis ungkapan kepedulian dan/atau pendapat pro/kontra dalam teks ulasan.", iktp: ["menentukan karya yang akan diulas", "menyusun kerangka teks ulasan berdasarkan karya yang dipilih", "menulis pendapat pro dan kontra dalam bentuk teks ulasan"] },
  { kelas: "8", semester: "2", elemen: "Menyimak", kode: "8.2.3", topik: "Teks Puisi", tp: "Menganalisis unsur intrinsik dari teks puisi yang didengar.", iktp: ["memahami unsur-unsur dalam teks puisi", "menganalisis unsur-unsur dalam teks puisi"] },
  { kelas: "8", semester: "2", elemen: "Menulis", kode: "8.2.4", topik: "Teks Puisi", tp: "Menggunakan kosakata baru yang memiliki makna denotatif, konotatif, dan kiasan untuk menulis teks puisi.", iktp: ["mengidentifikasi kosakata bermakna denotatif dan konotatif", "memaknai kosakata bermakna denotatif dan konotatif", "menggunakan kosakata bermakna denotatif dan konotatif untuk menulis puisi"] },
  { kelas: "8", semester: "2", elemen: "Menyimak", kode: "8.2.5", topik: "Teks Pidato", tp: "Memaknai informasi berupa gagasan, pandangan, arahan atau pesan dari teks pidato yang didengar.", iktp: ["memahami struktur dan kebahasaan teks pidato", "mengidentifikasi pandangan, arahan, dan pesan dalam teks pidato", "memaknai pandangan, arahan, dan pesan dalam teks pidato"] },
  { kelas: "8", semester: "2", elemen: "Berbicara", kode: "8.2.6", topik: "Teks Pidato", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks pidato.", iktp: ["menentukan topik atau permasalahan dari analisis lingkungan sekitar", "menyusun kerangka teks pidato", "menulis teks pidato lengkap sesuai struktur", "mempresentasikan teks pidato secara lisan"] },

  // KELAS 9 SEMESTER 1
  { kelas: "9", semester: "1", elemen: "Membaca dan Memirsa", kode: "9.1.1", topik: "Teks Deskripsi (Pendalaman)", tp: "Mengevaluasi kualitas dan/atau kredibilitas pada teks deskripsi.", iktp: ["memahami gagasan pokok dan gagasan penjelas dalam teks deskripsi", "menganalisis sudut pandangan dalam teks deskripsi", "mengevaluasi teks deskripsi"] },
  { kelas: "9", semester: "1", elemen: "Berbicara", kode: "9.1.2", topik: "Teks Deskripsi (Pendalaman)", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks deskripsi.", iktp: ["menentukan objek yang akan dideskripsikan", "menyusun gagasan berdasarkan objek yang diamati", "menulis gagasan dalam bentuk teks deskripsi secara lengkap", "mempresentasikan teks deskripsi dalam bentuk teks audiovisual"] },
  { kelas: "9", semester: "1", elemen: "Membaca dan Memirsa", kode: "9.1.3", topik: "Teks Prosedur", tp: "Mengevaluasi kualitas dan/atau kredibilitas pada teks prosedur.", iktp: ["mengidentifikasi informasi dalam teks prosedur", "mengeksplorasi informasi dalam teks prosedur", "mengevaluasi teks prosedur yang dibaca"] },
  { kelas: "9", semester: "1", elemen: "Berbicara", kode: "9.1.4", topik: "Teks Prosedur", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks prosedur.", iktp: ["menentukan arahan dalam sebuah teks cerpen", "menyusun kerangka teks prosedur dari arahan dalam teks cerpen", "mengubah teks cerpen menjadi sebuah teks prosedur", "mempresentasikan arahan dalam bentuk teks prosedur audiovisual"] },
  { kelas: "9", semester: "1", elemen: "Membaca dan Memirsa", kode: "9.1.5", topik: "Teks Rekon", tp: "Mengevaluasi kualitas dan/atau kredibilitas pada teks rekon.", iktp: ["mengidentifikasi struktur dan kebahasaan teks rekon", "mengevaluasi kualitas teks rekon"] },
  { kelas: "9", semester: "1", elemen: "Menulis", kode: "9.1.6", topik: "Teks Rekon", tp: "Menggunakan kosakata baru yang memiliki makna denotatif, konotatif, dan kiasan untuk menulis teks Rekon.", iktp: ["menentukan topik teks rekon berdasarkan hasil analisis fakta", "menyusun kerangka teks rekon berdasarkan topik yang dipilih", "menggunakan kosakata baru yang memiliki makna denotatif, konotatif atau kiasan dalam mengembangkan teks rekon"] },

  // KELAS 9 SEMESTER 2
  { kelas: "9", semester: "2", elemen: "Menyimak", kode: "9.2.1", topik: "Teks Eksplanasi", tp: "Menganalisis informasi berupa gagasan dan pesan dalam teks eksplanasi yang didengar.", iktp: ["memahami struktur dan kebahasaan teks eksplanasi", "menganalisis informasi berupa gagasan pokok dan gagasan penjelas dalam teks eksplanasi"] },
  { kelas: "9", semester: "2", elemen: "Berbicara", kode: "9.2.2", topik: "Teks Eksplanasi", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks eksplanasi.", iktp: ["menentukan topik aktual teks eksplanasi dari analisis lingkungan sekitar", "menyusun kerangka teks eksplanasi sesuai topik yang dipilih", "menulis teks eksplanasi sesuai struktur dan kebahasaan teks", "mempresentasikan teks eksplanasi yang telah disusun"] },
  { kelas: "9", semester: "2", elemen: "Membaca dan Memirsa", kode: "9.2.3", topik: "Teks Laporan", tp: "Menginterpretasikan informasi untuk mengungkapkan simpati, kepedulian, empati atau pendapat pro dan kontra dalam teks laporan.", iktp: ["menganalisis struktur dan kebahasaan teks laporan", "menentukan ungkapan pro dan kontra dalam sebuah laporan", "menginterpretasikan informasi dalam teks laporan"] },
  { kelas: "9", semester: "2", elemen: "Berbicara", kode: "9.2.4", topik: "Teks Laporan", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks laporan.", iktp: ["menentukan topik teks laporan berdasarkan analisis lingkungan sekitar", "menyusun kerangka teks laporan berdasarkan topik yang dipilih", "menulis teks laporan sesuai struktur dan kebahasaan teks laporan", "mempresentasikan gagasan, padangan, untuk pemberian solusi dalam bentuk teks laporan multimoda"] },
  { kelas: "9", semester: "2", elemen: "Menyimak", kode: "9.2.5", topik: "Teks Argumentasi dan Diskusi", tp: "Menginterpretasikan informasi untuk mengungkapkan simpati, kepedulian, empati atau pendapat pro dan kontra dalam teks diskusi dan argumentasi yang didengar.", iktp: ["memahami struktur dan kebahasaan teks argumentasi dan diskusi", "menganalisis informasi berupa pesan, gagasan utama dan penjelas dalam teks argumentasi dan diskusi"] },
  { kelas: "9", semester: "2", elemen: "Berbicara", kode: "9.2.6", topik: "Teks Argumentasi dan Diskusi", tp: "Mempresentasikan gagasan, pandangan, arahan, dan/atau pesan untuk tujuan pengajuan usul dan pemberian solusi dalam bentuk teks diskusi dan argumentasi", iktp: ["menentukan topik/mosi diskusi berdasarkan analisis lingkungan sekitar", "merancang kegiatan diskusi", "mempresentasikan gagasan, pandangan, arahan berdasarkan topik/mosi yang telah disusun secara aktif, kontributif, efektif, dan santun"] }
];

const MODELS = [
  "Problem Based Learning (PBL)",
  "Project Based Learning (PjBL)",
  "Discovery Learning",
  "Inquiry Learning",
  "Cooperative Learning (STAD)",
  "Cooperative Learning (Jigsaw)",
  "Think-Pair-Share (TPS)",
  "Numbered Heads Together (NHT)",
  "Picture and Picture",
  "Make a Match",
  "Examples Non Examples",
  "Snowball Throwing",
  "Talking Stick",
  "Team Games Tournament (TGT)"
];

const PPP_OPTIONS = [
  "Keimanan dan Ketakwaan",
  "Kewargaan (Cinta tanah air)",
  "Penalaran Kritis",
  "Kreativitas",
  "Kolaborasi",
  "Kemandirian",
  "Kesehatan (Well-being)",
  "Komunikasi"
];

// --- GENERATOR KONTEN TEKS AI (SIMULASI 300-700 KATA) ---
const getLongTextContent = (topik, variation) => {
  const variationSuffix = variation === 0 ? "Utama" : "Pembanding";
  
  // Deteksi Topik Spesifik untuk Stimulus yang Relevan
  let texts = {};

  if (topik.includes("Deskripsi")) {
    texts = {
      "Teks Deskripsi": [
        `JUDUL: PESONA TERSEMBUNYI PANTAI MENGANTI\n\nIndonesia, sebagai negara kepulauan, menyimpan jutaan surga tersembunyi yang tak henti-hentinya memukau mata dunia. Salah satu permata yang tersembunyi di pesisir selatan Jawa Tengah adalah Pantai Menganti. Terletak di Desa Karangduwur, Kecamatan Ayah, Kabupaten Kebumen, pantai ini menawarkan panorama yang berbeda dari pantai-pantai selatan pada umumnya. Jika pantai selatan identik dengan pasir hitam dan ombak yang ganas, Menganti menyuguhkan perpaduan pasir putih bersih, tebing karang yang menjulang gagah, dan gradasi air laut yang memikat hati.\n\n(Bagian Deskripsi Bagian 1: Akses dan Pemandangan Awal)\nPerjalanan menuju Pantai Menganti sendiri adalah sebuah petualangan. Jalanan berliku membelah perbukitan karst menyuguhkan pemandangan hutan jati yang meranggas eksotis di musim kemarau, atau menghijau segar di musim hujan. Sesampainya di lokasi, pengunjung akan disambut oleh deretan perahu nelayan yang bersandar rapi di bibir pantai, menambah nuansa autentik kehidupan pesisir. Aroma garam yang terbawa angin sepoi-sepoi langsung menyapa, seolah mengucapkan selamat datang kepada siapa saja yang rindu akan ketenangan.\n\n(Bagian Deskripsi Bagian 2: Keunikan Tebing dan Mercusuar)\nSalah satu daya tarik utama Menganti adalah tebing bidadari. Dari atas tebing ini, hamparan Samudra Hindia terbentang luas tanpa batas. Warna air laut yang bergradasi dari biru tua di tengah, menjadi toska, hingga bening di tepian, menciptakan lukisan alam yang sempurna. Di sisi lain, terdapat jembatan merah yang menjadi ikon swafoto favorit. Tak jauh dari situ, berdiri kokoh sebuah mercusuar peninggalan masa lalu yang masih berfungsi, memandu para nelayan yang pulang melaut di malam hari. Saat senja tiba, matahari akan perlahan turun di ufuk barat, mengubah langit menjadi kanvas raksasa berwarna jingga keemasan, sebuah momen magis yang dinantikan para pemburu senja.\n\n(Bagian Penutup)\nPantai Menganti bukan sekadar tempat wisata, melainkan sebuah oase ketenangan di tengah hiruk pikuk kehidupan. Keindahan alamnya yang masih terjaga, dipadu dengan keramahan penduduk lokal, menjadikannya destinasi yang wajib dikunjungi setidaknya sekali seumur hidup. Mengunjungi Menganti adalah tentang merayakan kebesaran Tuhan melalui ciptaan-Nya yang luar biasa indah.`,
        `JUDUL: KEMEGAHAN CANDI BOROBUDUR DI PAGI HARI\n\nCandi Borobudur, sebuah monumen Buddha terbesar di dunia, berdiri megah di tengah lembah Kedu, Jawa Tengah. Bangunan ini bukan sekadar tumpukan batu andesit, melainkan sebuah kitab suci raksasa yang terpahat dalam relief-relief penuh makna. Dibangun pada abad ke-8 masa pemerintahan Wangsa Syailendra, Borobudur didesain dengan arsitektur punden berundak yang melambangkan tingkatan alam semesta dalam filosofi Buddha: Kamadhatu, Rupadhatu, dan Arupadhatu.\n\n(Bagian Deskripsi Bagian)\nSaat matahari mulai menyingsing di ufuk timur, siluet stupa induk Borobudur tampak magis berlatarkan Gunung Merapi dan Merbabu yang gagah. Kabut tipis yang menyelimuti pepohonan di sekitar candi perlahan menghilang, menyingkap detail relief yang menceritakan kisah Karmawibhangga hingga Lalitavistara. Setiap panel batu seolah berbicara, mengisahkan perjalanan hidup manusia dari keterikatan hawa nafsu menuju pencerahan sempurna. Di tingkat Arupadhatu, stupa-stupa berlubang menyembunyikan arca Buddha di dalamnya, menciptakan permainan cahaya dan bayangan yang dramatis saat sinar mentari menerobos masuk.\n\n(Bagian Penutup)\nKemegahan Borobudur tidak hanya terletak pada fisiknya, tetapi pada atmosfer spiritual yang dipancarkannya. Berada di puncaknya memberikan rasa kedamaian yang sulit dilukiskan kata-kata. Borobudur adalah bukti kecerdasan nenek moyang bangsa Indonesia dalam bidang arsitektur, seni, dan spiritualitas yang harus terus kita jaga kelestariannya sebagai warisan peradaban dunia.`
      ]
    };
  } else if (topik.includes("Berita")) {
    texts = {
      "Teks Berita": [
        `JUDUL: BANJIR BANDANG TERJANG KABUPATEN DEMAK, RIBUAN WARGA MENGUNGSI\n\nDEMAK - Hujan deras yang mengguyur wilayah Kabupaten Demak dan sekitarnya selama tiga hari berturut-turut mengakibatkan tanggul Sungai Wulan jebol pada Senin dini hari (12/02). Jebolnya tanggul ini memicu banjir bandang yang merendam lima kecamatan di wilayah tersebut, yakni Kecamatan Karanganyar, Gajah, Wonosalam, Karangawen, dan Kebonagung. Ketinggian air bervariasi mulai dari 50 sentimeter hingga mencapai atap rumah warga di titik terparah.\n\n(Kronologis Kejadian)\nMenurut Badan Penanggulangan Bencana Daerah (BPBD) Kabupaten Demak, air mulai masuk ke permukiman warga sekitar pukul 02.00 WIB saat sebagian besar warga sedang tertidur lelap. Arus air yang deras membawa material lumpur dan sampah, membuat proses evakuasi menjadi terkendala. "Suaranya gemuruh seperti ombak, tiba-tiba air sudah masuk rumah setinggi dada orang dewasa," ungkap Sutrisno, salah satu warga terdampak di Desa Ketanjung. Tim SAR gabungan dari TNI, Polri, dan relawan segera diterjunkan ke lokasi untuk mengevakuasi lansia dan balita menggunakan perahu karet.\n\n(Dampak dan Penanganan)\nBerdasarkan data sementara, tercatat lebih dari 8.000 jiwa terpaksa mengungsi ke posko-posko darurat yang didirikan di balai desa dan sekolah-sekolah yang aman dari banjir. Kerugian materiil diperkirakan mencapai miliaran rupiah, mengingat ribuan hektar sawah siap panen juga turut terendam, mengancam gagal panen bagi para petani. Pemerintah Kabupaten Demak telah menetapkan status tanggap darurat bencana selama 14 hari ke depan. Bantuan berupa makanan siap saji, selimut, dan obat-obatan mulai didistribusikan, namun warga masih membutuhkan pasokan air bersih dan perlengkapan bayi yang mendesak.`
      ]
    };
  } else if (topik.includes("Puisi")) {
    texts = {
      "Teks Puisi": [
        `JUDUL: DIPONEGORO\nKarya: Chairil Anwar\n\nDi masa pembangunan ini\nTuan hidup kembali\nDan bara kagum menjadi api\n\nDi depan sekali tuan menanti\nTak gentar. Lawan banyaknya seratus kali.\nPedang di kanan, keris di kiri\nBerselempang semangat yang tak bisa mati.\n\nMAJU\n\nIni barisan tak bergenderang-berpalu\nKepercayaan tanda menyerbu.\n\nSekali berarti\nSudah itu mati.\n\nMAJU\n\nBagimu Negeri\nMenyediakan api.\n\nPunah di atas menghamba\nBinasa di atas ditindas\nSesungguhnya jalan ajal baru tercapai\nJika hidup harus merasai\n\nMaju\nSerbu\nSerang\nTerjang\n\n(Analisis)\nPuisi di atas menggambarkan semangat patriotisme Pangeran Diponegoro yang tak gentar melawan penjajah. Penggunaan diksi seperti "bara", "api", "pedang", "keris" menguatkan suasana perjuangan yang heroik.`
      ]
    };
  } else if (topik.includes("Pidato")) {
    texts = {
      "Teks Pidato": [
        `JUDUL: GENERASI MUDA DAN TANTANGAN DIGITAL\n\nAssalamu’alaikum Warahmatullahi Wabarakatuh,\nSelamat pagi dan salam sejahtera bagi kita semua.\n\nYang terhormat Bapak Kepala Sekolah,\nBapak/Ibu Guru yang saya hormati,\nSerta teman-teman seperjuangan yang saya banggakan.\n\nPuji syukur marilah kita panjatkan kehadirat Tuhan Yang Maha Esa, karena atas limpahan rahmat-Nya kita dapat berkumpul di pagi yang cerah ini dalam keadaan sehat walafiat.\n\nHadirin yang berbahagia,\nBerbicara tentang generasi muda hari ini, tak bisa lepas dari dunia digital. Kita lahir dan tumbuh di era di mana informasi mengalir deras bak air bah. Gawai di tangan kita bukan lagi sekadar alat komunikasi, melainkan jendela dunia. Namun, pertanyaannya adalah: apakah kita yang mengendalikan teknologi, atau teknologi yang mengendalikan kita?\n\n(Isi Pidato)\nMedia sosial, teman-teman, ibarat pisau bermata dua. Di satu sisi, ia mendekatkan yang jauh, memudahkan belajar, dan membuka peluang kreativitas tanpa batas. Kita bisa melihat teman kita berprestasi di kancah internasional hanya lewat layar kaca. Namun, di sisi lain, ia juga membawa ancaman. Hoaks merajalela, perundungan siber (cyberbullying) menghantui, dan kecanduan gawai membuat kita lupa bersosialisasi secara nyata. Data menunjukkan bahwa rata-rata remaja menghabiskan lebih dari 5 jam sehari menatap layar. Waktu yang seharusnya bisa digunakan untuk membaca buku, berolahraga, atau berdiskusi dengan orang tua, habis terbuang sia-sia hanya untuk menggulir beranda tanpa tujuan.\n\nOleh karena itu, saya mengajak teman-teman semua untuk menjadi "Pengguna Cerdas". Mari saring sebelum sharing. Mari gunakan internet untuk berkarya, bukan mencela. Jadikan teknologi sebagai sayap untuk terbang meraih mimpi, bukan rantai yang membelenggu kaki kita dalam kemalasan.\n\n(Penutup)\nDemikian yang dapat saya sampaikan. Semoga kita semua menjadi generasi emas yang mampu menaklukkan tantangan zaman. Terima kasih atas perhatiannya.\n\nWassalamu’alaikum Warahmatullahi Wabarakatuh.`
      ]
    };
  } else if (topik.includes("Fantasi")) {
    texts = {
      "Teks Fantasi": [
        `JUDUL: CERMIN AJAIB DAN KOTA YANG HILANG\n\nDi sebuah loteng tua yang penuh debu, Rara menemukan sebuah cermin berbingkai perak ukiran naga. Konon, cermin itu milik nenek buyutnya yang seorang penjelajah waktu. Iseng, Rara mengusap permukaan cermin yang buram itu dengan ujung bajunya. Tiba-tiba, permukaan cermin bergelombang seperti air kolam yang dilempar batu. Cahaya kebiruan memancar menyilaukan mata.\n\n"Wuss!" Rara merasakan tubuhnya tersedot. Saat ia membuka mata, loteng berdebu itu lenyap. Ia kini berdiri di tengah pasar yang ramai, namun orang-orangnya mengenakan jubah sutra melayang dan kendaraan mereka adalah kereta kuda tanpa kuda yang melayang di udara. "Selamat datang di Kota Atlantika," sapa seorang kurcaci bertopi caping yang melintas di depannya.\n\nRara terbelalak. Langit di kota itu berwarna ungu dengan dua bulan sabit menggantung indah. Ia sadar, ia telah terlempar ke dimensi lain. Petualangan Rara mencari jalan pulang pun dimulai, dengan bantuan peta bintang yang diberikan sang kurcaci, ia harus memecahkan teka-teki Ratu Kegelapan yang menguasai menara waktu sebelum gerbang dimensi tertutup selamanya saat bulan kembar bersatu.`
      ]
    };
  } else if (topik.includes("Surat")) {
    texts = {
      "Teks Surat": [
        `SURAT PRIBADI\n\nMalang, 12 Mei 2025\n\nUntuk Sahabatku, Dinda\nDi Jakarta\n\nHalo Dinda! Apa kabar? Semoga kamu dan keluargamu sehat selalu ya di sana. Aku di Malang baik-baik saja, meski sekarang sedang musim hujan terus.\n\nDin, aku menulis surat ini karena kangen banget sama masa-masa kita SD dulu. Ingat nggak waktu kita hujan-hujanan pulang sekolah sampai dimarahi ibu? Hahaha. Oh ya, liburan semester nanti aku berencana ke Jakarta lho! Kalau jadi, aku ingin sekali mampir ke rumahmu. Kita bisa jalan-jalan ke Kota Tua atau Monas seperti rencanamu dulu. Balas suratku ya, Din. Aku tunggu kabar baik darimu.\n\nSalam rindu,\n\nSahabatmu,\nRina\n\n------------------------------------------------\n\nSURAT DINAS\n\nPEMERINTAH KABUPATEN BANYUMAS\nDINAS PENDIDIKAN\nSMP NEGERI 1 BATURRADEN\nJalan Raya Baturraden Km 12, Banyumas\n\nNomor : 005/123/SMP/2025\nLampiran : -\nHal : Undangan Rapat Wali Murid\n\n20 Juli 2025\n\nYth. Bapak/Ibu Wali Murid Kelas 7\nDi Tempat\n\nDengan hormat,\nSehubungan dengan akan dilaksanakannya kegiatan Projek Penguatan Profil Pelajar Pancasila (P5) tema "Gaya Hidup Berkelanjutan", kami mengundang Bapak/Ibu untuk hadir pada:\n\nHari/Tanggal : Sabtu, 25 Juli 2025\nWaktu : 08.00 WIB - Selesai\nTempat : Aula SMP Negeri 1 Baturraden\nAcara : Sosialisasi Program P5\n\nMengingat pentingnya acara ini, kami mengharapkan kehadiran Bapak/Ibu tepat pada waktunya. Atas perhatian dan kerjasamanya, kami ucapkan terima kasih.\n\nKepala Sekolah,\n\n(Tanda Tangan)\n\nDrs. Budi Santoso, M.Pd.`
      ]
    };
  } else if (topik.includes("LHO") || topik.includes("Laporan")) {
    texts = {
      "Teks LHO": [
        `JUDUL: BUNGA BANGKAI (Amorphophallus titanum)\n\n(Definisi Umum)\nBunga bangkai atau Amorphophallus titanum adalah tumbuhan endemik dari Sumatera, Indonesia, yang dikenal sebagai tumbuhan dengan bunga majemuk terbesar di dunia. Dinamakan "bunga bangkai" karena saat mekar, bunga ini mengeluarkan aroma busuk yang kuat menyerupai bau bangkai untuk menarik serangga penyerbuk seperti kumbang kotoran dan lalat daging.\n\n(Deskripsi Bagian)\nTumbuhan ini memiliki dua fase dalam siklus hidupnya yang muncul secara bergantian, yaitu fase vegetatif (daun) dan fase generatif (bunga). Pada fase vegetatif, muncul batang tunggal dan daun yang menyerupai pohon pepaya. Tingginya bisa mencapai 6 meter. Setelah beberapa tahun, organ vegetatif ini layu dan umbinya akan dorman (tidur). Jika cadangan makanan di umbi cukup, maka akan muncul bunga raksasa. Bunga ini terdiri dari tongkol (spadix) yang menjulang tinggi dan seludang (spatha) yang merekah melingkarinya. Warna seludang merah hati, sedangkan tongkolnya kekuningan.\n\n(Simpulan/Manfaat)\nSelain keunikannya, bunga bangkai kini menjadi salah satu ikon konservasi flora Indonesia. Keberadaannya di kebun raya sering menjadi daya tarik wisata edukasi. Meski bau, tumbuhan ini memiliki peran penting dalam ekosistem hutan hujan tropis sebagai penyeimbang rantai makanan serangga pengurai.`
      ]
    };
  } else if (topik.includes("Eksplanasi")) {
    texts = {
      "Teks Eksplanasi": [
        `JUDUL: PROSES TERJADINYA PELANGI\n\n(Pernyataan Umum)\nPelangi adalah fenomena optik dan meteorologi yang berupa lengkungan spektrum warna-warni di langit yang tampak berseberangan dengan matahari. Pelangi biasanya muncul setelah hujan reda saat sinar matahari bersinar kembali.\n\n(Deretan Penjelas)\nPelangi terjadi karena proses pembiasan, pemantulan, dan penguraian cahaya matahari oleh tetes-tetes air hujan. Cahaya matahari yang terlihat putih sebenarnya merupakan gabungan dari berbagai warna cahaya (polikromatik). Ketika sinar matahari mengenai tetesan air hujan, cahaya tersebut dibiaskan atau dibelokkan masuk ke tengah tetesan air. Di dalam tetesan air, cahaya tersebut dipantulkan kembali. Saat keluar dari tetesan air, cahaya tersebut dibiaskan lagi dan terurai menjadi spektrum warna: merah, jingga, kuning, hijau, biru, nila, dan ungu. Warna merah memiliki panjang gelombang paling panjang sehingga berada di lengkungan paling luar, sedangkan ungu di paling dalam.\n\n(Interpretasi)\nJadi, pelangi hanya dapat dilihat jika kita berdiri membelakangi matahari dan menghadap ke arah hujan. Pelangi adalah bukti indah dari hukum fisika tentang sifat cahaya.`
      ]
    };
  } else if (topik.includes("Prosedur")) {
    texts = {
      "Teks Prosedur": [
        `JUDUL: CARA MEMBUAT ECOCAMPURAN PEMBERSIH LANTAI ALAMI\n\nDi tengah maraknya penggunaan bahan kimia rumah tangga, membuat pembersih lantai alami dari sisa kulit buah (Eco-Enzyme) menjadi alternatif bijak. Selain hemat, cairan ini ampuh membasmi kuman.\n\n(Alat dan Bahan)\n1. Wadah plastik bermulut lebar.\n2. Air bersih 1 liter.\n3. Gula merah 100 gram.\n4. Kulit buah segar (jeruk/nanas) 300 gram.\n\n(Langkah-Langkah)\n1. Bersihkan wadah plastik. Jangan gunakan wadah kaca agar tidak pecah karena gas fermentasi.\n2. Larutkan gula merah dengan air di dalam wadah.\n3. Masukkan potongan kulit buah, pastikan terendam air.\n4. Tutup rapat wadah (anaerob). Simpan di tempat teduh selama 3 bulan.\n5. Pada minggu pertama, buka tutup wadah sebentar setiap hari untuk membuang gas.\n6. Setelah 3 bulan, saring cairan. Eco-enzyme siap digunakan sebagai pembersih lantai.`
      ]
    };
  } else {
    // Default Fallback
    texts = {
      "Umum": [
        `JUDUL: PENTINGNYA MEMAHAMI ${topik.toUpperCase()} DI ERA DIGITAL\n\n(Bagian Pembuka)\nDalam dinamika perkembangan informasi saat ini, pemahaman mendalam mengenai ${topik} menjadi keterampilan literasi yang esensial. ${topik} tidak hanya hadir sebagai materi pelajaran di sekolah, tetapi merupakan representasi dari cara kita memproses informasi.\n\n(Bagian Isi)\nSecara struktural, ${topik} memiliki karakteristik unik. Misalnya, dalam konteks sosial, kemampuan menyusun ${topik} sering menjadi indikator kompetensi komunikasi seseorang. Data menunjukkan bahwa individu yang menguasai struktur ${topik} cenderung lebih mampu berpikir kritis.\n\n(Bagian Penutup)\nOleh karena itu, mempelajari ${topik} bukan sekadar menghafal definisi. Ia adalah tentang melatih pola pikir yang sistematis dan logis.`
      ]
    };
  }

  // Pilih teks berdasarkan variasi (jika ada variasi pertemuan)
  const categoryTexts = Object.values(texts)[0];
  return categoryTexts[variation % categoryTexts.length];
};

// --- FUNGSI BARU: RANGKUMAN MATERI LENGKAP ---
const getMaterialSummary = (topik) => {
  return (
    <div className="text-justify space-y-4 border p-6 bg-white shadow-sm">
       <h4 className="font-bold text-center text-xl underline mb-4">RANGKUMAN MATERI: {topik.toUpperCase()}</h4>
       
       <div>
         <h5 className="font-bold border-b border-gray-400 mb-1">A. Pengertian</h5>
         <p className="text-sm leading-relaxed">
           {topik} adalah jenis teks yang berfungsi untuk menyampaikan ide, gagasan, atau informasi secara spesifik sesuai dengan tujuan komunikatifnya. 
           Pemahaman terhadap teks ini penting untuk membangun literasi fungsional siswa dalam kehidupan sehari-hari.
         </p>
       </div>

       <div>
         <h5 className="font-bold border-b border-gray-400 mb-1">B. Jenis-Jenis</h5>
         <ul className="list-disc pl-5 text-sm leading-relaxed">
           <li><strong>Jenis Berdasarkan Isi:</strong> Dibedakan menjadi fiksi (imajinatif) dan nonfiksi (faktual).</li>
           <li><strong>Jenis Berdasarkan Media:</strong> Dapat berupa teks tulis, lisan (audio), maupun multimodal (visual/audiovisual).</li>
         </ul>
       </div>

       <div>
         <h5 className="font-bold border-b border-gray-400 mb-1">C. Tujuan Komunikatif</h5>
         <p className="text-sm leading-relaxed">
           Tujuan utama dari {topik} adalah untuk memberikan pemahaman, mempengaruhi pembaca/pendengar, atau memberikan hiburan/pengalaman estetis tergantung pada konteks penggunaannya.
         </p>
       </div>

       <div>
         <h5 className="font-bold border-b border-gray-400 mb-1">D. Ciri Umum</h5>
         <ul className="list-disc pl-5 text-sm leading-relaxed">
           <li>Memiliki struktur yang baku dan sistematis.</li>
           <li>Menggunakan ragam bahasa yang sesuai dengan target pembaca (formal/santai).</li>
           <li>Fokus pada penyampaian pesan yang jelas dan runut.</li>
         </ul>
       </div>

       <div>
         <h5 className="font-bold border-b border-gray-400 mb-1">E. Struktur Teks & Penjelasan</h5>
         <div className="text-sm leading-relaxed grid grid-cols-1 gap-2">
            <div className="bg-gray-50 p-2 rounded">
              <strong>1. Bagian Pembuka (Orientasi/Pernyataan Umum):</strong>
              <p>Bagian pengenalan topik atau latar belakang masalah yang akan dibahas.</p>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <strong>2. Bagian Isi (Deskripsi Bagian/Deretan Penjelas/Argumen):</strong>
              <p>Inti dari teks yang memuat detail informasi, urutan peristiwa, atau rangkaian argumen pendukung.</p>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <strong>3. Bagian Penutup (Reorientasi/Simpulan):</strong>
              <p>Penegasan ulang, saran, atau kesimpulan dari seluruh pembahasan.</p>
            </div>
         </div>
       </div>

       <div>
         <h5 className="font-bold border-b border-gray-400 mb-1">F. Kaidah Kebahasaan & Contoh</h5>
         <table className="w-full text-sm border-collapse border border-gray-300">
           <thead>
             <tr className="bg-gray-100">
               <th className="border border-gray-300 p-1">Unsur Bahasa</th>
               <th className="border border-gray-300 p-1">Penjelasan</th>
               <th className="border border-gray-300 p-1">Contoh dalam Kalimat</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td className="border border-gray-300 p-1 font-semibold">Konjungsi (Kata Hubung)</td>
               <td className="border border-gray-300 p-1">Kata yang menghubungkan antarkata atau antarkalimat.</td>
               <td className="border border-gray-300 p-1 italic">"Kemudian, air dimasukkan..." (Temporal), "Karena hujan, banjir terjadi..." (Kausalitas).</td>
             </tr>
             <tr>
               <td className="border border-gray-300 p-1 font-semibold">Kata Teknis</td>
               <td className="border border-gray-300 p-1">Istilah khusus yang berkaitan dengan bidang topik.</td>
               <td className="border border-gray-300 p-1 italic">Ekosistem, Fotosintesis, Reboisasi (Topik Lingkungan).</td>
             </tr>
             <tr>
               <td className="border border-gray-300 p-1 font-semibold">Kalimat Efektif</td>
               <td className="border border-gray-300 p-1">Kalimat yang padat, jelas, dan sesuai ejaan (PUEBI).</td>
               <td className="border border-gray-300 p-1 italic">"Siswa harus rajin belajar." (Bukan: Para siswa-siswa harus rajin belajar).</td>
             </tr>
           </tbody>
         </table>
       </div>
    </div>
  );
};

// --- HELPER FUNCTIONS ---

const generateIntroductionSteps = (topik, meetingIndex) => {
  if (meetingIndex === 0) {
    return [
      "Guru membuka pembelajaran dengan mengucapkan salam, mengajak berdoa bersama dipimpin ketua kelas, dan mengecek kehadiran siswa secara seksama. (Berkesadaran)",
      "Guru memastikan kesiapan fisik dan psikis siswa, termasuk kebersihan kelas dan kerapian seragam untuk menciptakan suasana belajar yang nyaman. (Berkesadaran)",
      "Guru melakukan pemeriksaan perasaan siswa (Check-in) menggunakan teknik roda emosi atau simbol jari untuk mengetahui kondisi emosional awal siswa. (Berkesadaran)",
      "Guru memimpin kegiatan Ice Breaking yang relevan dan menyenangkan untuk membangkitkan semangat dan fokus siswa sebelum masuk materi inti. (Menggembirakan)",
      "Guru melakukan apersepsi dengan mengaitkan materi pertemuan sebelumnya atau pengalaman sehari-hari siswa dengan materi " + topik + " yang akan dipelajari. (Bermakna)",
      "Guru mengajukan pertanyaan pemantik awal untuk memancing rasa ingin tahu dan nalar kritis siswa terhadap topik pembahasan. (Bermakna)",
      "Guru menyampaikan Tujuan Pembelajaran (TP) secara jelas dan cakupan materi yang akan dipelajari pada pertemuan ini. (Bermakna)",
      "Guru menjelaskan manfaat praktis (pemahaman bermakna) mempelajari " + topik + " bagi kehidupan siswa agar termotivasi belajar. (Bermakna)",
      "Guru menyampaikan teknik penilaian yang akan digunakan (sikap, pengetahuan, keterampilan) selama proses pembelajaran berlangsung. (Transparan)"
    ];
  } else {
    return [
      "Guru membuka kelas dengan salam hangat dan mempersilakan ketua kelas memimpin doa untuk memulai pembelajaran dengan khidmat. (Berkesadaran)",
      "Guru memeriksa kehadiran dan kesiapan siswa, memastikan semua siswa membawa perlengkapan belajar yang dibutuhkan untuk kegiatan lanjutan. (Disiplin)",
      "Guru melakukan review singkat (kilas balik) terhadap progres kegiatan atau materi yang telah dibahas pada pertemuan sebelumnya. (Apersepsi)",
      "Guru meminta perwakilan siswa menceritakan kendala atau temuan menarik yang didapat dari pertemuan lalu terkait " + topik + ". (Komunikasi)",
      "Guru menghubungkan capaian pertemuan lalu dengan target kegiatan hari ini agar pembelajaran berkesinambungan. (Koherensi)",
      "Guru menyampaikan tujuan spesifik pertemuan ini (misal: analisis mendalam, penyusunan draf, atau presentasi karya). (Tujuan)",
      "Guru memberikan motivasi singkat atau ice breaking sederhana untuk menyegarkan fokus siswa sebelum masuk ke kegiatan inti yang lebih intensif. (Menggembirakan)"
    ];
  }
};

const generateClosingSteps = (topik, meetingIndex) => {
  return [
    "Siswa bersama guru menyimpulkan poin-poin utama atau progres yang telah dicapai dalam kegiatan pembelajaran hari ini. (Sintesis)",
    "Siswa melakukan refleksi diri mengenai hal yang sudah dipahami, hal yang masih membingungkan, dan perasaan selama belajar. (Refleksi)",
    "Guru memberikan umpan balik (feedback) konstruktif terhadap kinerja individu maupun kelompok selama proses pembelajaran. (Evaluasi)",
    "Guru memberikan apresiasi kepada siswa atau kelompok yang menunjukkan partisipasi aktif dan kerjasama tim yang baik. (Motivasi)",
    "Siswa menyimak informasi mengenai tindak lanjut atau persiapan yang harus dilakukan untuk pertemuan berikutnya. (Tindak Lanjut)",
    "Guru mengingatkan siswa untuk menjaga kebersihan kelas sebelum meninggalkannya sebagai wujud tanggung jawab lingkungan. (Gotong Royong)",
    "Guru menutup kegiatan pembelajaran dengan doa bersama dan salam penutup. (Spiritual)"
  ];
};

const generateContextualSyntax = (model, topik, meetingIndex, elemen) => {
  const meetingFocus = [
    "Identifikasi & Eksplorasi (Pemahaman Dasar)",
    "Analisis & Elaborasi (Pendalaman Struktur/Bahasa)",
    "Perancangan & Pembuatan (Drafting/Praktik)",
    "Evaluasi & Publikasi (Finalisasi/Review)"
  ][meetingIndex] || "Kegiatan Lanjutan";

  const isProductive = elemen.includes("Menulis") || elemen.includes("Berbicara");

  // --- LOGIC: Tentukan "Aktivitas Kunci" berdasarkan Pertemuan & Elemen (Sesuai LKPD) ---
  let detailedActivity = "";
  if (elemen.includes("Membaca") || elemen.includes("Menyimak")) {
     if (meetingIndex === 0) {
        detailedActivity = "membaca/menyimak teks stimulus di LKPD, lalu menandai bagian-bagian struktur (pembuka, isi, penutup) dan mencatat ide pokok setiap paragraf";
     } else if (meetingIndex === 1) {
        detailedActivity = "menelaah unsur kebahasaan (konjungsi, kata teknis, majas) dalam teks dan membandingkannya dengan teks lain untuk menemukan perbedaan gaya penulisan";
     } else {
        detailedActivity = "menilai akurasi dan kualitas informasi dalam teks, serta menuliskan tanggapan kritis atau refleksi yang menghubungkan isi teks dengan realitas";
     }
  } else if (elemen.includes("Menulis")) {
     if (meetingIndex === 0) {
        detailedActivity = "melakukan curah pendapat (brainstorming) untuk menentukan tema spesifik, tujuan penulisan, dan sasaran pembaca, serta mengumpulkan data awal";
     } else if (meetingIndex === 1) {
        detailedActivity = "menuangkan ide-ide pokok ke dalam peta pikiran (mind map) atau kerangka karangan (outline) yang runtut sesuai struktur teks";
     } else if (meetingIndex === 2) {
        detailedActivity = "mengembangkan kerangka karangan menjadi draf tulisan utuh dengan memperhatikan kepaduan antarparagraf dan kaidah kebahasaan";
     } else {
        detailedActivity = "menukarkan draf tulisan dengan teman untuk disunting (peer-editing), memperbaiki kesalahan, dan memfinalisasi tulisan untuk dipublikasikan";
     }
  } else if (elemen.includes("Berbicara")) {
     if (meetingIndex === 0) {
        detailedActivity = "merancang konsep pembicaraan meliputi topik, tujuan, dan analisis audiens, serta mengumpulkan materi pendukung";
     } else if (meetingIndex === 1) {
        detailedActivity = "menyusun naskah pidato/presentasi atau catatan kecil (cue card) yang memuat poin-poin penting secara sistematis";
     } else if (meetingIndex === 2) {
        detailedActivity = "berlatih vokal, intonasi, gestur, dan ekspresi wajah di depan cermin atau teman sebaya menggunakan rubrik latihan";
     } else {
        detailedActivity = "tampil mempresentasikan hasil karya di depan kelas secara bergantian dan merespons pertanyaan/tanggapan dari audiens";
     }
  }

  if (model.includes("PBL")) {
    return [
      {
        phase: `1. Orientasi (${meetingFocus})`,
        steps: [
          `Guru menyajikan masalah kontekstual yang relevan dengan ${detailedActivity}.`,
          `Siswa mengamati dan memahami masalah yang disampaikan guru terkait tugas LKPD.`,
          `Siswa mengajukan pertanyaan kritis mengenai langkah-langkah penyelesaian masalah tersebut.`,
          `Guru menjelaskan tujuan aktivitas ${detailedActivity} dalam konteks kehidupan nyata.`
        ]
      },
      {
        phase: `2. Organisasi Belajar`,
        steps: [
          `Siswa berkumpul dalam kelompok untuk membagi tugas melakukan ${detailedActivity}.`,
          `Setiap anggota kelompok mempelajari petunjuk pengerjaan di LKPD.`,
          `Guru memastikan setiap siswa memahami peran masing-masing dalam kelompok.`
        ]
      },
      {
        phase: `3. Penyelidikan`,
        steps: [
          `Siswa mulai melakukan penyelidikan atau pengumpulan informasi untuk mendukung kegiatan ${detailedActivity}.`,
          `Kelompok mendiskusikan temuan mereka dan mencatatnya di lembar kerja.`,
          `Guru berkeliling memberikan bimbingan teknis kepada kelompok yang kesulitan melakukan ${detailedActivity}.`
        ]
      },
      {
        phase: `4. Penyajian Karya`,
        steps: [
          `Kelompok menyusun laporan atau hasil kerja dari aktivitas ${detailedActivity}.`,
          `Siswa mempresentasikan hasil ${detailedActivity} di depan kelas untuk mendapatkan masukan.`,
          `Kelompok lain memberikan tanggapan konstruktif terhadap hasil kerja temannya.`
        ]
      },
      {
        phase: `5. Evaluasi Proses`,
        steps: [
          `Guru dan siswa merefleksikan proses ${detailedActivity} yang telah dilakukan.`,
          `Guru memberikan penguatan terhadap konsep-konsep kunci yang ditemukan selama aktivitas.`,
          `Siswa memperbaiki hasil kerjanya berdasarkan masukan dari guru dan teman.`
        ]
      }
    ];
  } else if (model.includes("PjBL")) {
     const pjblPhases = [
        [
            { phase: "1. Pertanyaan Mendasar", steps: [`Guru memberikan pertanyaan pemantik utama yang mengarahkan siswa untuk memulai ${detailedActivity}.`, `Siswa mengeksplorasi ide proyek dan relevansinya dengan materi.`, `Guru menjelaskan tujuan akhir proyek.`] },
            { phase: "2. Perencanaan", steps: [`Siswa menyusun desain dan langkah kerja untuk menyelesaikan ${detailedActivity}.`, `Kelompok membagi tugas dan peran anggota.`, `Guru memvalidasi rencana kerja kelompok.`] }
        ],
        [
            { phase: "3. Menyusun Jadwal", steps: [`Siswa membuat timeline pengerjaan proyek, termasuk target penyelesaian ${detailedActivity}.`, `Kelompok menentukan deadline untuk setiap tahapan.`, `Guru memeriksa rasionalitas jadwal yang disusun siswa.`] },
            { phase: "4. Monitoring Awal", steps: [`Guru memantau progress siswa dalam melakukan ${detailedActivity}.`, `Siswa berkonsultasi tentang kendala teknis yang dihadapi.`, `Kelompok mencatat progres harian dalam logbook.`] }
        ],
        [
            { phase: "4. Monitoring Lanjut", steps: [`Siswa melanjutkan proses ${detailedActivity} ke tahap penyempurnaan.`, `Guru memastikan kualitas hasil kerja sesuai kriteria penilaian.`, `Kelompok melakukan pengecekan ulang terhadap produk.`] },
            { phase: "5. Uji Coba Internal", steps: [`Kelompok melakukan uji coba atau reviu mandiri terhadap hasil ${detailedActivity}.`, `Siswa mencatat masukan perbaikan.`, `Kelompok melakukan revisi berdasarkan hasil uji coba.`] }
        ],
        [
             { phase: "5. Menguji Hasil (Publik)", steps: [`Siswa memamerkan hasil akhir dari rangkaian kegiatan ${detailedActivity}.`, `Audiens (siswa lain/guru) memberikan apresiasi dan penilaian.`, `Siswa menjawab pertanyaan terkait produk mereka.`] },
             { phase: "6. Evaluasi Pengalaman", steps: [`Siswa merefleksikan seluruh proses pengerjaan proyek.`, `Kelompok mendiskusikan keberhasilan dan hambatan selama melakukan ${detailedActivity}.`, `Guru memberikan feedback komprehensif.`] }
        ]
     ];
     return pjblPhases[meetingIndex] || pjblPhases[3];
  } else if (model.includes("Discovery")) {
    return [
        { phase: "1. Pemberian Rangsangan", steps: [`Guru memberikan stimulus yang memancing siswa untuk melakukan ${detailedActivity}.`, `Siswa mengamati stimulus dan mengidentifikasi hal-hal relevan.`, `Guru mengajukan pertanyaan untuk memfokuskan perhatian siswa.`] },
        { phase: "2. Identifikasi Masalah", steps: [`Siswa mengidentifikasi masalah utama yang harus dipecahkan melalui kegiatan ${detailedActivity}.`, `Siswa merumuskan hipotesis atau dugaan sementara.`, `Guru membimbing perumusan masalah agar spesifik.`] },
        { phase: "3. Pengumpulan Data", steps: [`Siswa mengumpulkan informasi dan bukti-bukti yang diperlukan untuk ${detailedActivity}.`, `Guru memfasilitasi sumber belajar yang relevan.`, `Siswa mencatat data hasil temuan dengan sistematis.`] },
        { phase: "4. Pengolahan Data", steps: [`Siswa mengolah data dan informasi untuk menyelesaikan tugas ${detailedActivity}.`, `Kelompok berdiskusi untuk menganalisis temuan mereka.`, `Guru membimbing proses analisis agar sesuai konsep.`] },
        { phase: "5. Pembuktian", steps: [`Siswa memverifikasi hasil ${detailedActivity} dengan teori atau referensi lain.`, `Kelompok mendiskusikan kesesuaian hasil kerja dengan hipotesis awal.`, `Guru mengecek validitas hasil kerja siswa.`] },
        { phase: "6. Menarik Kesimpulan", steps: [`Siswa menyimpulkan hasil dari kegiatan ${detailedActivity}.`, `Perwakilan kelompok mempresentasikan kesimpulan di depan kelas.`, `Guru memberikan penguatan materi.`] }
    ];
  } else if (model.includes("Inquiry")) {
    return [
        { phase: "1. Orientasi", steps: [`Guru menjelaskan tujuan pembelajaran dan mengajak siswa bersiap melakukan ${detailedActivity}.`, `Siswa menyimak prosedur kegiatan inkuiri.`, `Guru memotivasi siswa untuk aktif.`] },
        { phase: "2. Merumuskan Masalah", steps: [`Siswa merumuskan masalah penelitian yang akan dijawab melalui ${detailedActivity}.`, `Guru memastikan rumusan masalah dapat diteliti.`, `Siswa mengajukan pertanyaan investigatif.`] },
        { phase: "3. Merumuskan Hipotesis", steps: [`Siswa menyusun jawaban sementara terkait masalah yang akan dipecahkan dalam ${detailedActivity}.`, `Guru meminta alasan logis atas hipotesis tersebut.`] },
        { phase: "4. Mengumpulkan Data", steps: [`Siswa melakukan eksplorasi dan pengumpulan data nyata untuk mendukung ${detailedActivity}.`, `Guru memantau keaktifan siswa dalam mencari data.`, `Siswa mencatat temuan di lapangan.`] },
        { phase: "5. Menguji Hipotesis", steps: [`Siswa menganalisis data untuk membuktikan kebenaran hipotesis dalam konteks ${detailedActivity}.`, `Kelompok mendiskusikan temuan data.`, `Siswa menarik kesimpulan sementara.`] },
        { phase: "6. Merumuskan Kesimpulan", steps: [`Siswa menyimpulkan hasil penyelidikan dari aktivitas ${detailedActivity}.`, `Kelompok mempresentasikan temuan mereka.`, `Guru memberikan umpan balik.`] }
    ];
  } else if (model.includes("STAD")) {
    return [
        { phase: "1. Penyampaian Tujuan", steps: [`Guru menyampaikan tujuan dan memotivasi siswa untuk sukses dalam ${detailedActivity}.`, `Siswa menyimak penjelasan materi pengantar.`] },
        { phase: "2. Penyajian Informasi", steps: [`Guru mendemonstrasikan atau menjelaskan konsep dasar yang diperlukan untuk ${detailedActivity}.`, `Siswa mencatat poin-poin penting.`] },
        { phase: "3. Organisasi Kelompok", steps: [`Siswa bekerja dalam tim untuk menuntaskan tugas ${detailedActivity}.`, `Tutor sebaya membantu anggota yang kesulitan memahami tugas.`, `Guru memfasilitasi kerja tim.`] },
        { phase: "4. Evaluasi", steps: [`Siswa mengerjakan kuis individu terkait pemahaman konsep ${detailedActivity}.`, `Guru memastikan siswa bekerja mandiri saat kuis.`] },
        { phase: "5. Penghargaan", steps: [`Guru menghitung skor tim berdasarkan kemajuan individu dalam memahami ${detailedActivity}.`, `Guru memberikan penghargaan kepada tim terbaik.`] }
    ];
  } else if (model.includes("Jigsaw")) {
    return [
        { phase: "1. Kelompok Asal", steps: [`Siswa dibagi dalam kelompok asal dan membagi sub-materi terkait ${detailedActivity}.`, `Setiap anggota bertanggung jawab atas satu bagian.`] },
        { phase: "2. Kelompok Ahli", steps: [`Siswa dengan sub-materi yang sama berkumpul untuk mendalami bagian ${detailedActivity} tersebut.`, `Kelompok ahli berdiskusi hingga paham benar.`] },
        { phase: "3. Kembali ke Asal", steps: [`Siswa ahli kembali ke kelompok asal dan mengajarkan hasil diskusinya tentang ${detailedActivity}.`, `Anggota lain menyimak dan mencatat.`] },
        { phase: "4. Evaluasi", steps: [`Guru memberikan evaluasi individu mencakup seluruh materi ${detailedActivity}.`, `Siswa merefleksikan proses belajar.`] }
    ];
  } else if (model.includes("TPS")) {
    return [
        { phase: "1. Thinking", steps: [`Guru memberikan pertanyaan atau masalah terkait ${detailedActivity}.`, `Siswa berpikir mandiri untuk mencari solusinya.`] },
        { phase: "2. Pairing", steps: [`Siswa berpasangan untuk mendiskusikan hasil pemikiran mereka tentang ${detailedActivity}.`, `Pasangan menyatukan ide-ide terbaik.`] },
        { phase: "3. Sharing", steps: [`Pasangan berbagi hasil diskusi mereka tentang ${detailedActivity} ke seluruh kelas.`, `Guru memfasilitasi diskusi kelas.`] }
    ];
  } else if (model.includes("NHT")) {
    return [
        { phase: "1. Penomoran", steps: [`Setiap siswa dalam kelompok diberi nomor.`, `Guru memberikan tugas terkait ${detailedActivity} kepada kelompok.`] },
        { phase: "2. Mengajukan Pertanyaan", steps: [`Guru mengajukan pertanyaan spesifik dari materi ${detailedActivity}.`, `Siswa menyimak pertanyaan dengan baik.`] },
        { phase: "3. Berpikir Bersama", steps: [`Kelompok berdiskusi memastikan semua anggota bisa menjawab soal ${detailedActivity}.`, `Siswa saling mengajari teman sekelompok.`] },
        { phase: "4. Menjawab", steps: [`Guru memanggil nomor tertentu. Siswa dengan nomor tersebut menjawab pertanyaan tentang ${detailedActivity}.`, `Guru memberi poin pada jawaban benar.`] }
    ];
  } else if (model.includes("Picture")) {
    return [
        { phase: "1. Penyampaian Kompetensi", steps: [`Guru menyampaikan kompetensi yang ingin dicapai melalui ${detailedActivity}.`, `Siswa bersiap memperhatikan materi.`] },
        { phase: "2. Presentasi Materi", steps: [`Guru menyajikan materi pengantar.`, `Guru menunjukkan gambar-gambar terkait ${detailedActivity}.`] },
        { phase: "3. Pemasangan Gambar", steps: [`Siswa diminta mengurutkan atau memasangkan gambar sesuai logika ${detailedActivity}.`, `Siswa maju ke depan kelas secara bergantian.`] },
        { phase: "4. Penjajakan", steps: [`Guru menanyakan alasan siswa dalam mengurutkan gambar tersebut.`, `Diskusi kelas membahas konsep di balik gambar.`] },
        { phase: "5. Kesimpulan", steps: [`Guru dan siswa menyimpulkan materi ${detailedActivity} berdasarkan urutan gambar.`, `Siswa mencatat kesimpulan.`] }
    ];
  } else if (model.includes("Make a Match")) {
    return [
        { phase: "1. Persiapan", steps: [`Guru menyiapkan kartu soal dan jawaban terkait ${detailedActivity}.`, `Siswa memegang satu kartu masing-masing.`] },
        { phase: "2. Mencari Pasangan", steps: [`Siswa bergerak mencari pasangan kartu yang cocok dengan materi ${detailedActivity}.`, `Suasana kelas menjadi dinamis.`] },
        { phase: "3. Konfirmasi", steps: [`Pasangan yang terbentuk mempresentasikan kecocokan kartu mereka.`, `Guru dan siswa lain memvalidasi kebenaran materi.`] },
        { phase: "4. Kesimpulan", steps: [`Guru mengulas materi ${detailedActivity} berdasarkan kartu-kartu yang dipelajari.`, `Siswa merangkum poin penting.`] }
    ];
  } else if (model.includes("Examples")) {
    return [
        { phase: "1. Persiapan Contoh", steps: [`Guru menyiapkan contoh gambar/kasus yang benar dan salah terkait ${detailedActivity}.`, `Siswa mengamati contoh tersebut.`] },
        { phase: "2. Diskusi Kelompok", steps: [`Siswa menganalisis mengapa satu contoh benar dan yang lain salah dalam konteks ${detailedActivity}.`, `Kelompok mencatat hasil analisis.`] },
        { phase: "3. Presentasi", steps: [`Perwakilan kelompok memaparkan hasil analisis contoh ${detailedActivity}.`, `Terjadi diskusi kelas.`] },
        { phase: "4. Kesimpulan", steps: [`Guru menyimpulkan prinsip-prinsip ${detailedActivity} dari contoh yang dibahas.`, `Siswa mendapatkan pemahaman konsep yang kuat.`] }
    ];
  } else if (model.includes("Snowball")) {
    return [
        { phase: "1. Pembentukan Kelompok", steps: [`Ketua kelompok mendapat materi ${detailedActivity} dari guru.`, `Ketua menjelaskan materi kepada anggotanya.`] },
        { phase: "2. Pembuatan Soal", steps: [`Siswa membuat pertanyaan terkait ${detailedActivity} di kertas dan meremasnya jadi bola.`, `Siswa bersiap melempar bola.`] },
        { phase: "3. Melempar Bola", steps: [`Siswa saling melempar bola soal.`, `Setiap siswa mengambil satu bola dan menjawab pertanyaan tentang ${detailedActivity} di dalamnya.`] },
        { phase: "4. Evaluasi", steps: [`Guru meminta siswa menjawab pertanyaan secara acak.`, `Guru mengklarifikasi pemahaman siswa tentang ${detailedActivity}.`] }
    ];
  } else if (model.includes("Talking Stick")) {
    return [
        { phase: "1. Persiapan", steps: [`Guru menyiapkan tongkat dan materi ${detailedActivity}.`, `Siswa mempelajari materi sejenak.`] },
        { phase: "2. Permainan", steps: [`Tongkat digulirkan sambil diiringi musik.`, `Siswa bersiap menjawab pertanyaan.`] },
        { phase: "3. Menjawab", steps: [`Musik berhenti, pemegang tongkat menjawab pertanyaan guru tentang ${detailedActivity}.`, `Siswa berlatih berpikir cepat.`] },
        { phase: "4. Kesimpulan", steps: [`Guru menyimpulkan materi ${detailedActivity} dan meluruskan jawaban yang kurang tepat.`, `Refleksi kegiatan.`] }
    ];
  } else if (model.includes("TGT")) {
    return [
        { phase: "1. Penyajian Kelas", steps: [`Guru menjelaskan materi ${detailedActivity}.`, `Siswa memperhatikan poin kunci.`] },
        { phase: "2. Belajar Kelompok", steps: [`Siswa mendalami materi ${detailedActivity} dalam kelompok.`, `Siswa saling menguji pemahaman.`] },
        { phase: "3. Turnamen", steps: [`Siswa bertanding menjawab soal ${detailedActivity} di meja turnamen.`, `Siswa berusaha mengumpulkan poin untuk kelompok.`] },
        { phase: "4. Penghargaan", steps: [`Guru mengumumkan kelompok pemenang berdasarkan skor pemahaman ${detailedActivity}.`, `Pemberian apresiasi.`] }
    ];
  } else {
    // Default fallback
    return [
      { phase: "1. Stimulasi", steps: [`Guru memberikan rangsangan awal untuk memulai ${detailedActivity}.`] },
      { phase: "2. Identifikasi Masalah", steps: [`Siswa mengidentifikasi apa yang harus dilakukan dalam ${detailedActivity}.`] },
      { phase: "3. Pengumpulan Data", steps: [`Siswa mencari informasi pendukung ${detailedActivity}.`] },
      { phase: "4. Pengolahan Data", steps: [`Siswa mengerjakan tugas ${detailedActivity}.`] },
      { phase: "5. Pembuktian", steps: [`Siswa memverifikasi hasil kerja ${detailedActivity}.`] },
      { phase: "6. Kesimpulan", steps: [`Siswa menyimpulkan pembelajaran ${detailedActivity}.`] }
    ];
  }
};

const generateProgressiveLKPD = (meetingIndex, topik, elemen) => {
  const stimulusText = getLongTextContent(topik, meetingIndex); 
  
  // DEFINE TOPIC SPECIFICS FOR QUESTIONS
  let topicSpecifics = {
    structure: "Struktur Umum",
    langFeature: "Kaidah Kebahasaan Umum",
    contentQ: "isi teks"
  };

  if (topik.includes("Deskripsi")) {
    topicSpecifics = {
      structure: "Identifikasi, Deskripsi Bagian, dan Simpulan",
      langFeature: "penggunaan kata sifat, kata benda, dan majas personifikasi",
      contentQ: "objek yang dideskripsikan dan kesan penulis"
    };
  } else if (topik.includes("Berita")) {
    topicSpecifics = {
      structure: "Kepala Berita, Tubuh Berita, dan Ekor Berita",
      langFeature: "penggunaan kalimat langsung/tidak langsung dan keterangan waktu/tempat",
      contentQ: "unsur 5W+1H (Adiksimba)"
    };
  } else if (topik.includes("Prosedur")) {
    topicSpecifics = {
      structure: "Tujuan, Alat/Bahan, dan Langkah-langkah",
      langFeature: "penggunaan kalimat imperatif (perintah), saran, dan larangan",
      contentQ: "tujuan prosedur dan hasil akhirnya"
    };
  } else if (topik.includes("LHO")) {
    topicSpecifics = {
      structure: "Definisi Umum, Deskripsi Bagian, dan Simpulan",
      langFeature: "kalimat definisi, kalimat deskripsi, dan istilah teknis",
      contentQ: "data hasil observasi yang disajikan"
    };
  } else if (topik.includes("Eksplanasi")) {
    topicSpecifics = {
      structure: "Pernyataan Umum, Deretan Penjelas, dan Interpretasi",
      langFeature: "konjungsi kausalitas dan kronologis",
      contentQ: "proses fenomena yang dijelaskan"
    };
  } else if (topik.includes("Puisi")) {
    topicSpecifics = {
      structure: "Unsur Fisik (Diksi, Imaji) dan Batin (Tema, Rasa)",
      langFeature: "gaya bahasa (majas) dan rima",
      contentQ: "makna tersirat dan amanat puisi"
    };
  }

  // LOGIC 1: MEMBACA & MENYIMAK (Reseptif)
  if (elemen.includes("Membaca") || elemen.includes("Menyimak")) {
     if (meetingIndex === 0) {
        return {
           judul: "LKPD 1: IDENTIFIKASI INFORMASI & STRUKTUR",
           stimulus: stimulusText,
           soal: [
             `1. Identifikasi struktur teks (${topicSpecifics.structure}) pada teks di atas! Tunjukkan bukti paragrafnya.`,
             `2. Tentukan ${topicSpecifics.contentQ} yang terdapat dalam teks tersebut!`,
             "3. Temukan 3 kata kunci utama dalam teks dan jelaskan maknanya!",
             "4. Apa tujuan penulis menyajikan teks tersebut?"
           ],
           rubrik: [
             { kriteria: "Ketepatan Struktur", skor4: "Mengidentifikasi semua bagian tepat", skor2: "Kurang lengkap" },
             { kriteria: "Pemahaman Isi", skor4: "Menjawab konten utama dengan tepat", skor2: "Jawaban melenceng" }
           ]
        };
     } else if (meetingIndex === 1) {
        return {
           judul: "LKPD 2: ANALISIS KEBAHASAAN",
           stimulus: stimulusText, 
           soal: [
             `1. Analisislah penggunaan ${topicSpecifics.langFeature} dalam teks di atas! Berikan bukti kalimatnya.`,
             "2. Apakah terdapat penggunaan ejaan atau tanda baca yang kurang tepat? Jelaskan!",
             "3. Bagaimana penulis mengembangkan gagasan dalam setiap paragraf?",
             "4. Bandingkan gaya bahasa teks ini dengan teks yang dibaca pada pertemuan sebelumnya!"
           ],
           rubrik: [
             { kriteria: "Analisis Bahasa", skor4: "Menemukan >3 bukti relevan", skor2: "Menemukan <2 bukti" },
             { kriteria: "Kritis", skor4: "Perbandingan logis", skor2: "Hanya menyebutkan tanpa analisis" }
           ]
        };
     } else {
        return {
           judul: `LKPD ${meetingIndex + 1}: EVALUASI & REFLEKSI`,
           stimulus: stimulusText,
           soal: [
             "1. Evaluasilah kelengkapan dan kejelasan informasi dalam teks tersebut!",
             "2. Apakah teks tersebut sudah memenuhi syarat sebagai teks yang baik? Berikan argumenmu!",
             "3. Hubungkan isi teks dengan peristiwa nyata di lingkungan sekitarmu!",
             "4. Buatlah satu paragraf tanggapan kritis terhadap isi teks!"
           ],
           rubrik: [
             { kriteria: "Evaluasi", skor4: "Argumen kuat & berdasar teori", skor2: "Argumen subjektif tanpa dasar" },
             { kriteria: "Refleksi", skor4: "Menghubungkan dengan konteks nyata", skor2: "Kurang relevan" }
           ]
        };
     }
  } 
  
  // LOGIC 2: MENULIS (Produktif Tulis)
  else if (elemen.includes("Menulis")) {
     const steps = [
        {
           title: "LKPD 1: PERENCANAAN & TEMA",
           task: [
             `1. Tentukan satu TEMA spesifik untuk karya ${topik} yang akan kamu tulis!`,
             "2. Tentukan tujuan penulisan dan siapa pembaca sasaranmu!",
             "3. Kumpulkan data atau kata kunci awal yang relevan dengan tema tersebut!"
           ],
           rubrik: [{kriteria: "Kualitas Ide", skor4: "Orisinal & Spesifik", skor2: "Terlalu Umum"}]
        },
        {
           title: "LKPD 2: KERANGKA KARANGAN (OUTLINE)",
           task: [
             `1. Susunlah kerangka karangan sesuai struktur ${topik} (${topicSpecifics.structure})!`,
             "2. Kembangkan poin-poin utama untuk setiap bagian struktur tersebut!",
             "3. Tentukan pola pengembangan yang akan digunakan (misal: deduktif/induktif/kronologis)!"
           ],
           rubrik: [{kriteria: "Kelengkapan Struktur", skor4: "Sistematis & Lengkap", skor2: "Acak"}]
        },
        {
           title: "LKPD 3: DRAFTING (PENULISAN TEKS)",
           task: [
             `1. Kembangkan kerangka menjadi draf ${topik} yang utuh!`,
             `2. Gunakan kaidah kebahasaan yang sesuai (${topicSpecifics.langFeature})!`,
             "3. Pastikan kepaduan (kohesi) dan keruntutan (koherensi) antarparagraf!"
           ],
           rubrik: [{kriteria: "Kualitas Tulisan", skor4: "Bahasa baku & Mengalir", skor2: "Banyak kesalahan"}]
        },
        {
           title: "LKPD 4: PENYUNTINGAN & FINALISASI",
           task: [
             "1. Lakukan swasunting (edit mandiri) terhadap tulisanmu (Ejaan, Tanda Baca, Struktur)!",
             "2. Tukarkan dengan teman untuk mendapat masukan perbaikan!",
             "3. Tulis naskah final yang rapi dan siap dipublikasikan!"
           ],
           rubrik: [{kriteria: "Hasil Akhir", skor4: "Sempurna tanpa typo", skor2: "Kurang rapi"}]
        }
     ];
     const current = steps[Math.min(meetingIndex, steps.length - 1)];
     return {
        judul: current.title,
        stimulus: "(Stimulus berupa panduan langkah kerja dan contoh format)",
        soal: current.task,
        rubrik: current.rubrik
     };
  }

  // LOGIC 3: BERBICARA (Produktif Lisan)
  else if (elemen.includes("Berbicara")) {
     const steps = [
        {
           title: "LKPD 1: IDE & PERENCANAAN BICARA",
           task: [
             `1. Tentukan topik untuk penampilan ${topik} yang menarik perhatianmu!`,
             "2. Identifikasi audiens dan situasi pembicaraan (Formal/Nonformal)!",
             "3. Tentukan tujuan pembicaraan (Memberi tahu/Menghibur/Mempengaruhi)!"
           ],
           rubrik: [{kriteria: "Kesesuaian Konteks", skor4: "Sangat Sesuai", skor2: "Kurang Sesuai"}]
        },
        {
           title: "LKPD 2: KERANGKA & NASKAH",
           task: [
             `1. Susunlah kerangka pembicaraan sesuai struktur ${topik}!`,
             "2. Tuliskan naskah lengkap atau poin-poin penting (cue card) sebagai panduan!",
             "3. Masukkan unsur retorika atau kalimat sapaan yang menarik!"
           ],
           rubrik: [{kriteria: "Sistematika", skor4: "Runtut & Logis", skor2: "Berlompat-lompat"}]
        },
        {
           title: "LKPD 3: LATIHAN & VOKAL",
           task: [
             "1. Lakukan latihan bicara mandiri dengan memperhatikan intonasi dan volume!",
             "2. Latih artikulasi agar setiap kata terdengar jelas!",
             "3. Minta teman menyimak latihanmu dan memberi catatan pada lembar evaluasi!"
           ],
           rubrik: [{kriteria: "Persiapan", skor4: "Matang", skor2: "Kurang siap"}]
        },
        {
           title: "LKPD 4: PRAKTIK PRESENTASI",
           task: [
             `1. Tampilkan ${topik} hasil karyamu di depan kelas!`,
             "2. Gunakan bahasa tubuh (gestur) dan kontak mata yang baik!",
             "3. Jawablah pertanyaan atau respon dari audiens dengan santun!"
           ],
           rubrik: [{kriteria: "Penampilan", skor4: "Percaya Diri & Lancar", skor2: "Gugup/Terbata"}]
        }
     ];
     const current = steps[Math.min(meetingIndex, steps.length - 1)];
     return {
        judul: current.title,
        stimulus: "(Stimulus berupa video model pembicaraan atau teks naskah contoh)",
        soal: current.task,
        rubrik: current.rubrik
     };
  }
  
  // Fallback
  return { judul: "LKPD", stimulus: "", soal: [], rubrik: [] };
};

const App = () => {
  const [formData, setFormData] = useState({
    namaGuru: "Intan Permata Sari, S.Pd.",
    sekolah: "SMP NEGERI 1 BATURRADEN",
    kelas: "7",
    semester: "1",
    tahun: "2025/2026",
    topik: "Teks Deskripsi",
    elemen: "Menyimak",
    tp: "Menganalisis informasi berupa gagasan dan pesan dalam teks deskripsi yang didengar.",
    iktp: ["memahami struktur dan kebahasaan teks deskripsi", "memahami ide pokok dan gagasan penjelas dalam teks deskripsi", "menganalisis gagasan dalam teks deskripsi"],
    
    pertemuan: 2,
    model1: "Problem Based Learning (PBL)",
    model2: "Project Based Learning (PjBL)",
    model3: "Discovery Learning",
    model4: "Cooperative Learning (STAD)",
    tempatTandaTangan: "Banyumas",
    tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    
    kompetensiAwal: "Peserta didik telah mampu membaca lancar dan memahami ide pokok bacaan sederhana.",
    kemitraan: "Perpustakaan Sekolah (Sumber Literasi) dan Orang Tua (Pendamping Observasi di Rumah).",
    pemahamanBermakna: "Keterampilan ini melatih siswa untuk menyampaikan informasi secara objektif dan sistematis dalam kehidupan sehari-hari.",
    
    durasi: "2 JP x 40 Menit",
    ppp: ["Keimanan dan Ketakwaan", "Penalaran Kritis", "Kreativitas"],
    nipGuru: "198XXXXX",
    namaKS: "Nama Kepala Sekolah",
    nipKS: "197XXXXX"
  });

  const [availableData, setAvailableData] = useState([]);

  useEffect(() => {
    const filtered = CURRICULUM_DATA.filter(item => 
      item.kelas === formData.kelas && item.semester === formData.semester
    );
    setAvailableData(filtered);
  }, [formData.kelas, formData.semester]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "tp_selector") {
      const selectedItem = availableData.find(item => item.kode === value);
      if (selectedItem) {
        setFormData(prev => ({
          ...prev,
          tp: selectedItem.tp,
          topik: selectedItem.topik,
          elemen: selectedItem.elemen,
          iktp: selectedItem.iktp,
          // AI AUTO-FILL LOGIC
          pemahamanBermakna: `Dengan memahami ${selectedItem.topik}, siswa dapat mengaplikasikan keterampilan ${selectedItem.elemen.toLowerCase()} untuk memecahkan masalah komunikasi sehari-hari dan menjadi pribadi yang lebih kritis.`,
          kompetensiAwal: `Peserta didik sudah mampu mengidentifikasi unsur dasar dalam bacaan sederhana dan memiliki kosakata dasar terkait ${selectedItem.topik}.`,
          kemitraan: `Perpustakaan Sekolah (Sumber Literasi ${selectedItem.topik}), Teman Sebaya (Tutor), dan Lingkungan Sekolah (Objek Observasi).`
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePPPChange = (option) => {
    setFormData(prev => {
      const newPPP = prev.ppp.includes(option)
        ? prev.ppp.filter(item => item !== option)
        : [...prev.ppp, option];
      return { ...prev, ppp: newPPP };
    });
  };

  const handlePrint = () => {
    const printContent = document.getElementById("rpp-preview-container");
    if (printContent) {
      const originalContents = document.body.innerHTML;
      const printStyle = `
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Times+New+Roman&display=swap');
          @media print {
            @page {
              size: A4;
              margin: 4cm 3cm 3cm 4cm;
            }
            body {
              font-family: 'Times New Roman', Times, serif !important;
              font-size: 12pt !important;
              color: black !important;
              background-color: white !important;
              -webkit-print-color-adjust: exact;
            }
            #print-wrapper {
              width: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            p, div, li {
              text-align: justify;
              line-height: 1.5;
            }
            .no-print { display: none !important; }
          }
        </style>
      `;
      const cleanContent = `<div id="print-wrapper">${printContent.innerHTML}</div>`;
      document.body.innerHTML = printStyle + cleanContent;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload();
    } else {
      alert("Area RPP tidak ditemukan!");
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 font-sans">
      <style>{`
        @media print {
            @page {
                size: A4;
                margin: 3cm;
            }
            aside { display: none !important; }
            .no-print { display: none !important; }
            main { 
                background: white !important; 
                padding: 0 !important; 
                margin: 0 !important; 
                width: 100% !important; 
                overflow: visible !important;
            }
            #rpp-preview-container {
                box-shadow: none !important;
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
                min-height: auto !important;
            }
            #rpp-preview {
                width: 100% !important;
            }
            ::-webkit-scrollbar { display: none; }
        }
      `}</style>
      
      {/* --- SIDEBAR / PANEL KONTROL --- */}
      <aside className="w-96 bg-[#0f172a] text-slate-300 flex flex-col shadow-2xl z-10 no-print">
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-2 text-green-400 mb-1">
            <PenTool className="w-5 h-5" />
            <h1 className="font-bold text-lg tracking-wide">E-RPP Generator</h1>
          </div>
          <p className="text-xs text-slate-500 font-medium">Panel Kontrol Kurikulum Merdeka</p>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
          {/* Identitas */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700 pb-1">1. Identitas Sekolah</h3>
            <input type="text" name="namaGuru" value={formData.namaGuru} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" placeholder="Nama Guru"/>
            <input type="text" name="nipGuru" value={formData.nipGuru} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" placeholder="NIP Guru (Pembuat Soal)"/>
            <input type="text" name="sekolah" value={formData.sekolah} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" placeholder="Nama Sekolah"/>
          </div>

          {/* Materi & TP */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700 pb-1">2. Materi & TP</h3>
            <div className="grid grid-cols-2 gap-2">
              <select name="kelas" value={formData.kelas} onChange={handleChange} className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"><option value="7">Kelas 7</option><option value="8">Kelas 8</option><option value="9">Kelas 9</option></select>
              <select name="semester" value={formData.semester} onChange={handleChange} className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"><option value="1">Ganjil</option><option value="2">Genap</option></select>
            </div>
            <select name="tp_selector" onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"><option value="">-- Pilih Topik / TP --</option>{availableData.map((item, idx) => (<option key={idx} value={item.kode}>{item.topik} - {item.elemen}</option>))}</select>
          </div>

          {/* Profil Lulusan Checklist */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700 pb-1">3. Profil Lulusan (Pilih)</h3>
            <div className="grid grid-cols-1 gap-2">
              {PPP_OPTIONS.map((opt, i) => (
                <label key={i} className="flex items-center space-x-2 text-xs cursor-pointer group hover:bg-slate-800 p-1 rounded">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${formData.ppp.includes(opt) ? 'bg-green-600 border-green-600' : 'border-slate-600'}`}>
                    {formData.ppp.includes(opt) && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={formData.ppp.includes(opt)} onChange={() => handlePPPChange(opt)}/>
                  <span className={`${formData.ppp.includes(opt) ? 'text-white' : 'text-slate-400'}`}>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Pertemuan & Model */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700 pb-1">4. Pertemuan & Model</h3>
            <div className="flex items-center gap-2">
              <label className="text-xs text-white w-1/3">Jml. Pertemuan:</label>
              <input type="number" name="pertemuan" min="1" max="4" value={formData.pertemuan} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"/>
            </div>
            <select name="model1" value={formData.model1} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white mb-1"><option value="">Model Pertemuan 1...</option>{MODELS.map((m, i) => <option key={i} value={m}>{m}</option>)}</select>
            {parseInt(formData.pertemuan) >= 2 && <select name="model2" value={formData.model2} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white mb-1"><option value="">Model Pertemuan 2...</option>{MODELS.map((m, i) => <option key={i} value={m}>{m}</option>)}</select>}
            {parseInt(formData.pertemuan) >= 3 && <select name="model3" value={formData.model3} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white mb-1"><option value="">Model Pertemuan 3...</option>{MODELS.map((m, i) => <option key={i} value={m}>{m}</option>)}</select>}
            {parseInt(formData.pertemuan) >= 4 && <select name="model4" value={formData.model4} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white mb-1"><option value="">Model Pertemuan 4...</option>{MODELS.map((m, i) => <option key={i} value={m}>{m}</option>)}</select>}
          </div>

          {/* Detail Pembelajaran (AI) */}
          <div className="space-y-3">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700 pb-1">5. Detail Pembelajaran (AI)</h3>
             <textarea name="kompetensiAwal" value={formData.kompetensiAwal} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white h-12" placeholder="Kompetensi Awal"></textarea>
             <textarea name="kemitraan" value={formData.kemitraan} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white h-12" placeholder="Kemitraan"></textarea>
             <textarea name="pemahamanBermakna" value={formData.pemahamanBermakna} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-xs text-white h-16" placeholder="Pemahaman Bermakna"></textarea>
          </div>

          {/* Tanda Tangan */}
           <div className="space-y-3 pt-2">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700 pb-1">6. Tanda Tangan</h3>
             <div className="grid grid-cols-2 gap-2">
                <input type="text" name="tempatTandaTangan" value={formData.tempatTandaTangan} onChange={handleChange} placeholder="Tempat (Kota)" className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"/>
                <input type="text" name="tanggal" value={formData.tanggal} onChange={handleChange} placeholder="Tanggal" className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"/>
             </div>
             <input type="text" name="namaKS" value={formData.namaKS} onChange={handleChange} placeholder="Nama Kepala Sekolah" className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"/>
             <input type="text" name="nipKS" value={formData.nipKS} onChange={handleChange} placeholder="NIP KS" className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white"/>
           </div>
        </div>

        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <button onClick={handlePrint} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-medium transition-colors">
            <Printer className="w-4 h-4" /> Cetak PDF / Simpan (A4)
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT / PREVIEW AREA --- */}
      <main className="flex-1 overflow-y-auto p-8 bg-gray-200">
        <div id="rpp-preview-container" className="max-w-[210mm] mx-auto bg-white shadow-xl min-h-[297mm] p-[20mm] text-black">
          <div id="rpp-preview" className="font-serif leading-relaxed text-[11pt]">
            
            <div className="text-center mb-8">
              <h1 className="font-bold text-lg uppercase tracking-wide">RPP PEMBELAJARAN MENDALAM</h1>
              <h2 className="font-bold text-lg uppercase mb-1">(DEEP LEARNING)</h2>
              <h3 className="font-bold text-lg uppercase">BAHASA INDONESIA - FASE D</h3>
              <div className="border-b-4 border-black mt-4 mb-1"></div>
              <div className="border-b border-black"></div>
            </div>

            {/* A. IDENTIFIKASI MODUL */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-1 h-6 bg-black mr-3"></div>
                <h3 className="font-bold text-md uppercase">A. IDENTIFIKASI MODUL</h3>
              </div>
              <div className="bg-gray-50/50 p-2">
                <table className="w-full align-top">
                  <tbody>
                    <tr><td className="w-40 font-bold py-2">Nama Penyusun</td><td className="w-4 py-2">:</td><td className="py-2">{formData.namaGuru}</td></tr>
                    <tr><td className="font-bold py-2">Satuan Pendidikan</td><td className="py-2">:</td><td className="py-2">{formData.sekolah}</td></tr>
                    <tr><td className="font-bold py-2">Kelas / Topik</td><td className="py-2">:</td><td className="py-2">{formData.kelas} / {formData.topik}</td></tr>
                    <tr><td className="font-bold py-2">Alokasi Waktu</td><td className="py-2">:</td><td className="py-2">{formData.pertemuan} Pertemuan x 40 Menit</td></tr>
                    <tr><td className="font-bold py-2">Profil Lulusan</td><td className="py-2">:</td><td className="py-2">{formData.ppp.join(", ")}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* B. KOMPETENSI & DESAIN */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-1 h-6 bg-black mr-3"></div>
                <h3 className="font-bold text-md uppercase">B. KOMPETENSI & DESAIN PEMBELAJARAN</h3>
              </div>
              <div className="space-y-4">
                <div><h4 className="font-bold mb-1">1. Tujuan Pembelajaran (TP)</h4><div className="bg-green-50 p-2 border-l-4 border-green-600">{formData.tp}</div></div>
                <div><h4 className="font-bold mb-1">2. Indikator Ketercapaian TP</h4><ul className="list-disc pl-5">{formData.iktp.map((item, i) => <li key={i}>Siswa dapat {item} dengan baik dan benar.</li>)}</ul></div>
                <div>
                  <h4 className="font-bold mb-1">3. Model Pembelajaran</h4>
                  <ul className="list-disc pl-5">
                    {[formData.model1, formData.model2, formData.model3, formData.model4].slice(0, formData.pertemuan).map((m, i) => (
                      <li key={i}>Pertemuan {i+1}: {m}</li>
                    ))}
                  </ul>
                </div>
                <div><h4 className="font-bold mb-1">4. Kompetensi Awal</h4><p>{formData.kompetensiAwal}</p></div>
                <div><h4 className="font-bold mb-1">5. Kemitraan</h4><p>{formData.kemitraan}</p></div>
                <div><h4 className="font-bold mb-1">6. Pemahaman Bermakna</h4><p>{formData.pemahamanBermakna}</p></div>
                <div>
                  <h4 className="font-bold mb-1">7. Pertanyaan Pemantik</h4>
                  <ul className="list-decimal pl-5 italic text-gray-700">
                    <li>Bagaimana {formData.topik} dapat mempengaruhi cara kita berkomunikasi?</li>
                    <li>Apa manfaat memahami {formData.topik} dalam kehidupan sehari-hari?</li>
                    <li>Dapatkah kamu menemukan contoh {formData.topik} di lingkungan sekolahmu?</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* C. LANGKAH PEMBELAJARAN */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-1 h-6 bg-black mr-3"></div>
                <h3 className="font-bold text-md uppercase">C. LANGKAH PEMBELAJARAN</h3>
              </div>
              
              {/* LOOP PERTEMUAN */}
              {[...Array(parseInt(formData.pertemuan))].map((_, i) => {
                const currentModel = [formData.model1, formData.model2, formData.model3, formData.model4][i];
                return (
                  <div key={i} className="mb-6 border border-gray-400 rounded-sm p-5 break-inside-avoid">
                     <h4 className="font-bold text-center underline mb-4 text-lg">PERTEMUAN KE-{i + 1}</h4>
                     <div className="mb-4">
                       <div className="bg-gray-100 p-2 font-bold mb-2 border-l-4 border-gray-600">I. Pendahuluan (15 Menit)</div>
                       <ol className="list-decimal pl-5 space-y-1 text-justify">
                         {generateIntroductionSteps(formData.topik, i).map((step, idx) => <li key={idx}>{step}</li>)}
                       </ol>
                     </div>
                     <div className="mb-4">
                       <div className="bg-gray-100 p-2 font-bold mb-2 border-l-4 border-gray-600">II. Kegiatan Inti (55 Menit) - {currentModel}</div>
                       <div className="space-y-3">
                         {generateContextualSyntax(currentModel, formData.topik, i, formData.elemen).map((phase, idx) => (
                           <div key={idx}><h5 className="font-bold italic text-blue-800 mb-1">{phase.phase}</h5><ul className="list-disc pl-5 space-y-1 text-justify">{phase.steps.map((step, sIdx) => <li key={sIdx}>{step}</li>)}</ul></div>
                         ))}
                       </div>
                     </div>
                     <div>
                       <div className="bg-gray-100 p-2 font-bold mb-2 border-l-4 border-gray-600">III. Penutup (10 Menit)</div>
                       <ul className="list-decimal pl-5 space-y-1 text-justify">
                         {generateClosingSteps(formData.topik, i).map((step, idx) => <li key={idx}>{step}</li>)}
                       </ul>
                     </div>
                  </div>
                );
              })}
            </div>

            {/* D. ASESMEN */}
             <div className="mb-8 break-inside-avoid">
              <div className="flex items-center mb-4">
                <div className="w-1 h-6 bg-black mr-3"></div>
                <h3 className="font-bold text-md uppercase">D. ASESMEN</h3>
              </div>
              <table className="w-full border-collapse border border-black mb-4">
                <thead><tr className="bg-gray-100"><th className="border border-black p-2">Jenis</th><th className="border border-black p-2">Bentuk</th><th className="border border-black p-2">Keterangan</th></tr></thead>
                <tbody>
                  <tr><td className="border border-black p-2 font-bold">Formatif</td><td className="border border-black p-2">Observasi, Diskusi, LKPD</td><td className="border border-black p-2">Selama proses (assessment for learning)</td></tr>
                  <tr><td className="border border-black p-2 font-bold">Sumatif</td><td className="border border-black p-2">Produk / Tes Tulis</td><td className="border border-black p-2">Akhir materi (assessment of learning)</td></tr>
                </tbody>
              </table>
            </div>
            
            {/* TANDA TANGAN */}
            <div className="mt-8 mb-12 break-inside-avoid">
               <div className="flex justify-between px-4">
                  <div className="text-center w-1/3"><p>Mengetahui,</p><p>Kepala Sekolah</p><br /><br /><br /><br /><p className="font-bold underline uppercase">{formData.namaKS}</p><p>NIP. {formData.nipKS}</p></div>
                  <div className="text-center w-1/3"><p>{formData.tempatTandaTangan}, {formData.tanggal}</p><p>Guru Mata Pelajaran</p><br /><br /><br /><br /><p className="font-bold underline uppercase">{formData.namaGuru}</p><p>NIP. {formData.nipGuru}</p></div>
               </div>
            </div>

            {/* --- LAMPIRAN START --- */}
            <div className="break-before-page">
              <div className="text-center mb-8 border-b-2 border-black pb-4">
                 <h1 className="font-bold text-xl uppercase">LAMPIRAN MODUL AJAR</h1>
                 <h2 className="font-bold text-lg">{formData.topik}</h2>
              </div>

              {/* LKPD BERTINGKAT */}
              {[...Array(parseInt(formData.pertemuan))].map((_, i) => {
                const lkpdContent = generateProgressiveLKPD(i, formData.topik, formData.elemen);
                return (
                  <div key={i} className="mb-12 break-inside-avoid">
                    <h3 className="font-bold text-lg bg-gray-800 text-white p-2 mb-4">{lkpdContent.judul}</h3>
                    
                    {/* STIMULUS & SOAL */}
                    <div className="border border-black p-6 mb-6 bg-white shadow-sm">
                      <div className="bg-gray-50 p-4 mb-4 text-justify italic text-sm border-l-4 border-blue-500 whitespace-pre-wrap">
                         <strong>Stimulus Bacaan/Panduan (Oleh AI):</strong><br/>
                         {lkpdContent.stimulus}
                      </div>
                      <div className="space-y-4">
                        <strong className="block border-b border-gray-300 pb-2">Pertanyaan / Instruksi:</strong>
                        {lkpdContent.soal.map((q, qIdx) => (
                           <div key={qIdx} className="p-2 bg-gray-50 border border-gray-200">{q}</div>
                        ))}
                      </div>
                    </div>

                    {/* RUBRIK */}
                    <div className="mb-8">
                       <h4 className="font-bold mb-2">Rubrik Penilaian {lkpdContent.judul}</h4>
                       <table className="w-full border-collapse border border-black text-sm">
                         <thead>
                           <tr className="bg-gray-200">
                             <th className="border border-black p-2">Kriteria</th>
                             <th className="border border-black p-2">Skor 4 (Sangat Baik)</th>
                             <th className="border border-black p-2">Skor 2 (Perlu Bimbingan)</th>
                           </tr>
                         </thead>
                         <tbody>
                           {lkpdContent.rubrik.map((r, rIdx) => (
                             <tr key={rIdx}>
                               <td className="border border-black p-2 font-bold">{r.kriteria}</td>
                               <td className="border border-black p-2">{r.skor4}</td>
                               <td className="border border-black p-2">{r.skor2}</td>
                             </tr>
                           ))}
                         </tbody>
                       </table>
                    </div>
                  </div>
                );
              })}

              {/* 2. PENGAYAAN & REMEDIAL */}
              <div className="mb-8">
                <h3 className="font-bold text-lg border-b-2 border-black mb-2">2. PENGAYAAN DAN REMEDIAL</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border p-4 bg-green-50">
                    <h4 className="font-bold text-green-800 underline mb-2">Program Pengayaan</h4>
                    <p className="text-justify">Bagi peserta didik yang telah mencapai tujuan pembelajaran, diberikan tantangan untuk membuat <strong>Vlog atau Konten Digital (Infografis/Podcast)</strong> bertema {formData.topik}. Karya tersebut akan dipublikasikan di media sosial sekolah atau majalah dinding digital sebagai bentuk apresiasi karya.</p>
                  </div>
                  <div className="border p-4 bg-orange-50">
                    <h4 className="font-bold text-orange-800 underline mb-2">Program Remedial</h4>
                    <p className="text-justify">Bagi peserta didik yang belum mencapai tujuan pembelajaran, akan diberikan pendampingan individu (tutor sebaya) untuk membahas kembali konsep dasar {formData.topik}. Setelah itu, siswa diminta mengerjakan tugas sederhana berupa identifikasi struktur {formData.topik} pada teks yang lebih pendek.</p>
                  </div>
                </div>
              </div>

              {/* 3. BAHAN BACAAN */}
              <div className="mb-8">
                <h3 className="font-bold text-lg border-b-2 border-black mb-2">3. BAHAN BACAAN GURU & SISWA</h3>
                {getMaterialSummary(formData.topik)}
              </div>

              {/* 4. GLOSARIUM */}
              <div className="mb-8">
                 <h3 className="font-bold text-lg border-b-2 border-black mb-2">4. GLOSARIUM</h3>
                 <ul className="list-none grid grid-cols-2 gap-2 text-sm">
                   <li><strong>Diksi:</strong> Pilihan kata yang tepat dan selaras.</li>
                   <li><strong>Intonasi:</strong> Lagu kalimat saat berbicara.</li>
                   <li><strong>Struktur:</strong> Susunan atau bangunan teks.</li>
                   <li><strong>Kohesi:</strong> Kepaduan antar kalimat dalam paragraf.</li>
                   <li><strong>Koherensi:</strong> Keterkaitan isi antar bagian teks.</li>
                   <li><strong>Persuasif:</strong> Bersifat membujuk atau mengajak.</li>
                   <li><strong>Objektif:</strong> Berdasarkan fakta yang sebenarnya.</li>
                   <li><strong>Subjektif:</strong> Berdasarkan pandangan pribadi penulis.</li>
                 </ul>
              </div>

              {/* 5. DAFTAR PUSTAKA */}
              <div className="mb-8">
                 <h3 className="font-bold text-lg border-b-2 border-black mb-2">5. DAFTAR PUSTAKA</h3>
                 <ul className="list-disc pl-5">
                   <li>Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2022). <em>Bahasa Indonesia: Buku Guru SMP/MTs Kelas {formData.kelas}</em>. Jakarta: Pusat Perbukuan.</li>
                   <li>Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2022). <em>Bahasa Indonesia: Buku Siswa SMP/MTs Kelas {formData.kelas}</em>. Jakarta: Pusat Perbukuan.</li>
                   <li>Kosasih, E. (2021). <em>Kompeten Berbahasa Indonesia untuk SMP/MTs</em>. Jakarta: Erlangga.</li>
                   <li>Pusat Bahasa. (2016). <em>Kamus Besar Bahasa Indonesia (KBBI)</em>. Jakarta: Balai Pustaka.</li>
                 </ul>
              </div>
            </div>
            {/* --- LAMPIRAN END --- */}

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;