<?php
// kode => nama, ikon, harga/hari, stok, kategori, detail, best seller
$baris = [
 ['tenda','Tenda Dome 4 Orang','⛺',45000,5,'Tenda','Dua lapis, tahan hujan, rangka fiber, dipasang sekitar 10 menit.',true],
 ['tas40_eiger','Carrier 40L Eiger','🎒',22000,3,'Tas','Untuk pendakian satu hari. Gaya klasik pendaki, banyak kantong samping.',false],
 ['tas40_consina','Carrier 40L Consina','🎒',19000,3,'Tas','Untuk pendakian satu hari. Pilihan hemat dengan warna cerah yang mudah terlihat.',false],
 ['tas40_deuter','Carrier 40L Deuter','🎒',30000,3,'Tas','Untuk pendakian satu hari. Sandaran punggung berongga, nyaman untuk jalan jauh.',false],
 ['tas50_eiger','Carrier 50L Eiger','🎒',27000,3,'Tas','Untuk trip 2 hari 1 malam. Gaya klasik pendaki, banyak kantong samping.',false],
 ['tas50_consina','Carrier 50L Consina','🎒',24000,3,'Tas','Untuk trip 2 hari 1 malam. Pilihan hemat dengan warna cerah yang mudah terlihat.',false],
 ['tas50_deuter','Carrier 50L Deuter','🎒',35000,3,'Tas','Untuk trip 2 hari 1 malam. Sandaran punggung berongga, nyaman untuk jalan jauh.',false],
 ['tas60_eiger','Carrier 60L Eiger','🎒',32000,3,'Tas','Untuk trip 2-3 hari. Gaya klasik pendaki, banyak kantong samping.',true],
 ['tas60_consina','Carrier 60L Consina','🎒',29000,3,'Tas','Untuk trip 2-3 hari. Pilihan hemat dengan warna cerah yang mudah terlihat.',false],
 ['tas60_deuter','Carrier 60L Deuter','🎒',40000,3,'Tas','Untuk trip 2-3 hari. Sandaran punggung berongga, nyaman untuk jalan jauh.',false],
 ['tenda2','Tenda 2 Orang','⛺',30000,6,'Tenda','Ringkas, cocok untuk berdua.',false],
 ['kursi','Kursi Lipat','🪑',10000,10,'Santai','Ringan dan mudah dilipat.',false],
 ['meja','Meja Lipat','🪵',12000,6,'Santai','Untuk masak dan makan di depan tenda.',false],
 ['hammock','Hammock','🌴',8000,8,'Santai','Ayunan santai, sudah termasuk tali.',false],
 ['pole','Trekking Pole','🥢',7000,12,'Jalan','Membantu menjaga keseimbangan di tanjakan.',false],
 ['sb','Sleeping Bag','🛌',12000,15,'Tidur','Lapisan polar, nyaman untuk udara gunung, dicuci setiap selesai sewa.',true],
 ['matras','Matras Gulung','🧘',5000,20,'Tidur','Ringan, menahan dingin dari tanah.',false],
 ['kompor','Kompor Portabel','🔥',15000,7,'Masak','Ringkas dan stabil. Gas dibeli terpisah.',false],
 ['nesting','Nesting Set','🍳',10000,9,'Masak','Panci susun aluminium untuk 2-3 orang.',false],
 ['lampu','Lampu Tenda','🏮',8000,10,'Penerangan','LED terang, sudah termasuk baterai.',true],
 ['headlamp','Headlamp','🔦',7000,12,'Penerangan','Tangan bebas saat jalan malam, baterai disertakan.',false],
 ['tenda6','Tenda 6 Orang','⛺',65000,3,'Tenda','Lega untuk rombongan, ada ruang simpan barang.',false],
 ['flysheet','Flysheet 3x4 m','⛱️',10000,8,'Tenda','Atap tambahan untuk teduh dan tahan hujan, termasuk tali.',false],
 ['bantal','Bantal Tiup','💤',4000,15,'Tidur','Empuk dan ringkas, tinggal ditiup.',false],
 ['matras_angin','Matras Angin','🛏️',15000,8,'Tidur','Lebih empuk dari matras gulung, sudah dengan kantong simpan.',false],
 ['tikar','Tikar Piknik','🧺',6000,10,'Santai','Alas duduk lipat, bagian bawah tahan air.',false],
 ['jas_hujan','Jas Hujan Ponco','🧥',6000,15,'Jalan','Menutup badan sekaligus ransel saat hujan.',false],
 ['kompas','Kompas','🧭',4000,10,'Jalan','Alat bantu arah untuk jalur pendakian.',false],
 ['panggangan','Panggangan BBQ','🍢',18000,5,'Masak','Untuk bakar-bakar di camp. Arang dibeli terpisah.',false],
 ['jerigen','Jerigen Air Lipat 10L','💧',5000,10,'Masak','Bisa dilipat saat kosong, cocok untuk stok air.',false],
 ['senter','Senter LED','🔦',6000,12,'Penerangan','Sorot jauh, baterai disertakan.',false],
 ['lampu_emergency','Lampu Emergency','💡',9000,10,'Penerangan','Lampu cadangan isi ulang, bisa digantung di tenda.',false],
];
$alat = [];
foreach ($baris as [$k,$n,$i,$h,$s,$kat,$d,$b])
  $alat[$k] = ['nama'=>$n,'ikon'=>$i,'harga'=>$h,'stok'=>$s,'kat'=>$kat,'detail'=>$d,'best'=>$b,'grup'=>$kat==='Tas'?strtok($k,'_'):'','foto'=>''];
foreach ($alat as $k => &$a)
  foreach (['png','jpg','svg'] as $x) if (file_exists(__DIR__."/assets/img/$k.$x")) { $a['foto']="assets/img/$k.$x"; break; }
unset($a);
// Tenda dan sleeping bag juga punya pilihan merek
foreach (['tenda','sb'] as $g) { $alat[$g]['grup']=$g; $alat[$g]['foto']="assets/img/$g.svg"; }
foreach ([['tenda_consina','tenda',1,'Consina'],['tenda_arei','tenda',2,'Arei'],['sb_consina','sb',1,'Consina'],['sb_arei','sb',2,'Arei'],] as [$k,$g,$i,$m]) $alat[$k] = array_merge($alat[$g], ['nama'=>$alat[$g]['nama']." $m", 'harga'=>$alat[$g]['harga']+($i==1?-2000:4000), 'stok'=>4, 'best'=>false, 'foto'=>"assets/img/$k.svg"]);
foreach (['tenda','sb'] as $g) $alat[$g]['nama'] .= ' Eiger';
// Barang lain juga punya pilihan merek
foreach (['tenda2','tenda6','matras','matras_angin','kursi','bantal','hammock'] as $g) {
  $alat[$g]['grup'] = $g;
  [$turun, $naik] = $alat[$g]['harga'] < 10000 ? [1000, 2000] : [2000, 4000];
  foreach (['consina'=>-$turun, 'arei'=>$naik] as $m => $selisih)
    $alat["{$g}_$m"] = array_merge($alat[$g], ['nama'=>$alat[$g]['nama'].' '.ucfirst($m), 'harga'=>$alat[$g]['harga']+$selisih, 'stok'=>4, 'best'=>false, 'foto'=>"assets/img/{$g}_$m.svg"]);
  $alat[$g]['nama'] .= ' Eiger';
}
// Foto asli (jpg, png, webp) otomatis menggantikan ilustrasi
foreach ($alat as $k => &$a)
  foreach (['jpg','jpeg','png','webp'] as $x) if (file_exists(__DIR__."/assets/img/$k.$x")) { $a['foto']="assets/img/$k.$x"; break; }
unset($a);
// Gambar tanpa latar (dipakai di pop-up)
foreach ($alat as $k => &$a) $a['potong'] = file_exists(__DIR__."/assets/img/potong/$k.webp") ? "assets/img/potong/$k.webp" : '';
unset($a);
// Carrier ditampilkan satu kartu per ukuran
$kartuAlat = []; foreach ($alat as $k => $a) $kartuAlat[$a['grup'] ?: $k] ??= $k;

// Paket = gabungan alat di atas, jadi stoknya ikut berkurang
$paket = [
 'Paket Solo'   => ['Cukup untuk 1 orang.', ['tenda'=>1,'sb'=>1,'matras'=>1,'headlamp'=>1]],
 'Paket Mantap' => ['Untuk 4 orang, lengkap dengan alat masak.', ['tenda'=>1,'sb'=>4,'matras'=>4,'lampu'=>1,'kompor'=>1,'nesting'=>1]],
 'Paket Ramai'  => ['Untuk 8 orang atau acara kampus.', ['tenda'=>2,'sb'=>8,'matras'=>8,'lampu'=>2,'kompor'=>2,'nesting'=>2]],
];

function kartu($k, $a) { $g = $a['grup']; if ($g) $a['nama'] = preg_replace('/ [A-Za-z]+$/', '', $a['nama']);
  if ($g) { global $alat; $a['harga'] = min(array_column(array_filter($alat, fn($x) => $x['grup'] === $g), 'harga')); } ?>
  <div class="col-md-6 col-lg-4 item" data-kode="<?= $k ?>" data-kat="<?= $a['kat'] ?>" data-nama="<?= strtolower($a['nama']) ?>">
    <article class="kartu">
      <button class="foto <?= $g ? 'buka-tas' : 'detail' ?>" data-kode="<?= $k ?>" data-grup="<?= $g ?>" aria-label="Detail <?= $a['nama'] ?>">
        <span><?= $a['ikon'] ?></span>
        <?php if ($g): ?><em class="cap merekcap"></em><?php endif; ?>
        <?php if ($a['foto']): ?><img src="<?= $a['foto'] ?>" alt="<?= $a['nama'] ?>"><?php endif; ?>
        <em class="cap kiri">SEWA</em><em class="cap kanan"><?= $a['kat'] ?></em>
        <em class="cap bawahfoto"><i data-laku="<?= $k ?>">0</i>x disewa</em>
      </button>
      <div class="isi">
        <h3><?= $a['nama'] ?></h3>
        <p class="ket"><?= $a['detail'] ?></p>
        <div class="bawah">
          <div><?php if ($g): ?><span class="mulai">mulai dari</span><br><?php endif; ?><b class="harga">Rp<?= number_format($a['harga'],0,',','.') ?></b> / hari<br><small><?= $g ? 'Total semua merek' : 'Sisa stok' ?>: <i data-stok="<?= $k ?>"><?= $a['stok'] ?></i></small></div>
          <button class="<?= $g ? 'buka-tas' : 'tambah' ?> plus" data-kode="<?= $k ?>" data-grup="<?= $g ?>" aria-label="Tambah <?= $a['nama'] ?>">+</button>
        </div>
      </div>
    </article>
  </div>
<?php }
