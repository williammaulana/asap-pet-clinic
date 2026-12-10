// ===== PENGATURAN YANG SERING DIUBAH =====
var WA_NUMBER = "6281111188936"; // WhatsApp klinik: +62 811 1118 8936 (format 62, tanpa 0 di depan)

// Menu ditulis sekali di sini, otomatis muncul di header dan footer semua halaman.
// Mau menambah halaman baru? Tambahkan satu baris di MENU.
var MENU = [
  { href: "index.html", label: "Home" },
  { href: "tentang.html", label: "About Us", sub: [
    { href: "tentang.html", label: "About Us" },
    { href: "tentang.html#story", label: "Our Story" },
    { href: "tentang.html#values", label: "Core Values" },
    { href: "tentang.html#visi", label: "Vision &amp; Mission" }
  ] },
    { href: "layanan.html", label: "Our Services", sub: [
    { href: "layanan.html", label: "Our Services" },
    { href: "layanan.html#rehabilitasi", label: "Rehabilitation Center" },
    { href: "harga.html", label: "Daftar Harga" }
  ] },
   { href: "fasilitas.html", label: "Our Facilities" },
  { href: "testimoni.html", label: "Testimonials" }
];

var WA = "https://wa.me/" + WA_NUMBER;
var halaman = location.pathname.split("/").pop() || "index.html";

function aktif(href) { return href.split("#")[0] === halaman; }

var navHTML = MENU.map(function (m) {
  if (!m.sub) {
    return '<a href="' + m.href + '"' + (aktif(m.href) ? ' class="aktif" aria-current="page"' : "") + ">" + m.label + "</a>";
  }
  var induk = m.sub.some(function (s) { return aktif(s.href); });
  var anak = m.sub.map(function (s) { return '<a href="' + s.href + '">' + s.label + "</a>"; }).join("");
  return '<div class="dd"><a href="' + m.href + '"' + (induk ? ' class="aktif"' : "") + ">" + m.label + '</a><div class="dd-menu">' + anak + "</div></div>";
}).join("");

var ICON_MENU = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
var ICON_TUTUP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

document.getElementById("site-header").innerHTML =
  '<header id="topbar"><div class="wrap">' +
  '<a class="logo" href="index.html"><img class="logo-img" src="images/logo.png" alt="ASAP Pet Clinic"></a>' +
  '<nav id="nav" aria-label="Menu utama">' + navHTML +
  '<a class="nav-wa" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a></nav>' +
  '<div class="hbtn"><a class="btn small cta" href="reservasi.html">Reservation</a>' +
  '<a class="btn small wa-btn" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a></div>' +
  '<button class="menu-btn" id="menuBtn" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="nav">' + ICON_MENU + "</button>" +
  "</div></header>";

// Kalau logo.png belum ada, tampilkan tulisan Asap sebagai gantinya.
var logoImg = document.querySelector(".logo-img");
logoImg.onerror = function () { logoImg.outerHTML = "<b>Asap</b>"; };

var footMenu = MENU.map(function (m) { return '<a href="' + m.href + '">' + m.label + "</a>"; }).join("");

document.getElementById("site-footer").innerHTML =
  '<footer><div class="wrap"><div class="foot">' +
  '<div><img class="flogo-img" src="images/logo.png" alt="ASAP Pet Clinic"><p>As A Part Of Family.<br>Healthy Pet, Happy Life.</p></div>' +
  "<div><h4>Explore</h4>" + footMenu + "</div>" +
  '<div><h4>Informasi</h4><a href="reservasi.html">Reservation</a><a href="harga.html">Daftar Harga</a><a href="jam-buka.html">Jam Buka</a><a href="kontak.html">Kontak &amp; Lokasi</a></div>' +
  '<div><h4>Hubungi</h4><a href="' + WA + '" target="_blank" rel="noopener">+62 811 1118 8936</a>' +
  '<a href="https://www.instagram.com/asap.petclinic" target="_blank" rel="noopener">@asap.petclinic</a>' +
  "<span>Ruko Gyan Plaza No B58, Jl. Terusan Pasirkoja, Kota Bandung</span></div>" +
  '</div><div class="copy">&copy; ASAP Pet Clinic</div></div></footer>';

var flogoImg = document.querySelector(".flogo-img");
flogoImg.onerror = function () { flogoImg.outerHTML = '<div class="flogo">Asap</div>'; };

// Formulir reservasi: membuka WhatsApp dengan pesan siap kirim.
var tombol = document.getElementById("kirim");
if (tombol) {
  tombol.addEventListener("click", function () {
    var g = function (id) { return document.getElementById(id).value.trim(); };
    var err = document.getElementById("err");
    if (!g("f-pemilik") || !g("f-hewan") || !g("f-tgl") || !g("f-jam")) {
      err.textContent = "Lengkapi nama pemilik, nama hewan, tanggal, dan jam dulu.";
      return;
    }
    err.textContent = "";
    var t = "Halo ASAP Pet Clinic, saya ingin reservasi.\n" +
      "Nama pemilik: " + g("f-pemilik") + "\nNomor HP: " + g("f-hp") +
      "\nHewan: " + g("f-hewan") + " (" + g("f-jenis") + ")\nLayanan: " + g("f-layanan") +
      "\nTanggal: " + g("f-tgl") + "\nJam: " + g("f-jam") + (g("f-cat") ? "\nCatatan: " + g("f-cat") : "");
    window.open(WA + "?text=" + encodeURIComponent(t), "_blank", "noopener");
  });
}

// ===== Header: menu HP dan efek menyatu dengan foto (Beranda) =====
var hdr = document.getElementById("topbar");
var menuBtn = document.getElementById("menuBtn");
var beranda = !!document.querySelector(".hero-full");
if (beranda) document.body.classList.add("home-top");

function cekHeader() {
  var buka = hdr.classList.contains("menu-open");
  hdr.classList.toggle("solid", window.scrollY > 40 || buka);
}

function setMenu(buka) {
  hdr.classList.toggle("menu-open", buka);
  menuBtn.setAttribute("aria-expanded", String(buka));
  menuBtn.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
  menuBtn.innerHTML = buka ? ICON_TUTUP : ICON_MENU;
  cekHeader();
}

menuBtn.addEventListener("click", function () { setMenu(!hdr.classList.contains("menu-open")); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
document.getElementById("nav").addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
window.addEventListener("resize", function () { if (window.innerWidth > 1100) setMenu(false); });
window.addEventListener("scroll", cekHeader, { passive: true });
cekHeader();

/* =========================
   BADGE BUKA / TUTUP SEKARANG
========================= */

// Jam operasional (0 = Minggu, 1 = Senin, ... 6 = Sabtu)
// Ubah jam di sini kalau jadwal klinik berubah.
const OPENING_HOURS = {
  0: { open: '08:00', close: '12:00' },
  1: { open: '08:00', close: '19:00' },
  2: { open: '08:00', close: '19:00' },
  3: { open: '08:00', close: '19:00' },
  4: { open: '08:00', close: '19:00' },
  5: { open: '08:00', close: '19:00' },
  6: { open: '08:00', close: '16:00' }
};

function toMinutes(time) {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

function formatTime(time) {
  return time.replace(':', '.');
}

// Waktu sekarang di Bandung (WIB), apa pun zona waktu pengunjung
function getJakartaNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(new Date());

  const get = type => parts.find(part => part.type === type).value;
  const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  return {
    day: days[get('weekday')],
    minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute'))
  };
}

function getOpenStatus() {
  const now = getJakartaNow();
  const today = OPENING_HOURS[now.day];

  if (now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close)) {
    return { open: true, text: 'Buka sekarang · sampai ' + formatTime(today.close) };
  }

  if (now.minutes < toMinutes(today.open)) {
    return { open: false, text: 'Tutup · buka hari ini pukul ' + formatTime(today.open) };
  }

  const tomorrow = OPENING_HOURS[(now.day + 1) % 7];
  return { open: false, text: 'Tutup · buka besok pukul ' + formatTime(tomorrow.open) };
}

function updateOpenBadge() {
  const status = getOpenStatus();

  document.querySelectorAll('.open-badge').forEach(badge => {
    badge.className = 'open-badge ' + (status.open ? 'is-open' : 'is-closed');
    badge.innerHTML = '<span class="open-dot"></span>' + status.text;
  });
}

// Perbarui otomatis tiap 1 menit
setInterval(updateOpenBadge, 60000);
updateOpenBadge();

// ===== Beranda: foto hero bisa digeser (slider) =====
(function () {
  var hero = document.querySelector(".hero-full");
  if (!hero) return;

  // Daftar foto hero. Foto yang file-nya tidak ada otomatis dilewati.
  // Mau tambah foto? Simpan di folder images, lalu tambahkan namanya di sini.
  var FOTO = [
    "images/gedung.jpg",
    "images/gedung.png",
    "images/hero-3.jpg",
    "images/hero-4.jpg",
    "images/hero-5.jpg"
  ];
  var JEDA = 6000; // jeda ganti foto, dalam milidetik

  function cek(src) {
    return new Promise(function (ok) {
      var img = new Image();
      img.onload = function () { ok(src); };
      img.onerror = function () { ok(null); };
      img.src = src;
    });
  }

  Promise.all(FOTO.map(cek)).then(function (hasil) {
    var foto = hasil.filter(Boolean);
    if (foto.length < 2) return; // kurang dari 2 foto: pakai tampilan biasa

    var box = document.createElement("div");
    box.className = "hero-slides";
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = foto.map(function (src, i) {
      return '<div class="hero-slide' + (i === 0 ? " aktif" : "") + '" style="background-image:url(\'' + src + '\')"></div>';
    }).join("");

    var overlay = document.createElement("div");
    overlay.className = "hero-overlay";

    var kiri = document.createElement("button");
    kiri.className = "hero-panah kiri"; kiri.type = "button";
    kiri.setAttribute("aria-label", "Foto sebelumnya"); kiri.innerHTML = "&#8249;";

    var kanan = document.createElement("button");
    kanan.className = "hero-panah kanan"; kanan.type = "button";
    kanan.setAttribute("aria-label", "Foto berikutnya"); kanan.innerHTML = "&#8250;";

    var titik = document.createElement("div");
    titik.className = "hero-titik";
    titik.innerHTML = foto.map(function (_, i) {
      return '<button type="button" class="' + (i === 0 ? "aktif" : "") + '" aria-label="Foto ' + (i + 1) + '"></button>';
    }).join("");

    hero.insertBefore(titik, hero.firstChild);
    hero.insertBefore(kanan, hero.firstChild);
    hero.insertBefore(kiri, hero.firstChild);
    hero.insertBefore(overlay, hero.firstChild);
    hero.insertBefore(box, hero.firstChild);

    var slide = box.querySelectorAll(".hero-slide");
    var btn = titik.querySelectorAll("button");
    var idx = 0, timer = null;

    function ke(n) {
      idx = (n + foto.length) % foto.length;
      for (var i = 0; i < foto.length; i++) {
        slide[i].classList.toggle("aktif", i === idx);
        btn[i].classList.toggle("aktif", i === idx);
      }
    }
    function mulai() {
      berhenti();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(function () { ke(idx + 1); }, JEDA);
    }
    function berhenti() { clearInterval(timer); timer = null; }

    kiri.addEventListener("click", function () { ke(idx - 1); mulai(); });
    kanan.addEventListener("click", function () { ke(idx + 1); mulai(); });
    for (var j = 0; j < btn.length; j++) {
      (function (n) { btn[n].addEventListener("click", function () { ke(n); mulai(); }); })(j);
    }

    // Berhenti saat kursor di atas foto
    hero.addEventListener("mouseenter", berhenti);
    hero.addEventListener("mouseleave", mulai);

    // Geser dengan jari di HP
    var x0 = 0, y0 = 0;
    hero.addEventListener("touchstart", function (e) {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - x0;
      var dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { ke(idx + (dx < 0 ? 1 : -1)); mulai(); }
    }, { passive: true });

    mulai();
  });
})();

// ===== Foto dokter: kalau foto gagal dimuat, tampilkan inisial nama =====
document.querySelectorAll(".dokter .foto img").forEach(function (img) {
  function ganti() {
    var kata = (img.alt || "").replace(/^drh\.\s*/i, "").split(/\s+/).filter(Boolean);
    var ini = (kata[0] ? kata[0].charAt(0) : "?") + (kata[1] ? kata[1].charAt(0) : "");
    var kotak = img.parentNode;
    kotak.classList.add("tanpa-foto");
    kotak.innerHTML = '<span class="inisial-dokter">' + ini.toUpperCase() + "</span>";
  }
  if (img.complete && img.naturalWidth === 0) ganti();
  else img.addEventListener("error", ganti);
});

// ===== Carousel: panah dan titik dibuat otomatis untuk setiap [data-carousel] =====
document.querySelectorAll("[data-carousel]").forEach(function (box) {
  var track = box.querySelector(".car-track");
  var items = [].slice.call(track.children);
  if (!items.length) return;

  var ctrl = document.createElement("div");
  ctrl.className = "car-ctrl";
  ctrl.innerHTML =
    '<button type="button" class="car-btn" aria-label="Sebelumnya">&#8249;</button>' +
    '<div class="car-dots"></div>' +
    '<button type="button" class="car-btn" aria-label="Berikutnya">&#8250;</button>';
  box.appendChild(ctrl);

  var prev = ctrl.children[0], dots = ctrl.children[1], next = ctrl.children[2];

  function perView() { return Math.max(1, Math.round(track.clientWidth / items[0].offsetWidth)); }
  function jumlah() { return Math.max(1, items.length - perView() + 1); }
  function posisi(i) { return items[i].offsetLeft - items[0].offsetLeft; }
  function sekarang() {
    var terdekat = 0, jarak = Infinity;
    for (var i = 0; i < items.length; i++) {
      var d = Math.abs(posisi(i) - track.scrollLeft);
      if (d < jarak) { jarak = d; terdekat = i; }
    }
    return Math.min(terdekat, jumlah() - 1);
  }
  function ke(i) {
    i = Math.max(0, Math.min(i, jumlah() - 1));
    track.scrollTo({ left: posisi(i), behavior: "smooth" });
  }
  function susun() {
    var n = jumlah();
    ctrl.hidden = n <= 1; // semua kartu sudah terlihat: sembunyikan panah
    dots.innerHTML = "";
    for (var i = 0; i < n; i++) {
      (function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Ulasan " + (k + 1));
        b.addEventListener("click", function () { ke(k); });
        dots.appendChild(b);
      })(i);
    }
    perbarui();
  }
  function perbarui() {
    var s = sekarang(), n = jumlah();
    [].forEach.call(dots.children, function (b, i) { b.classList.toggle("aktif", i === s); });
    prev.disabled = s <= 0;
    next.disabled = s >= n - 1;
  }

  prev.addEventListener("click", function () { ke(sekarang() - 1); });
  next.addEventListener("click", function () { ke(sekarang() + 1); });
  var tunggu;
  track.addEventListener("scroll", function () { clearTimeout(tunggu); tunggu = setTimeout(perbarui, 60); }, { passive: true });
  window.addEventListener("resize", susun);
  susun();
});