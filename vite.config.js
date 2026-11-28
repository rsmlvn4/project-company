// Mengimpor fungsi konfigurasi bawaan Vite.
import { defineConfig } from 'vite'
// Mengimpor plugin React agar JSX dapat diproses Vite.
import react from '@vitejs/plugin-react'

// Menyimpan tautan dokumentasi konfigurasi Vite.
// https://vite.dev/config/
// Mengekspor konfigurasi proyek Vite.
export default defineConfig({
  // Mengaktifkan plugin React pada aplikasi.
  plugins: [react()],
})
