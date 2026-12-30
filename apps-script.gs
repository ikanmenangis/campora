// Samakan dengan stok di data.php
const STOK = {
  tenda_consina: 4,
  tenda_arei: 4,
  sb_consina: 4,
  sb_arei: 4,
  tenda: 5,
  sb: 15,
  matras: 20,
  kompor: 7,
  nesting: 9,
  lampu: 10,
  headlamp: 12,
  tas40_eiger: 3,
  tas40_consina: 3,
  tas40_deuter: 3,
  tas50_eiger: 3,
  tas50_consina: 3,
  tas50_deuter: 3,
  tas60_eiger: 3,
  tas60_consina: 3,
  tas60_deuter: 3,
  tenda2: 6,
  kursi: 10,
  meja: 6,
  hammock: 8,
  pole: 12,
  tenda6: 3,
  flysheet: 8,
  bantal: 15,
  matras_angin: 8,
  tikar: 10,
  jas_hujan: 15,
  kompas: 10,
  panggangan: 5,
  jerigen: 10,
  senter: 12,
  lampu_emergency: 10,
  tenda2_consina: 4,
  tenda2_arei: 4,
  kursi_consina: 4,
  kursi_arei: 4,
  hammock_consina: 4,
  hammock_arei: 4,
  matras_consina: 4,
  matras_arei: 4,
  tenda6_consina: 4,
  tenda6_arei: 4,
  bantal_consina: 4,
  bantal_arei: 4,
  matras_angin_consina: 4,
  matras_angin_arei: 4,
};
const BATAS = 20 * 60000; // waktu bayar 20 menit
const lembar = () => SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Pesanan");
const json = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

// Kolom I = Status, kolom J = Kode
// dipakai = sudah dibayar (tampil di web), ditahan = termasuk yang menunggu bayar
function hitung() {
  const dipakai = {},
    ditahan = {},
    total = {},
    minggu = {};
  lembar()
    .getDataRange()
    .getValues()
    .slice(1)
    .forEach((r, i) => {
      if (!r[9]) return;
      const status = String(r[8]).trim();
      if (status === "Menunggu Bayar" && new Date() - new Date(r[0]) > BATAS) {
        lembar()
          .getRange(i + 2, 9)
          .setValue("Hangus");
        return;
      }
      if (status === "Hangus") return;
      Object.entries(JSON.parse(r[9])).forEach(([k, q]) => {
        if (status !== "Dikembalikan") ditahan[k] = (ditahan[k] || 0) + q;
        if (status === "Menunggu Bayar") return;
        total[k] = (total[k] || 0) + q;
        if (new Date() - new Date(r[0]) < 7 * 86400000) minggu[k] = (minggu[k] || 0) + q;
        if (status !== "Dikembalikan") dipakai[k] = (dipakai[k] || 0) + q;
      });
    });
  return { dipakai, ditahan, total, minggu };
}

function doGet() {
  return json(hitung());
}

function doPost(e) {
  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  try {
    const p = e.parameter;
    if (p.aksi === "bayar") {
      hitung();
      const data = lembar().getDataRange().getValues();
      const i = data.findIndex((r) => String(r[12]).trim() === String(p.nomor).trim());
      const status = i < 0 ? "" : String(data[i][8]).trim();
      if (!["Menunggu Bayar", "Cek Pembayaran", "Dipinjam"].includes(status)) return json({ ok: false, pesan: "Pesanan tidak ditemukan atau sudah hangus." });
      lembar()
        .getRange(i + 1, 9)
        .setValue("Dipinjam");
      SpreadsheetApp.flush();
      return json({ ok: true });
    }
    const pesan = JSON.parse(p.kode),
      ditahan = hitung().ditahan;
    for (const [k, q] of Object.entries(pesan)) {
      if (!Number.isInteger(q) || q < 1 || !(q + (ditahan[k] || 0) <= STOK[k])) return json({ ok: false, pesan: "Stok " + k + " sedang penuh dipesan." });
    }
    const aman = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v);
    const nomor = "CMP-" + Utilities.getUuid().slice(0, 6).toUpperCase();
    lembar().appendRow([new Date(), aman(p.nama), "'" + p.wa, p.ambil, p.kembali, aman(p.pesanan), Number(p.hari), Number(p.total), "Menunggu Bayar", JSON.stringify(pesan), p.metode, aman(p.alamat), nomor]);
    return json({ ok: true, nomor, batas: Date.now() + BATAS });
  } finally {
    kunci.releaseLock();
  }
}
