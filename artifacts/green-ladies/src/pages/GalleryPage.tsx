import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryModal from "@/components/GalleryModal";
import galleryImages from "@/data/gallery";
import { motion } from "framer-motion";

export default function GalleryPage() {
  const [selected, setSelected] = useState<{ id: string; title: string; src: string } | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow bg-background">
        <section className="py-16 md:py-24 bg-muted border-b border-border/40">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold text-primary mb-6"
            >
              Gallery
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-foreground/70"
            >
              Silipin ang mga ngiti at masasayang alaala mula sa ating mga proyekto at pagtitipon.
            </motion.p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="break-inside-avoid"
                >
                  <div
                    className="relative group rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
                    onClick={() => setSelected(image)}
                    data-testid={`gallery-img-${image.id}`}
                  >
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                      <span className="bg-background/90 text-primary px-4 py-2 rounded-full font-bold text-sm">
                        Tingnan
                      </span>
                    </div>
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </motion.div>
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
