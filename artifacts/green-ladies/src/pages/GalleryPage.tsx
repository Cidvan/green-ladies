import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryModal from "@/components/GalleryModal";
import galleryImages, { type GalleryImage } from "@/data/gallery";
import galleryHero from "@/assets/images/gallery-green-ladies-team.jpg";
import { motion } from "framer-motion";

export default function GalleryPage() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="page-hero with-image">
          <img src={galleryHero} alt="Green Ladies officers and members gallery cover" />

          <motion.div
            className="site-container page-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">Gallery</span>
            <h1 className="page-title">Moments of service, learning, and shared pride.</h1>
            <p className="page-description">
              These photos show the people, activities, and milestones behind Green Ladies.
            </p>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container">
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <motion.button
                  key={image.id}
                  type="button"
                  className="gallery-item"
                  onClick={() => setSelected(image)}
                  initial={{ opacity: 0, y: 22, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.48, delay: Math.min(index * 0.035, 0.3) }}
                  whileHover={{ y: -6 }}
                >
                  <img src={image.src} alt={image.title} />
                  <span className="gallery-caption">
                    <strong>{image.title}</strong>
                    <span>{image.category}</span>
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <GalleryModal
          image={selected}
          open={!!selected}
          onOpenChange={(open) => !open && setSelected(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
