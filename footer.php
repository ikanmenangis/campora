<footer><div class="container row g-3 mx-auto">
  <div class="col-md-5"><h3>Tentang Kami</h3><p>CAMPORA menyewakan perlengkapan camping harian untuk mahasiswa dan pendaki pemula.</p></div>
  <div class="col-md-4"><h3>Alamat</h3><p>Laboratorium Terpadu FMIPA UII<br>Jl. Kaliurang Km 14,5, Sleman, Yogyakarta</p></div>
  <div class="col-md-3"><h3>WhatsApp</h3><p><a href="https://wa.me/6281345908377">0813-4590-8377</a></p></div>
</div></footer>
<div class="modal fade" id="tas" tabindex="-1"><div class="modal-dialog modal-xl modal-dialog-centered"><div class="modal-content panggung">
  <button class="btn-close btn-close-white ms-auto" data-bs-dismiss="modal" aria-label="Tutup"></button>
  <h2 class="judul-merek" id="tMerek"></h2>
  <div class="row align-items-center">
    <div class="col-lg-4"><h2 id="tNama"></h2><p id="tDetail"></p><button class="tombol tambah" id="tTambah">Masukkan keranjang</button></div>
    <div class="col-lg-5 pajang">
      <button type="button" class="panah" data-arah="-1" aria-label="Merek sebelumnya"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
      <img id="tFoto" alt="">
      <button type="button" class="panah" data-arah="1" aria-label="Merek berikutnya"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </div>
    <div class="col-lg-3 text-lg-end"><h3 id="tHarga"></h3><p>per hari<br>Sisa stok: <b id="tStok"></b></p></div>
  </div>
</div></div></div>

<div class="offcanvas offcanvas-end" tabindex="-1" id="keranjang">
  <div class="offcanvas-header"><h2>Keranjang</h2><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Tutup"></button></div>
  <div class="offcanvas-body">
    <div class="daftar-keranjang"></div>
    <p class="mt-3">Total per hari: <b class="total-harian">Rp0</b></p>
    <a class="tombol w-100" href="checkout.php">Lanjut checkout</a>
  </div>
</div>
<div class="modal fade" id="info" tabindex="-1">
  <div class="modal-dialog modal-lg modal-dialog-centered"><div class="modal-content p-4">
    <button class="btn-close ms-auto" data-bs-dismiss="modal" aria-label="Tutup"></button>
    <div class="row g-4">
      <div class="col-md-6"><div class="foto"><span id="iIkon"></span><img id="iFoto" alt=""></div></div>
      <div class="col-md-6">
        <small id="iKat"></small><h2 id="iNama"></h2>
        <h3>Deskripsi produk</h3><p id="iDetail"></p>
        <p><b id="iHarga"></b> / hari<br>Sisa stok: <span id="iStok"></span> · <span id="iLaku"></span>x disewa</p>
        <button class="tombol tambah" id="iTambah" data-bs-dismiss="modal">Masukkan keranjang</button>
      </div>
    </div>
  </div></div>
</div>
<script>const ALAT = <?= json_encode($alat) ?>;</script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/app.js?v=17"></script>
</body>
</html>
