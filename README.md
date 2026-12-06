# Pos Temu Kampus

Mini Project 1 Back End BNCC · Verrel · KELAS

Aplikasi web sederhana untuk mencatat barang hilang atau ditemukan di kampus. Setiap laporan punya nama barang, lantai, dan status. Pengguna bisa menambah, mengedit, dan menghapus laporan. Data disimpan dalam array dan kembali kosong saat halaman dimuat ulang.

## Cara menjalankan

1. Buka folder ini di VS Code.
2. Klik kanan `index.html` dan pilih **Open with Live Server**. Pasang ekstensi Live Server di VS Code jika opsi itu belum muncul.
3. Coba laporkan **Payung hitam**, lantai **2**, dengan status **Ditemukan**. Klik **Edit** untuk mengubah lantai, lalu coba **Hapus**.

## Alur kode

- `index.html` menyediakan form dan tempat daftar laporan.
- `src/app.js` membaca form, memvalidasi isian, dan menampilkan daftar.
- `src/data.js` menyimpan logika Verrel untuk tambah, cari indeks dengan `for`, edit lantai, dan hapus dengan `splice()`.
- `src/form-data.js` menghubungkan isian form ke fungsi dalam `data.js` dan menambahkan pengubahan nama serta status.
- `src/async.js` menyimulasikan jeda penyimpanan selama 500 ms dengan `Promise` dan `setTimeout()`.

Saat form dikirim, aplikasi membaca dan memvalidasi isian, menunggu simulasi penyimpanan, mengubah data, lalu menggambar ulang daftar di layar. Coba kirim form kosong untuk melihat pesan validasinya.
