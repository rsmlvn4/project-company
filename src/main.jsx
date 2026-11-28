// Mengimpor mode pemeriksaan tambahan React.
import { StrictMode } from 'react'
// Mengimpor fungsi untuk memasang aplikasi ke halaman.
import { createRoot } from 'react-dom/client'
// Memuat gaya global aplikasi.
import './index.css'
// Mengimpor komponen utama aplikasi.
import App from './App.jsx'

// Memasang aplikasi React pada elemen root halaman.
createRoot(document.getElementById('root')).render(
  // Mengaktifkan pemeriksaan tambahan selama pengembangan.
  <StrictMode>
    <App />
  </StrictMode>,
)
