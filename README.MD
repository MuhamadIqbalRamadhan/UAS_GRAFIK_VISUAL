Cara Menjalankan Aplikasi
1️⃣ Install Dependency
npm install

2️⃣ Konfigurasi Database

Sesuaikan file config/db.js dengan database MySQL kamu.

3️⃣ Jalankan Server
node server.js


atau (jika pakai nodemon):

nodemon server.js

4️⃣ Akses Aplikasi

Buka browser:

http://localhost:3000

Cara Menjalankan Aplikasi
1️⃣ Install Dependency
npm install

2️⃣ Konfigurasi Database

Sesuaikan file config/db.js dengan database MySQL kamu.

3️⃣ Jalankan Server
node server.js


atau (jika pakai nodemon):

nodemon server.js

4️⃣ Akses Aplikasi

Buka browser:

http://localhost:3000

Data ditampilkan melalui REST API, bukan data statis

Grafik digunakan untuk menampilkan ringkasan dan pola data

Tabel digunakan untuk menampilkan data detail

Struktur project dan fitur telah disesuaikan dengan ketentuan tugas

STUDI KASUS

Studi kasus pada aplikasi ini berfokus pada bidang pertanian, khususnya produksi dan luas panen tanaman padi di beberapa desa dalam rentang waktu tahun 2021–2024. Data yang digunakan merepresentasikan kondisi hasil panen padi yang dikelola oleh beberapa petani dengan karakteristik wilayah (desa) yang berbeda-beda.

Permasalahan yang diangkat dalam studi kasus ini adalah sulitnya melihat pola, tren, dan perbandingan data pertanian apabila data hanya disajikan dalam bentuk tabel mentah. Oleh karena itu, diperlukan sebuah dashboard dinamis yang mampu menyajikan data secara visual, ringkas, dan informatif untuk membantu proses analisis.

Aplikasi dashboard ini dibangun menggunakan Node.js dan Express.js sebagai server, MySQL sebagai basis data, EJS sebagai template tampilan, serta D3.js untuk visualisasi grafik. Data ditampilkan melalui REST API sehingga seluruh grafik dan tabel mengambil data secara langsung dari database tanpa menggunakan data hardcode.

Melalui dashboard ini, pengguna dapat:

Melihat total produksi padi per tahun

Menganalisis tren kenaikan atau penurunan hasil panen

Mengetahui distribusi produksi padi berdasarkan tahun

Membandingkan luas panen antar desa

Mengakses data detail petani dan produksi dalam bentuk tabel

Dengan adanya dashboard ini, diharapkan proses monitoring dan analisis data pertanian menjadi lebih mudah, cepat, dan akurat, serta dapat digunakan sebagai alat bantu pengambilan keputusan berbasis data.