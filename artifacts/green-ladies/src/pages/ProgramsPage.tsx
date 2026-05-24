import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActivityCard from "@/components/ActivityCard";
import programs from "@/data/programs";
import programHero from "@/assets/images/program-zumba.jpg";
import { CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

export default function ProgramsPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="page-hero with-image">
          <img src={programHero} alt="Green Ladies monthly Zumba and wellness activity" />

          <motion.div
            className="site-container page-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">Programs</span>
            <h1 className="page-title">Practical activities with a real community pulse.</h1>
            <p className="page-description">
              Each program helps women stay active, informed, skilled, and connected through wellness sessions, livelihood work, and outreach.
            </p>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container">
            <motion.div
              className="schedule-box formal-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <h3><CalendarDays size={22} /> Regular Wellness Rhythm</h3>
              <p>
                The monthly Zumba session gives members a reason to gather, move, and stay consistent. It helps build health, confidence, and community connection.
              </p>
            </motion.div>

            <div className="grid grid-4" style={{ marginTop: 28 }}>
              {programs.map((program, index) => (
                <ActivityCard key={program.id} program={program} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
