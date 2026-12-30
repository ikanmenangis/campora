<?php include 'data.php'; $judul = 'Beranda'; include 'header.php'; ?>
<header class="hero">
  <div class="container">
    <p class="kecil">Kemas cerita, bukan beban.</p>
    <h1>Malam di alam,<br>tanpa harus beli semuanya.</h1>
    <p>✓ Alat bersih &nbsp; ✓ Harga mahasiswa &nbsp; ✓ Pesan dari HP</p>
    <a class="tombol" href="sewa.php">Jelajahi alat</a>
  </div>
</header>
<main class="container py-5">
  <h2 class="judul">Paling sering disewa minggu ini</h2>
  <div class="row g-4" id="terlaris">
    <?php foreach ($kartuAlat as $k) kartu($k, $alat[$k]); ?>
  </div>
</main>
<?php include 'footer.php'; ?>
