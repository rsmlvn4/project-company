// Mengimpor hook untuk menyimpan dan memperbarui data formulir.
import { useState } from 'react';

// Mendefinisikan komponen formulir kontak.
export default function ContactForm() {
  // Menyimpan nilai nama, email, dan pesan.
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  // Menandai apakah formulir sudah berhasil dikirim.
  const [submitted, setSubmitted] = useState(false);

  // Memperbarui nilai kolom yang sedang diubah.
  const handleChange = (e) => {
    // Mengambil nama kolom dan nilai terbarunya.
    const { name, value } = e.target;
    // Memperbarui kolom tanpa mengubah nilai kolom lain.
    setFormData({ ...formData, [name]: value });
  };

  // Memproses pengiriman formulir.
  const handleSubmit = (e) => {
    // Mencegah formulir memuat ulang halaman.
    e.preventDefault();
    // Memeriksa apakah semua kolom sudah diisi.
    if (formData.nama && formData.email && formData.pesan) {
      // Menampilkan konfirmasi ketika data lengkap.
      setSubmitted(true);
    } else {
      // Memberi tahu pengguna jika masih ada kolom kosong.
      alert('Mohon isi semua kolom!');
    }
  };

  // Menampilkan formulir atau konfirmasi setelah pengiriman.
  return (
    // Membatasi lebar dan mengatur tampilan bagian formulir.
    <section style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      {/* Menampilkan judul formulir kontak. */}
      <h2>Hubungi Kami</h2>
      {/* Memilih tampilan berdasarkan status pengiriman. */}
      {submitted ? (
        // Menampilkan konfirmasi dan ringkasan kontak setelah berhasil.
        <div style={{ color: 'green', padding: '1rem' }}>
          {/* Menyapa pengguna dengan nama yang dimasukkan. */}
          <h3>Terima kasih, {formData.nama}!</h3>
          {/* Mengonfirmasi penerimaan pesan dan alamat email. */}
          <p>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p>
        </div>
      ) : (
        // Menampilkan kolom isian ketika formulir belum dikirim.
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Mengisi nama lengkap pengguna. */}
          <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} />
          {/* Mengisi alamat email pengguna. */}
          <input type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} />
          {/* Mengisi pesan konsultasi pengguna. */}
          <textarea name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} />
          {/* Mengirim data formulir saat tombol ditekan. */}
          <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '0.5rem', border: 'none' }}>
            {/* Menampilkan label tombol pengiriman. */}
            Kirim Pesan
          </button>
        </form>
      )}
    </section>
  );
}
