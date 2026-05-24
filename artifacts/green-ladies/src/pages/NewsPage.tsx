import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import newsItems from "@/data/news";
import newsHero from "@/assets/images/gallery-outreach-program.jpg";
import { motion } from "framer-motion";

export default function NewsPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="page-hero with-image">
          <img src={newsHero} alt="Green Ladies outreach activity and community update" />

          <motion.div
            className="site-container page-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">Updates</span>
            <h1 className="page-title">The latest from the people behind the work.</h1>
            <p className="page-description">
              A space for milestones, activity notes, and stories from Green Ladies and the community.
            </p>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container">
            <div className="grid grid-4">
              {newsItems.map((item, index) => (
                <NewsCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
