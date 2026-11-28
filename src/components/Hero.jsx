// Mendefinisikan bagian utama yang menyambut pengunjung.
export default function Hero() {
  // Menampilkan konten utama halaman.
  return (
    // Menata bagian hero agar teks berada di tengah.
    <section style={{ textAlign: 'center', padding: '4rem 1rem', background: '#f1f5f9' }}>
      {/* Menampilkan judul utama bisnis. */}
      <h1>Solusi Digital Terdepan untuk Bisnis Anda</h1>
      {/* Menjelaskan layanan secara singkat. */}
      <p>Kami membantu transformasi digital perusahaan Anda dengan teknologi modern.</p>
      {/* Menampilkan tombol untuk mempelajari layanan lebih lanjut. */}
      <button style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}>
        {/* Menampilkan teks pada tombol. */}
        Pelajari Lebih Lanjut
      </button>
    </section>
  );
}
