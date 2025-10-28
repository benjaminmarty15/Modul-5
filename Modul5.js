// script.js - file lokal

// Fungsi yang menerima dua angka dan mengembalikan hasil penjumlahan
function tambah(a, b) {
  // pastikan parameter dikonversi ke number bila user lewat input teks
  const x = Number(a);
  const y = Number(b);
  return x + y;
}

// Contoh penggunaan & menampilkan ke console
const hasil = tambah(3, 5);     // 3 + 5 => 8

// "Mengubah" nilai variabel sesuai permintaan (misal kalikan 2)
let hasilDiubah = hasil * 2;    // 8 * 2 => 16

// Tampilkan hasil di console
console.log("Hasil penjumlahan (3 + 5):", hasil);
console.log("Hasil setelah diubah (dikali 2):", hasilDiubah);

// Optional: sambungkan ke tombol di HTML untuk demo interaktif
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("runBtn");
  btn.addEventListener("click", function () {
    const a = 3, b = 5;
    const r = tambah(a, b);
    let rDiubah = r + 10; // contoh modifikasi lain: tambah 10
    console.log(`(dari tombol) ${a} + ${b} =`, r);
    console.log(`(dari tombol) setelah diubah (ditambah 10) =`, rDiubah);
    // juga tampilkan ringkasan ke user di halaman (opsional)
    const p = document.getElementById("description");
    p.textContent = `Console menampilkan: ${a} + ${b} = ${r}  → setelah diubah = ${rDiubah}`;
  });
});
