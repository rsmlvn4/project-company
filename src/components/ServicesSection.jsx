// Mengimpor komponen kartu untuk menampilkan tiap layanan.
import ServiceCard from './ServiceCard';

// Mendefinisikan bagian yang berisi daftar layanan.
export default function ServicesSection() {
  // Menyimpan informasi layanan yang akan ditampilkan.
  const dataLayanan = [
    // Menyediakan informasi layanan pengembangan web.
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' },
    // Menyediakan informasi layanan aplikasi seluler.
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' },
    // Menyediakan informasi layanan desain antarmuka.
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' },
  ];
  // Menampilkan judul dan seluruh kartu layanan.
  return (
    // Mengatur jarak dan perataan bagian layanan.
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      {/* Menampilkan judul bagian layanan. */}
      <h2>Layanan Kami</h2>
      {/* Menyusun kartu layanan dalam satu baris. */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
        {/* Membuat kartu untuk setiap layanan dari daftar. */}
        {dataLayanan.map((item) => (
          // Mengirim informasi layanan ke komponen kartu.
          <ServiceCard 
            key={item.id} 
            title={item.title} 
            description={item.description} 
            icon={item.icon} 
          />
        ))}
      </div>
    </section>
  );
}
 