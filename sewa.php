<?php include 'data.php'; $judul = 'Alat Sewa'; include 'header.php'; ?>
<header class="banner">
  <div><h1>Isi Ranselmu</h1><p>Pilih perlengkapan untuk petualangan berikutnya</p></div>
</header>
<div class="container">
  <div class="filter">
    <input type="search" id="cari" placeholder="Cari alat...">
    <div class="geser">
    <button class="aktif" data-kat="">Semua <i><?= count($kartuAlat) + count($paket) ?></i></button>
    <button data-kat="Paket">Paket <i><?= count($paket) ?></i></button>
    <?php foreach (array_count_values(array_map(fn($k) => $alat[$k]['kat'], array_values($kartuAlat))) as $kat => $n) echo "<button data-kat='$kat'>$kat <i>$n</i></button>"; ?>
  </div>
  </div>
  <p id="jumlahTampil" class="info"></p>
  <div class="row g-4 mb-5">
    <?php foreach ($paket as $nama => [$ket, $isiPaket]):
      $harga = 0; $rinci = [];
      foreach ($isiPaket as $k => $q) { $harga += $alat[$k]['harga'] * $q; $rinci[] = "$q {$alat[$k]['nama']}"; } ?>
    <div class="col-md-6 col-lg-4 item" data-kat="Paket" data-nama="<?= strtolower($nama) ?>">
      <article class="kartu paket">
        <div class="foto">
          <span>🏕️</span>
          <img src="assets/img/<?= str_replace(' ', '-', strtolower($nama)) ?>.jpg" alt="<?= $nama ?>" onerror="this.remove()">
          <em class="cap kiri">SEWA</em><em class="cap kanan">Paket</em>
        </div>
        <div class="isi">
          <h3><?= $nama ?></h3><p><?= $ket ?></p>
          <ul><?php foreach ($rinci as $r) echo "<li>$r</li>"; ?></ul>
          <div class="bawah"><div><b>Rp<?= number_format($harga,0,',','.') ?></b> / hari</div>
          <button class="ambil tombol" data-isi='<?= json_encode($isiPaket) ?>'>Ambil</button></div>
        </div>
      </article>
    </div>
    <?php endforeach; ?>
    <?php foreach ($kartuAlat as $k) kartu($k, $alat[$k]); ?>
  </div>
</div>
<?php include 'footer.php'; ?>
