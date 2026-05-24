import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import aboutHero from "@/assets/images/about-hero.jpg";
import { Eye, HeartHandshake, Lightbulb, Target } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="page-hero with-image">
          <img src={aboutHero} alt="Green Ladies officers and members" />
          <motion.div
            className="site-container page-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">About Green Ladies</span>
            <h1 className="page-title">Women working together through service and community action.</h1>
            <p className="page-description">
              Green Ladies believes that women become stronger when they are given space to learn, participate, and support their community.
            </p>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container split-grid">
            <motion.div
              className="story-card"
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <h2>A steady presence in the community.</h2>
              <p>
                Green Ladies brings women together through livelihood programs, wellness activities,
                and community-centered service. Its work is practical, visible, and grounded in the
                everyday needs of women and families.
              </p>
              <p>
                At the heart of the organization is a message of strength. Being a woman is not a weakness. It is a source of care, leadership, resilience, and action.
              </p>
              <blockquote className="quote">
                “Hindi basta mahihina ang kababaihan. Hindi limitasyon ang kasarian.”
              </blockquote>
            </motion.div>

            <motion.div
              className="photo-card"
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <img src={aboutHero} alt="Green Ladies community event" />
            </motion.div>
          </div>
        </section>

        <section className="site-section site-section-soft">
          <div className="site-container">
            <motion.div
              className="section-header centered text-center"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-eyebrow">The Work Behind the Name</span>
              <h2 className="section-title">A stronger community starts with empowered women.</h2>
            </motion.div>

            <div className="grid grid-4">
              {[
                [<Target size={24} />, "Purpose", "Create activities that help women stay involved, capable, and connected."],
                [<Eye size={24} />, "Vision", "A community where women move with confidence, dignity, and shared responsibility."],
                [<HeartHandshake size={24} />, "Advocacy", "Strengthen women through knowledge, participation, wellness, and service."],
                [<Lightbulb size={24} />, "Message", "Women carry strength that should be seen, supported, and respected."],
              ].map(([icon, title, text], index) => (
                <motion.div
                  key={String(title)}
                  className="info-card formal-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-90px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="info-icon">{icon}</div>
                  <h3 className="info-title">{title}</h3>
                  <p className="info-text">{text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
