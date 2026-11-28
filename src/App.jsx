// Mengimpor navigasi utama situs.
import Navbar from './components/Navbar';
// Mengimpor bagian sambutan halaman.
import Hero from './components/Hero';
// Mengimpor bagian daftar layanan.
import ServicesSection from './components/ServicesSection';
// Mengimpor formulir kontak.
import ContactForm from './components/ContactForm';
// Mengimpor bagian profil tim.
import Team from './components/Team';
// Mengimpor bagian footer halaman.
import Footer from './components/footer';
// Memuat gaya khusus untuk komponen utama.
import './App.css';
// Memuat gaya global aplikasi.
import './index.css';


// Mendefinisikan komponen utama aplikasi.
export default function App() {
  // Menyusun seluruh bagian halaman.
  return (
    // Mengelompokkan komponen tanpa menambah elemen pembungkus.
    <>
      {/* Menampilkan navigasi situs. */}
      <Navbar />
      {/* Menampilkan bagian sambutan. */}
      <Hero />
      {/* Menampilkan layanan yang tersedia. */}
      <ServicesSection />
      {/* Menampilkan profil anggota tim. */}
      <Team />
      {/* Menampilkan formulir untuk menghubungi bisnis. */}
      <ContactForm />
      {/* Menampilkan informasi footer. */}
      <Footer />
    </>
  );
}