# Panduan Lengkap Pengerjaan UAS - EcoScan AI

Yooo bro! Ini panduan lengkap buat jalanin project **EcoScan AI** yang udah gue siapin buat lu. 
Project ini udah mencakup semua requirement UAS lu:
1. **Gemini AI Integration** (Output JSON).
2. **History & State Management** (Penyimpanan Data).
3. **Geo-Tagging & Maps** (Peta Interaktif).
4. **UI/UX Premium** (Pake React Native Paper + Custom Theme).

---

## 🚀 Langkah 1: Persiapan API Key (PENTING!)

Lu harus masukin API KEY lu biar AI-nya jalan.

1. Buka file: `src/utils/constants.js`.
2. Cari baris: `export const GEMINI_API_KEY = "YOUR_MM_API_KEY_HERE";`.
3. Ganti tulisan `YOUR_MM_API_KEY_HERE` sama API Key Gemini lu yang asli.

> **Catatan:** Kalau lu mau Petanya jalan mulus di Android (Production/APK), lu mungkin butuh API Key Google Maps di `app.json`, tapi buat tes di Expo Go biasanya aman-aman aja (atau bakal muncul warning doang).

## 🏃 Langkah 2: Cara Jalanin Project

1. Pastikan lu udah di dalam folder `EcoScanAI`. Kalau belum, ketik:
   ```bash
   cd EcoScanAI
   ```
2. Install semua dependencies (kalo tadi belum kelar):
   ```bash
   npm install
   ```
3. Jalanin aplikasinya:
   ```bash
   npx expo start -c
   ```
   (Pake `-c` buat clear cache biar ga ada sisa error aneh-aneh).

4. Scan QR code yang muncul pake HP lu (pake aplikasi **Expo Go**).

---

## 📂 Struktur Project (Buat Jawab Pertanyaan Dosen)

Biar lu keliatan ngerti pas ditanya dosen, nih gue jelasin strukturnya:

*   **`App.js`**: Pintu masuk aplikasi. Di sini kita atur Navigasi (Pindah-pindah halaman) dan Tema warna.
*   **`src/services/`**: Otak aplikasi.
    *   `geminiService.js`: Tempat kita manggil AI. Di sini ada **Prompt Engineering** pake format JSON biar rapi.
    *   `storageService.js`: Tempat nyimpen riwayat (pake `AsyncStorage`). Ini jawaban buat tugas "State Management".
    *   `locationService.js`: Buat ngambil koordinat GPS.
*   **`src/screens/`**: Tampilan halaman.
    *   `HomeScreen.js`: Halaman depan.
    *   `CameraScreen.js`: Buat foto sampah.
    *   `ResultScreen.js`: Nampilin hasil analisis AI (Kategori, Harga, Saran).
    *   `HistoryScreen.js`: Nampilin daftar riwayat DAN Peta (Map). Ada tombol toggle (ganti-ganti) antara List sama Map.

---

## 💡 Bocoran Jawaban Ujian

Kalau ditanya soal **Tugas 1 (Prompt Engineering)**:
> "Saya memodifikasi system prompt di `src/utils/constants.js` agar Gemini mengembalikan respons dalam format JSON murni. Saya melakukan parsing JSON di `geminiService.js` untuk mendapatkan kategori dan harga estimasi yang akurat."

Kalau ditanya soal **Tugas 2 (Geo-Tagging)**:
> "Saya menggunakan library `expo-location` untuk mengambil koordinat (latitude/longitude) secara parallel saat proses capturing foto. Data ini kemudian ditampilkan menggunakan `react-native-maps` di halaman History."

Kalau ditanya soal **State Management**:
> "Untuk data persistency yang ringan seperti riwayat scan local, saya menggunakan `AsyncStorage`. Ini efisien karena data disimpan di device pengguna dan tidak hilang saat aplikasi ditutup."

---

## ⚠️ Troubleshooting (Kalo ada Error)

*   **Error "GoogleGenerativeAI is not defined"**: Cek koneksi internet lu, atau cek `npm install @google/generative-ai` udah sukses belum.
*   **Peta Blank/Grid Kosong**: Itu biasa di Android Emulator kalo ga ada API Key. Coba tes di HP fisik (Real Device) pake Expo Go, biasanya lebih aman.
*   **Kamera Gelap**: Pastiin izin kamera udah di-Allow di HP lu.

Good luck bro! A-menanti! 👊
