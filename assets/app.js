const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbwpcTIBxmyJPEse5rI9GUuYaJLvFIV3sg_IxP03JJPuWtXLRGk4Ocj5CUCEtEQ1XPIZ/exec";
const $ = (id) => document.getElementById(id);
const semua = (s) => document.querySelectorAll(s);
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const tgl = (d) => d.toLocaleDateString("en-CA");
let isi = JSON.parse(localStorage.getItem("keranjang") || "{}");
let dipakai = {},
  laku = {},
  minggu = {};
Object.keys(isi).forEach((k) => ALAT[k] || delete isi[k]);
const sisa = (k) => Math.max(ALAT[k].stok - (dipakai[k] || 0), 0);
const serumpun = (k) => (ALAT[k].grup ? Object.keys(ALAT).filter((x) => ALAT[x].grup === ALAT[k].grup) : [k]);
const jumlah = (k, f) => serumpun(k).reduce((t, x) => t + f(x), 0);
const totalHarian = () => Object.entries(isi).reduce((t, [k, q]) => t + (ALAT[k]?.harga || 0) * q, 0);
const lama = () => {
  const n = Math.round((new Date($("kembali").value) - new Date($("ambil").value)) / 86400000);
  return n > 0 ? n : 1;
};

// Kartu besar: ganti merek dengan tombol < >
function tampilTas(kode, arah = 0) {
  const a = ALAT[kode],
    stok = sisa(kode),
    penuh = (isi[kode] || 0) >= stok;
  $("tMerek").textContent = a.nama.split(" ").pop();
  $("tNama").textContent = a.nama;
  $("tDetail").textContent = a.detail;
  $("tHarga").textContent = rupiah(a.harga);
  $("tStok").textContent = Math.max(stok, 0);
  $("tTambah").dataset.kode = kode;
  $("tTambah").disabled = penuh;
  $("tTambah").textContent = !stok ? "Barang habis" : penuh ? "Sudah maksimal di keranjang" : "Masukkan keranjang";
  $("tFoto").src = a.potong || a.foto;
  $("tFoto").animate(
    [
      { opacity: 0, transform: arah ? `translateX(${arah * 70}%)` : "translate(-60%, 60%) rotate(-30deg)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" },
  );
}

// Gambar di kartu bergulir antar merek
let giliran = 0;
function gulir() {
  semua('.kartu .foto[data-grup]:not([data-grup=""])').forEach((f) => {
    const daftar = serumpun(f.dataset.kode),
      a = ALAT[daftar[giliran % daftar.length]],
      img = f.querySelector("img");
    img.src = a.foto;
    img.animate(
      [
        { opacity: 0, transform: "translateX(60%)" },
        { opacity: 1, transform: "none" },
      ],
      500,
    );
    f.querySelector(".merekcap").textContent = `${a.nama.split(" ").pop()} · sisa ${sisa(daftar[giliran % daftar.length])}`;
  });
  giliran++;
}
gulir();
setInterval(gulir, 2500);

// Keranjang
function ubah(kode, n) {
  const q = Math.min(Math.max((isi[kode] || 0) + n, 0), sisa(kode));
  if (q) isi[kode] = q;
  else delete isi[kode];
  localStorage.setItem("keranjang", JSON.stringify(isi));
  gambar();
}
function gambar() {
  $("jumlahTroli").textContent = Object.values(isi).reduce((a, b) => a + b, 0);
  semua(".daftar-keranjang").forEach((wadah) => {
    wadah.innerHTML =
      Object.entries(isi)
        .filter(([k]) => ALAT[k])
        .map(
          ([k, q]) => `
      <div class="baris"><span>${ALAT[k].ikon} ${ALAT[k].nama}</span>
      <span><button type="button" data-k="${k}" data-n="-1">−</button> ${q}
      <button type="button" data-k="${k}" data-n="1">+</button></span></div>`,
        )
        .join("") || "<p>Keranjang masih kosong.</p>";
  });
  semua(".total-harian").forEach((e) => (e.textContent = rupiah(totalHarian())));
  semua("[data-stok]").forEach((e) => (e.textContent = jumlah(e.dataset.stok, sisa)));
  semua("[data-laku]").forEach((e) => (e.textContent = jumlah(e.dataset.laku, (x) => laku[x] || 0)));
  semua(".kartu .tambah").forEach((b) => (b.disabled = (isi[b.dataset.kode] || 0) >= sisa(b.dataset.kode)));
  semua(".item[data-kode]").forEach((i) => i.classList.toggle("habis", jumlah(i.dataset.kode, sisa) === 0));
  semua(".ambil").forEach((b) => {
    const habis = Object.entries(JSON.parse(b.dataset.isi)).some(([k, q]) => sisa(k) < q);
    b.closest(".item").classList.toggle("habis", habis);
    b.disabled = habis;
  });
  if ($("total")) {
    $("hari").textContent = lama();
    $("total").textContent = rupiah(totalHarian() * lama());
  }
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.dataset.k) ubah(t.dataset.k, Number(t.dataset.n));
  if (t.classList.contains("tambah")) {
    ubah(t.dataset.kode, 1);
    $("jumlahTroli").animate([{ transform: "scale(2)" }, { transform: "scale(1)" }], 350);
  }
  if (t.classList.contains("ambil")) {
    const paket = Object.entries(JSON.parse(t.dataset.isi));
    if (paket.some(([k, q]) => (isi[k] || 0) + q > sisa(k))) t.textContent = "Stok kurang";
    else {
      paket.forEach(([k, q]) => ubah(k, q));
      t.textContent = "Masuk keranjang ✓";
    }
  }
  if (t.classList.contains("buka-tas")) {
    tampilTas(t.dataset.kode);
    bootstrap.Modal.getOrCreateInstance($("tas")).show();
  }
  if (t.dataset.arah) {
    const daftar = serumpun($("tTambah").dataset.kode),
      n = daftar.indexOf($("tTambah").dataset.kode),
      arah = Number(t.dataset.arah);
    tampilTas(daftar[(n + arah + daftar.length) % daftar.length], arah);
  }
  if (t.id === "tTambah") tampilTas(t.dataset.kode);
  if (t.classList.contains("detail")) {
    const a = ALAT[t.dataset.kode];
    $("iNama").textContent = a.nama;
    $("iDetail").textContent = a.detail;
    $("iHarga").textContent = rupiah(a.harga);
    $("iStok").textContent = sisa(t.dataset.kode);
    $("iLaku").textContent = laku[t.dataset.kode] || 0;
    $("iKat").textContent = a.kat;
    $("iTambah").disabled = (isi[t.dataset.kode] || 0) >= sisa(t.dataset.kode);
    $("iIkon").textContent = a.ikon;
    $("iFoto").hidden = !a.foto;
    $("iFoto").src = a.potong || a.foto;
    $("iTambah").dataset.kode = t.dataset.kode;
    new bootstrap.Modal($("info")).show();
  }
  // Animasi pindah halaman
  const url = t.getAttribute("href");
  if (url && /\.(php|html)$/.test(url) && !e.ctrlKey) {
    e.preventDefault();
    $("transisi").querySelector("h2").textContent = t.dataset.judul || t.textContent;
    $("transisi").classList.remove("buka");
    setTimeout(() => (location.href = url), 700);
  }
});
window.addEventListener("pageshow", () => setTimeout(() => $("transisi").classList.add("buka"), 500));

// Daftar alat: cari dan kategori, dengan animasi
let kategori = "";
function saring() {
  let n = 0;
  semua(".filter ~ .row .item").forEach((i) => {
    i.hidden = (kategori && i.dataset.kat !== kategori) || !i.dataset.nama.includes($("cari").value.toLowerCase());
    if (!i.hidden)
      i.animate(
        [
          { opacity: 0, transform: "translateY(30px) scale(.96)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 400, delay: n++ * 60, fill: "backwards" },
      );
  });
  $("jumlahTampil").textContent = `Menampilkan ${n} dari ${semua(".filter ~ .row .item").length} barang`;
}
semua(".filter button").forEach(
  (b) =>
    (b.onclick = () => {
      semua(".filter button").forEach((x) => x.classList.toggle("aktif", x === b));
      kategori = b.dataset.kat;
      saring();
    }),
);
if ($("cari")) {
  $("cari").oninput = saring;
  saring();
}

// Navbar transparan di atas, berwarna setelah di-scroll
const nav = () => document.querySelector(".menu").classList.toggle("padat", scrollY > 40);
addEventListener("scroll", nav);
nav();

// Stok dan jumlah sewa dibaca dari spreadsheet
function susun() {
  const wadah = $("terlaris");
  if (!wadah) return;
  [...wadah.children]
    .sort((a, b) => jumlah(b.dataset.kode, (x) => minggu[x] || 0) - jumlah(a.dataset.kode, (x) => minggu[x] || 0))
    .forEach((el, i) => {
      wadah.appendChild(el);
      el.hidden = i > 2;
    });
}
async function muatStok() {
  try {
    ({ dipakai, total: laku, minggu } = await (await fetch(URL_SCRIPT)).json());
  } catch {
    console.warn("Stok belum terbaca dari spreadsheet");
  }
  Object.keys(isi).forEach((k) => ALAT[k] && ubah(k, 0));
  gambar();
  susun();
}
susun();
muatStok();

// Checkout
const form = $("formSewa");
if (form) {
  $("ambil").min = tgl(new Date());
  const panjang = (d) => d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  function hitungKembali() {
    $("kembali").value = "";
    $("teksKembali").textContent = "pilih tanggal pinjam dulu";
    if ($("ambil").value) {
      const d = new Date($("ambil").value + "T00:00");
      d.setDate(d.getDate() + Number($("durasi").value));
      $("kembali").value = tgl(d);
      $("teksKembali").textContent = panjang(d);
    }
    gambar();
  }
  $("ambil").oninput = $("durasi").onchange = hitungKembali;
  const kirimData = async (isian) => (await fetch(URL_SCRIPT, { method: "POST", body: new URLSearchParams(isian) })).json();
  const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
  let jam;
  function selesai() {
    clearInterval(jam);
    localStorage.removeItem("bayar");
  }
  function bukaBayar(p) {
    $("bayar").hidden = false;
    const qris = p.metode === "QRIS";
    $("caraBayar").innerHTML =
      `<h2>Pembayaran</h2><p>Selesaikan dalam <b id="hitungMundur"></b></p>` +
      (qris ? '<div class="kotak-qris">QRIS</div>' : '<div class="rinci"><p>Bank<br><b>Bank Contoh</b></p><p>Nama penerima<br><b>CAMPORA</b></p><p>Nomor rekening<br><b>1234567890</b></p></div>') +
      `<p class="mt-3">Total <b>${rupiah(p.total)}</b></p><button type="button" class="tombol w-100" id="sudahBayar">Saya sudah bayar</button><p id="pesanBayar" class="mt-2"></p>`;
    $("rinciPesanan").replaceChildren(
      ...[
        ["Kode pesanan", p.kode],
        ["Nama", p.nama],
        ["WhatsApp", p.wa],
        ["Alamat", p.alamat],
        ["Barang", p.pesanan],
        ["Pinjam", p.ambil],
        ["Kembali", p.kembali],
        ["Metode", p.metode],
      ].map(([j, v]) => {
        const el = document.createElement("p"),
          b = document.createElement("b");
        el.append(j, document.createElement("br"), b);
        b.textContent = v;
        return el;
      }),
    );
    const salin = document.createElement("button");
    salin.type = "button";
    salin.className = "salin";
    salin.textContent = "📋 Salin kode";
    salin.onclick = async () => {
      try {
        await navigator.clipboard.writeText(p.kode);
        salin.textContent = "✓ Tersalin";
      } catch {
        salin.textContent = "Salin manual, ya";
      }
    };
    $("rinciPesanan").firstChild.append(" ", salin);
    const detik = () => {
      const s = Math.max(Math.round((p.batas - Date.now()) / 1000), 0);
      $("hitungMundur").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      if (s) return;
      selesai();
      $("caraBayar").innerHTML = '<h2>Pesanan hangus</h2><p>Waktu bayar 20 menit sudah habis. Barang dikembalikan ke stok.</p><a class="tombol" href="sewa.html">Pesan lagi</a>';
      muatStok();
    };
    clearInterval(jam);
    jam = setInterval(detik, 1000);
    detik();
    $("sudahBayar") &&
      ($("sudahBayar").onclick = async () => {
        $("sudahBayar").disabled = true;
        try {
          const h = await kirimData({ aksi: "bayar", nomor: p.kode });
          if (!h.ok) throw new Error(h.pesan);
          selesai();
          muatStok();
          const layar = $("transaksi"),
            judul = layar.querySelector("h2"),
            ket = layar.querySelector("p");
          layar.classList.remove("beres");
          judul.textContent = "Mengonfirmasi pembayaran...";
          ket.textContent = "";
          layar.hidden = false;
          await jeda(2800);
          layar.classList.add("beres");
          judul.textContent = "Pembayaran berhasil!";
          ket.textContent = "Pesananmu sudah tercatat dipinjam.";
          await jeda(2800);
          layar.hidden = true;
          $("caraBayar").innerHTML = '<h2>Terima kasih!</h2><p>Pesananmu sudah tercatat dipinjam.</p><a class="tombol" href="index.html">Ke Beranda</a>';
        } catch (err) {
          $("pesanBayar").textContent = err.message || "Gagal mengirim. Coba lagi.";
          $("sudahBayar").disabled = false;
        }
      });
  }
  const tertunda = JSON.parse(localStorage.getItem("bayar") || "null");
  if (tertunda) bukaBayar(tertunda);
  form.onsubmit = async (e) => {
    e.preventDefault();
    const daftar = Object.entries(isi).map(([k, q]) => `${ALAT[k].nama} x${q}`);
    if (!daftar.length) return ($("status").textContent = "⚠️ Kamu belum memilih barang. Pilih dulu di menu Alat Sewa.");
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    Object.assign(data, { kode: JSON.stringify(isi), pesanan: daftar.join(", "), hari: lama(), total: totalHarian() * lama() });
    const layar = $("proses"),
      teks = layar.querySelector("h2");
    teks.textContent = "Pesanan sedang dikirim...";
    layar.classList.remove("padam");
    layar.hidden = false;
    $("status").textContent = "";
    try {
      const [h] = await Promise.all([kirimData(data), jeda(2000)]);
      if (!h.ok || !h.nomor) throw new Error(h.pesan || "Apps Script belum versi terbaru.");
      const p = { ...data, kode: h.nomor, batas: h.batas };
      localStorage.setItem("bayar", JSON.stringify(p));
      teks.textContent = "Pesananmu diterima. Silakan lakukan pembayaran.";
      layar.classList.add("padam");
      await jeda(2600);
      isi = {};
      localStorage.removeItem("keranjang");
      form.reset();
      hitungKembali();
      bukaBayar(p);
    } catch (err) {
      $("status").textContent = err.message || "Pesanan gagal terkirim. Coba lagi.";
    }
    layar.hidden = true;
    muatStok();
  };
}
gambar();

// Kategori: geser dengan roda mouse atau ditarik (kotak cari diam)
const geser = document.querySelector(".geser");
if (geser) {
  let awal = null,
    ditarik = false;
  geser.addEventListener(
    "wheel",
    (e) => {
      if (geser.scrollWidth > geser.clientWidth) {
        e.preventDefault();
        geser.scrollLeft += e.deltaY;
      }
    },
    { passive: false },
  );
  geser.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") {
      awal = e.clientX + geser.scrollLeft;
      ditarik = false;
    }
  });
  addEventListener("pointermove", (e) => {
    if (awal === null) return;
    if (Math.abs(awal - e.clientX - geser.scrollLeft) > 5) ditarik = true;
    if (ditarik) geser.scrollLeft = awal - e.clientX;
  });
  addEventListener("pointerup", () => (awal = null));
  geser.addEventListener(
    "click",
    (e) => {
      if (ditarik) {
        e.stopPropagation();
        ditarik = false;
      }
    },
    true,
  );
}

// Barang "terbang" ke keranjang
const isiTroli = () => Object.values(isi).reduce((a, b) => a + b, 0);
document.addEventListener(
  "click",
  (e) => {
    const tombol = e.target.closest(".tambah, .ambil");
    if (!tombol) return;
    const sebelum = isiTroli(),
      asal = tombol.getBoundingClientRect();
    const foto = tombol.closest(".kartu, .modal-content")?.querySelector("img:not([hidden])");
    setTimeout(() => {
      if (isiTroli() <= sebelum) return;
      const troli = document.querySelector(".troli"),
        tujuan = troli.getBoundingClientRect();
      const bola = document.createElement("div");
      bola.className = "terbang";
      if (foto?.src) bola.style.backgroundImage = `url("${foto.src}")`;
      else bola.textContent = "🎒";
      bola.style.left = `${asal.left + asal.width / 2 - 32}px`;
      bola.style.top = `${asal.top + asal.height / 2 - 32}px`;
      document.body.appendChild(bola);
      const x = tujuan.left - asal.left - asal.width / 2 + tujuan.width / 2;
      const y = tujuan.top - asal.top - asal.height / 2 + tujuan.height / 2;
      bola.animate([{ transform: "none" }, { transform: `translate(${x * 0.5}px, ${y * 0.5 - 90}px) scale(.9)` }, { transform: `translate(${x}px, ${y}px) scale(.2)` }], { duration: 800, easing: "ease-in" }).onfinish = () => {
        bola.remove();
        troli.animate([{ transform: "none" }, { transform: "rotate(-15deg) scale(1.25)" }, { transform: "rotate(12deg)" }, { transform: "none" }], 450);
      };
    });
  },
  true,
);
