// Memuat aturan ESLint bawaan JavaScript.
import js from '@eslint/js'
// Memuat daftar variabel global yang tersedia di browser.
import globals from 'globals'
// Memuat aturan pemeriksaan React Hooks.
import reactHooks from 'eslint-plugin-react-hooks'
// Memuat aturan untuk komponen React yang dapat diperbarui saat pengembangan.
import reactRefresh from 'eslint-plugin-react-refresh'
// Memuat fungsi untuk menyusun konfigurasi ESLint.
import { defineConfig, globalIgnores } from 'eslint/config'

// Mengekspor konfigurasi ESLint proyek.
export default defineConfig([
  // Mengecualikan hasil build dari pemeriksaan.
  globalIgnores(['dist']),
  {
    // Menerapkan aturan pada berkas JavaScript dan JSX.
    files: ['**/*.{js,jsx}'],
    // Menggabungkan aturan JavaScript, React Hooks, dan React Refresh.
    extends: [
      // Menggunakan aturan rekomendasi JavaScript.
      js.configs.recommended,
      // Menggunakan aturan rekomendasi React Hooks.
      reactHooks.configs.flat.recommended,
      // Menggunakan aturan React Refresh untuk proyek Vite.
      reactRefresh.configs.vite,
    ],
    // Mengatur lingkungan bahasa untuk berkas yang diperiksa.
    languageOptions: {
      // Mengenali variabel global yang tersedia di browser.
      globals: globals.browser,
      // Mengaktifkan dukungan sintaks JSX.
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
