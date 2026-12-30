<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= $judul ?> | CAMPORA</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Outfit:wght@400;600&display=swap" rel="stylesheet">
  <link href="assets/style.css?v=16" rel="stylesheet">
</head>
<body class="hal-<?= basename($_SERVER['PHP_SELF'], '.php') ?>">
<div id="transisi"><h2><?= $judul ?></h2><p>Sebentar, kita menuju basecamp...</p></div>
<nav class="menu">
  <a class="logo" href="index.php" data-judul="Beranda">⛰ CAMPORA</a>
  <div class="tautan">
  <?php foreach (['sewa.php'=>'Alat Sewa','checkout.php'=>'Checkout'] as $url=>$teks): ?>
    <a href="<?= $url ?>" class="<?= $judul === $teks ? 'aktif' : '' ?>"><?= $teks ?></a>
  <?php endforeach; ?>
  </div>
  <button class="troli" data-bs-toggle="offcanvas" data-bs-target="#keranjang" aria-label="Buka keranjang">🛒<i id="jumlahTroli">0</i></button>
</nav>
