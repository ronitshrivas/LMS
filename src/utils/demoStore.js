import secureLocalStorage from "react-secure-storage";
import { STRORAGE_KEY } from "./const";

const STORE_KEY = "STEAM_INNOVATION_NEPAL_DEMO_STORE_V1";

const DEFAULT_THUMBNAIL = "/uploads/courses/thumbnail-1760331715003-927064830.png";
const DEFAULT_AVATAR = "/uploads/students/avatar-1762488885242-390209367.jpg";

function createInitialData() {
  const today = new Date().toISOString().slice(0, 10);

  return {
    categories: [
      { _id: "cat-1", name: "Pemrograman" },
      { _id: "cat-2", name: "Matematika & Logika" },
      { _id: "cat-3", name: "Sistem Komputer" }
    ],
    users: [
      {
        _id: "mgr-1",
        name: "Admin Manager",
        email: "admin@mail.com",
        password: "admin123",
        role: "manager",
        photo_url: null
      },
      {
        _id: "std-1",
        name: "Admin Student",
        email: "student@mail.com",
        password: "admin123",
        role: "student",
        manager: "mgr-1",
        photo_url: "/uploads/students/avatar-1762488885242-390209367.jpg",
        courses: ["crs-1", "crs-2", "crs-3", "crs-4"],
        completedContents: ["cnt-1-1", "cnt-1-2"],
        xp: 50,
        streak: 2,
        lastActiveDate: today
      },
      {
        _id: "std-2",
        name: "Nadia Putri",
        email: "nadia@mail.com",
        password: "student123",
        role: "student",
        manager: "mgr-1",
        photo_url: "/uploads/students/avatar-1762488885242-3902093671.jpg",
        courses: ["crs-1", "crs-2"],
        completedContents: ["cnt-1-1", "cnt-1-2", "cnt-1-3", "cnt-2-1"],
        xp: 100,
        streak: 4,
        lastActiveDate: today
      },
      {
        _id: "std-3",
        name: "Raka Pratama",
        email: "raka@mail.com",
        password: "student123",
        role: "student",
        manager: "mgr-1",
        photo_url: "/uploads/students/avatar-1762489254310-147705561.png",
        courses: ["crs-1", "crs-3"],
        completedContents: ["cnt-1-1", "cnt-3-1"],
        xp: 50,
        streak: 1,
        lastActiveDate: today
      }
    ],
    courses: [
      {
        _id: "crs-1",
        name: "Algoritma & Pemrograman Dasar",
        categoryId: "cat-1",
        thumbnail_url: "/uploads/courses/thumbnail-1760331715003-927064830.png",
        tagline: "Bangun pola pikir komputasional dari nol hingga mahir menulis kode terstruktur.",
        description:
          "Mata kuliah inti Teknik Informatika semester 1 yang membahas perancangan algoritma, flowchart, pseudocode, variabel, percabangan, perulangan, serta fungsi dasar.",
        manager: "mgr-1",
        students: ["std-1", "std-2", "std-3"],
        details: ["cnt-1-1", "cnt-1-2", "cnt-1-3"]
      },
      {
        _id: "crs-2",
        name: "Logika Informatika & Matematika Diskrit",
        categoryId: "cat-2",
        thumbnail_url: "/uploads/courses/thumbnail-1762414657790-489810416.jpg",
        tagline: "Fondasi penalaran logis untuk pemrograman, basis data, dan struktur data.",
        description:
          "Mempelajari logika proposisi, tabel kebenaran, ekuivalensi logis, teori himpunan, relasi, serta fungsi yang menjadi dasar ilmu komputer.",
        manager: "mgr-1",
        students: ["std-1", "std-2"],
        details: ["cnt-2-1", "cnt-2-2", "cnt-2-3"]
      },
      {
        _id: "crs-3",
        name: "Pengantar Teknologi Informasi",
        categoryId: "cat-3",
        thumbnail_url: "/uploads/courses/thumbnail-1762669573294-467336309.jpg",
        tagline: "Pahami arsitektur komputer, sistem bilangan biner, dan cara kerja internet.",
        description:
          "Gambaran menyeluruh dunia komputasi modern: perangkat keras, perangkat lunak, representasi data biner, sistem operasi, dan dasar jaringan komputer.",
        manager: "mgr-1",
        students: ["std-1", "std-3"],
        details: ["cnt-3-1", "cnt-3-2", "cnt-3-3"]
      },
      {
        _id: "crs-4",
        name: "Kalkulus Dasar untuk Informatika",
        categoryId: "cat-2",
        thumbnail_url: "/uploads/courses/thumbnail-1760331715003-927064830.png",
        tagline: "Kuasai fungsi, limit, dan turunan sebagai bekal analisis algoritma dan AI.",
        description:
          "Membahas sistem bilangan real, fungsi, limit, kekontinuan, serta turunan dasar yang kelak berguna pada grafika komputer, machine learning, dan optimasi.",
        manager: "mgr-1",
        students: ["std-1"],
        details: ["cnt-4-1", "cnt-4-2", "cnt-4-3"]
      }
    ],
    contents: [
      {
        _id: "cnt-1-1",
        courseId: "crs-1",
        title: "Pengenalan Algoritma, Flowchart, dan Pseudocode",
        type: "text",
        text: `
          <h2>Apa itu Algoritma?</h2>
          <p><strong>Algoritma</strong> adalah urutan langkah logis dan terbatas yang disusun secara sistematis untuk menyelesaikan suatu masalah.</p>
          <blockquote>Tip belajar: Sebelum menulis kode di editor, biasakan menuliskan langkah penyelesaiannya dalam bahasa sehari-hari terlebih dahulu.</blockquote>
          <h3>Tiga Cara Menyajikan Algoritma</h3>
          <ul>
            <li><strong>Deskripsi Naratif</strong> — ditulis dengan kalimat terstruktur.</li>
            <li><strong>Flowchart</strong> — menggunakan simbol visual seperti terminator, proses, dan keputusan.</li>
            <li><strong>Pseudocode</strong> — menyerupai bahasa pemrograman namun tetap mudah dibaca manusia.</li>
          </ul>
          <h3>Contoh Pseudocode Menentukan Bilangan Genap</h3>
          <ol>
            <li>Baca bilangan bulat <code>n</code>.</li>
            <li>Hitung sisa bagi <code>n mod 2</code>.</li>
            <li>Jika hasilnya 0, tampilkan "Genap"; selain itu tampilkan "Ganjil".</li>
          </ol>
        `
      },
      {
        _id: "cnt-1-2",
        courseId: "crs-1",
        title: "Variabel, Tipe Data, dan Operator Dasar",
        type: "video",
        youtubeId: "8mAITcNt710"
      },
      {
        _id: "cnt-1-3",
        courseId: "crs-1",
        title: "Percabangan (If-Else) dan Perulangan (For & While)",
        type: "text",
        text: `
          <h2>Mengatur Alur Program</h2>
          <p>Program yang berguna tidak hanya berjalan lurus dari atas ke bawah, tetapi mampu mengambil keputusan dan mengulang proses secara otomatis.</p>
          <h3>1. Percabangan (Control Flow)</h3>
          <p>Digunakan saat program harus memilih satu jalur eksekusi berdasarkan kondisi bernilai <em>true</em> atau <em>false</em>.</p>
          <h3>2. Perulangan (Looping)</h3>
          <ul>
            <li><strong>For loop</strong> — cocok ketika jumlah pengulangan sudah diketahui pasti.</li>
            <li><strong>While loop</strong> — cocok ketika pengulangan bergantung pada kondisi dinamis.</li>
          </ul>
          <blockquote>Latihan mandiri: Buat algoritma untuk menjumlahkan semua bilangan genap dari 1 sampai 100.</blockquote>
        `
      },
      {
        _id: "cnt-2-1",
        courseId: "crs-2",
        title: "Proposisi, Tabel Kebenaran, dan Operator Logika",
        type: "text",
        text: `
          <h2>Dasar Logika Proposisi</h2>
          <p><strong>Proposisi</strong> adalah kalimat deklaratif yang bernilai benar (<em>True</em>) atau salah (<em>False</em>), namun tidak keduanya sekaligus.</p>
          <h3>Operator Logika Utama</h3>
          <ul>
            <li><strong>Negasi (¬P)</strong> — membalik nilai kebenaran proposisi.</li>
            <li><strong>Konjungsi (P ∧ Q)</strong> — bernilai benar hanya jika P dan Q keduanya benar.</li>
            <li><strong>Disjungsi (P ∨ Q)</strong> — bernilai benar jika minimal salah satu benar.</li>
            <li><strong>Implikasi (P → Q)</strong> — bernilai salah hanya jika P benar dan Q salah.</li>
          </ul>
          <blockquote>Dalam pemrograman, operator AND (<code>&&</code>), OR (<code>||</code>), dan NOT (<code>!</code>) langsung menerapkan hukum logika ini.</blockquote>
        `
      },
      {
        _id: "cnt-2-2",
        courseId: "crs-2",
        title: "Teori Himpunan dan Diagram Venn",
        type: "video",
        youtubeId: "tyDKR4FG3Yw"
      },
      {
        _id: "cnt-2-3",
        courseId: "crs-2",
        title: "Relasi, Fungsi, dan Penerapannya di Informatika",
        type: "text",
        text: `
          <h2>Mengapa Relasi & Fungsi Penting?</h2>
          <p>Konsep <strong>relasi</strong> digunakan langsung pada basis data relasional (SQL), sedangkan <strong>fungsi</strong> menjadi fondasi pemrograman modular dan analisis kompleksitas algoritma.</p>
          <ul>
            <li><strong>Injektif (One-to-One)</strong> — setiap elemen domain dipetakan ke elemen kodomain yang berbeda.</li>
            <li><strong>Surjektif (Onto)</strong> — seluruh elemen kodomain memiliki pasangan di domain.</li>
            <li><strong>Bijektif</strong> — memenuhi injektif dan surjektif sekaligus (penting dalam kriptografi).</li>
          </ul>
        `
      },
      {
        _id: "cnt-3-1",
        courseId: "crs-3",
        title: "Komponen Utama Komputer dan Sistem Bilangan Biner",
        type: "text",
        text: `
          <h2>Bagaimana Komputer Menyimpan Informasi?</h2>
          <p>Di tingkat paling dasar, komputer hanya mengenal dua kondisi listrik yang direpresentasikan sebagai <strong>0</strong> dan <strong>1</strong> (<em>bit</em>).</p>
          <h3>Komponen Inti Sistem Komputer</h3>
          <ul>
            <li><strong>CPU (Central Processing Unit)</strong> — otak pemroses instruksi.</li>
            <li><strong>RAM (Random Access Memory)</strong> — memori kerja cepat untuk program yang sedang berjalan.</li>
            <li><strong>Storage (SSD/HDD)</strong> — penyimpanan permanen data dan sistem operasi.</li>
          </ul>
          <blockquote>1 Byte = 8 bit, mampu merepresentasikan 256 kombinasi nilai (0 hingga 255).</blockquote>
        `
      },
      {
        _id: "cnt-3-2",
        courseId: "crs-3",
        title: "Cara Kerja CPU, Memori, dan Instruksi Mesin",
        type: "video",
        youtubeId: "cNN_tTXABUA"
      },
      {
        _id: "cnt-3-3",
        courseId: "crs-3",
        title: "Dasar Jaringan Komputer, IP Address, dan HTTP",
        type: "text",
        text: `
          <h2>Bagaimana Browser Membuka Website?</h2>
          <p>Setiap kali Anda mengetik alamat website, terjadi rangkaian komunikasi terstruktur antara klien dan server.</p>
          <ol>
            <li><strong>DNS Lookup</strong> menerjemahkan nama domain menjadi alamat IP.</li>
            <li><strong>TCP/TLS Handshake</strong> membangun koneksi aman ke server tujuan.</li>
            <li><strong>HTTP Request & Response</strong> mengirim permintaan halaman dan menerima HTML, CSS, serta JavaScript.</li>
          </ol>
        `
      },
      {
        _id: "cnt-4-1",
        courseId: "crs-4",
        title: "Sistem Bilangan Real, Fungsi, dan Grafik",
        type: "text",
        text: `
          <h2>Memahami Fungsi Matematika</h2>
          <p>Fungsi memetakan setiap nilai masukan <em>x</em> (domain) ke tepat satu nilai keluaran <em>f(x)</em> (kodomain).</p>
          <h3>Fungsi yang Sering Ditemui di Informatika</h3>
          <ul>
            <li><strong>Fungsi Linear</strong> — pertumbuhan konstan, contoh kompleksitas <code>O(n)</code>.</li>
            <li><strong>Fungsi Logaritmik</strong> — tumbuh sangat lambat, contoh pencarian biner <code>O(log n)</code>.</li>
            <li><strong>Fungsi Kuadratik</strong> — tumbuh cepat, contoh nested loop <code>O(n²)</code>.</li>
          </ul>
        `
      },
      {
        _id: "cnt-4-2",
        courseId: "crs-4",
        title: "Konsep Limit dan Kekontinuan Fungsi",
        type: "video",
        youtubeId: "riXcZT2ICjA"
      },
      {
        _id: "cnt-4-3",
        courseId: "crs-4",
        title: "Turunan Dasar dan Penerapannya pada Optimasi",
        type: "text",
        text: `
          <h2>Makna Geometris Turunan</h2>
          <p>Turunan menyatakan <strong>laju perubahan sesaat</strong> suatu fungsi atau kemiringan garis singgung kurva pada titik tertentu.</p>
          <blockquote>Pada Machine Learning modern, algoritma <em>Gradient Descent</em> menggunakan turunan untuk mencari nilai error paling minimum secara bertahap.</blockquote>
        `
      }
    ]
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback to initial seed
  }
  const initial = createInitialData();
  saveStore(initial);
  return initial;
}

export function saveStore(data) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors in demo mode
  }
}

export function getActiveUser(store) {
  const session = secureLocalStorage.getItem(STRORAGE_KEY);
  if (!session?.email) return null;
  return store.users.find((u) => u.email.toLowerCase() === session.email.toLowerCase()) || null;
}

export function fileToDataUrl(file, fallbackUrl) {
  return new Promise((resolve) => {
    if (!file || typeof file === "string" || !(file instanceof Blob)) {
      resolve(fallbackUrl);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : fallbackUrl);
    reader.onerror = () => resolve(fallbackUrl);
    reader.readAsDataURL(file);
  });
}

export function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export { DEFAULT_THUMBNAIL, DEFAULT_AVATAR };
