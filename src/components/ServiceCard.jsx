// Mendefinisikan kartu layanan dengan judul, deskripsi, dan ikon.
export default function ServiceCard({ title, description, icon }) {
  // Menampilkan informasi layanan dalam satu kartu.
  return (
    // Mengatur bingkai dan ukuran kartu layanan.
    <div style={{ border: '1px solid #cbd5e1', padding: '1.5rem', borderRadius: '8px', width: '250px' }}>
      {/* Menampilkan ikon layanan. */}
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      {/* Menampilkan nama layanan. */}
      <h3>{title}</h3>
      {/* Menampilkan penjelasan layanan. */}
      <p>{description}</p>
    </div>
  );
}
 