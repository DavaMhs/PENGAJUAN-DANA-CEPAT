# PENGAJUAN-DANA-CEPAT
# Dana Cepat — Pengajuan Pinjaman Digital

Antarmuka web interaktif untuk layanan pengajuan pinjaman digital yang menggabungkan kalkulator simulasi cicilan dengan asisten *live chat* berbasis webhook **n8n**[cite: 1, 2].

## Fitur Utama

* **Simulasi Estimasi Cicilan:** Slider interaktif untuk memilih nominal pinjaman (Rp 1.000.000 – Rp 50.000.000, kelipatan Rp 500.000) dan tenor (3 – 36 bulan, kelipatan 3 bulan) dengan perhitungan bunga flat 1,5% per bulan. Hasil simulasi dapat langsung dikirim ke ruang chat melalui tombol *Gunakan Nominal Ini di Chat*.
* **Live Chat Terintegrasi n8n:** Pengguna dapat berinteraksi langsung dengan asisten pengajuan tanpa formulir panjang, lengkap dengan indikator mengetik (*typing indicator*) dan tombol *quick prompt* (Ajukan Pinjaman, Cek Syarat, Pilihan Tenor).
* **Manajemen Sesi Otomatis:** Setiap pengguna mendapatkan `sessionId` unik berformat `web-<uuid>` yang disimpan di `localStorage` (`dana_cepat_session_id`). Tersedia tombol **Sesi Baru** untuk mereset sesi dan memulai percakapan dari awal.
* **Informasi Persyaratan:** Menampilkan daftar data yang perlu disiapkan pengguna (Nama Lengkap sesuai KTP, NIK 16 digit, Nominal Jumlah Pinjaman, dan Pilihan Tenor).[cite: 1, 2]
