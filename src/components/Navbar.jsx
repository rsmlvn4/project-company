// Mendefinisikan navigasi utama situs.
export default function Navbar() {
  // Menampilkan logo dan daftar navigasi.
  return (
    // Menata area navigasi secara horizontal.
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#1e293b', color: '#fff' }}>
      {/* Menampilkan nama merek. */}
      <h2>TechNova</h2>
      {/* Menampilkan tautan ke bagian utama situs. */}
      <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem' }}>
        {/* Menampilkan tautan beranda. */}
        <li>Beranda</li>
        {/* Menampilkan tautan layanan. */}
        <li>Layanan</li>
        {/* Menampilkan tautan kontak. */}
        <li>Kontak</li>
      </ul>
    </nav>
  );
}
