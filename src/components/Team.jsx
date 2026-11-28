// Mengimpor animasi untuk kartu anggota tim.
import { motion } from "framer-motion";
// Mengimpor gambar avatar pria untuk anggota tim.
import imgCowok from "../assets/avatar-cowok.svg";
// Mengimpor gambar avatar wanita untuk anggota tim.
import imgCewek from "../assets/avatar-cewek.svg";

// Menyimpan nama, jabatan, dan foto setiap anggota tim.
const teamMembers = [
  // Menambahkan profil CEO.
  { name: "Andi Wijaya", role: "CEO", img: imgCowok },
  // Menambahkan profil CTO.
  { name: "Siti Rahma", role: "CTO", img: imgCewek },
  // Menambahkan profil CMO.
  { name: "Budi Santoso", role: "CMO", img: imgCowok },
];

// Mendefinisikan bagian profil tim.
export default function Team() {
  // Menampilkan judul dan kartu anggota tim.
  return (
    // Menandai bagian tim dengan latar terang.
    <section id="team" className="section section-light">
      {/* Menampilkan judul bagian tim. */}
      <h3 className="section-heading">Tim Kami</h3>
      {/* Menyusun kartu anggota dalam kisi tiga kolom. */}
      <div className="grid-3">
        {/* Membuat kartu animasi untuk setiap anggota tim. */}
        {teamMembers.map((member, i) => (
          // Menampilkan profil anggota dengan animasi saat terlihat.
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.8 }}
            className="section-card team-card">
            {/* Menampilkan foto anggota dengan pemuatan tertunda. */}
            <img src={member.img} alt={member.name} loading="lazy" />
            {/* Menampilkan nama anggota. */}
            <h4>{member.name}</h4>
            {/* Menampilkan jabatan anggota. */}
            <p>{member.role}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}