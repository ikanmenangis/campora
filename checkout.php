<?php include 'data.php'; $judul = 'Checkout'; include 'header.php'; ?>
<main class="container py-5">
  <h1 class="judul">Checkout</h1>
  <div class="row g-4">
    <form id="formSewa" class="col-lg-6" novalidate><div class="ringkas">
      <h2>Data penyewa</h2>
      <label>Nama<input class="form-control" name="nama" placeholder="Contoh: Budi Santoso" required></label>
      <label>Nomor WhatsApp<input class="form-control" name="wa" type="tel" pattern="[0-9]{9,15}" placeholder="Contoh: 081234567890" required></label>
      <label>Tanggal pinjam<input class="form-control" id="ambil" name="ambil" type="date" required></label>
      <label>Durasi peminjaman<select class="form-select" id="durasi">
        <?php for ($i = 1; $i <= 7; $i++) echo "<option value='$i'>$i hari</option>"; ?>
      </select></label>
      <p class="info-kembali">Dikembalikan: <b id="teksKembali">pilih tanggal pinjam dulu</b></p>
      <input type="hidden" id="kembali" name="kembali">
      <label>Metode pembayaran<select class="form-select" name="metode" required>
        <option value="">Pilih metode</option><option>QRIS</option><option>Transfer bank</option>
      </select></label>
      <label>Alamat<textarea class="form-control" name="alamat" rows="3" placeholder="Contoh: Jl. Kaliurang Km 14, Sleman" required></textarea></label>
      <button class="tombol w-100" id="kirim">Kirim pesanan</button>
      <p id="status" class="mt-3 mb-0" role="alert"></p>
    </div></form>
    <aside class="col-lg-6">
      <div class="ringkas">
        <h2>Pesananmu</h2>
        <div class="daftar-keranjang"></div>
        <p class="mt-3">Lama sewa: <span id="hari">1</span> hari</p>
        <p class="fs-4">Total: <b id="total">Rp0</b></p>
      </div>
    </aside>
  </div>
</main>
<div id="proses" hidden>
  <div class="unggun"><i class="lidah"></i><i class="lidah"></i><i class="lidah"></i><i class="air">💧💦💧</i><i class="asap">☁️</i><span class="kayu"></span><span class="kayu"></span></div>
  <h2></h2>
</div>
<div id="transaksi" hidden>
  <div class="dua"><span class="orang">🧍‍♂️</span><span class="uang">💵</span><span class="orang">🧍‍♀️</span></div>
  <div class="jempol">👍</div>
  <h2></h2><p></p>
</div>
<div id="bayar" hidden><div class="lembar">
  <div class="row g-4">
    <div class="col-md-6" id="caraBayar"></div>
    <div class="col-md-6"><div class="rinci"><h3>Detail pesanan</h3><div id="rinciPesanan"></div></div></div>
  </div>
</div></div>
<?php include 'footer.php'; ?>
