// Mengimpor komponen animasi untuk elemen footer.
import { motion } from "framer-motion";

// Mendefinisikan bagian footer halaman.
export default function Footer() {
  // Menampilkan footer dengan animasi saat terlihat.
  return (
    // Menandai area kontak dan footer.
    <footer id="contact" className="footer">
      {/* Menampilkan hak cipta dengan efek muncul. */}
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        {/* Menampilkan informasi hak cipta situs. */}
        &copy; 2025 Tech Nova. All rights reserved.
      </motion.p>
    </footer>
  );
}
