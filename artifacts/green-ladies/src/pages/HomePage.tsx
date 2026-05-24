import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActivityCard from "@/components/ActivityCard";
import NewsCard from "@/components/NewsCard";
import programs from "@/data/programs";
import newsItems from "@/data/news";
import heroImage from "@/assets/images/hero.jpg";
import { Link } from "wouter";
import { ArrowRight, HeartHandshake, Images, Megaphone, UsersRound } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="hero">
          <div className="hero-image">
            <img src={heroImage} alt="Green Ladies Organization community activity" />
          </div>

          <motion.div
            className="site-container hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <motion.span className="hero-kicker" variants={fadeUp}>
              Green Ladies Organization
            </motion.span>

            <motion.h1
              className="hero-title"
              variants={fadeUp}
              transition={{ duration: 0.85, delay: 0.08, ease: "easeOut" }}
            >
              Women moving with purpose, service, and strength.
            </motion.h1>

            <motion.p
              className="hero-copy"
              variants={fadeUp}
              transition={{ duration: 0.75, delay: 0.16, ease: "easeOut" }}
            >
              Green Ladies brings women together through wellness, livelihood, and community activities. Through these programs, members build confidence, learn new skills, and support each other.
            </motion.p>

            <motion.div
              className="button-row"
              variants={fadeUp}
              transition={{ duration: 0.75, delay: 0.24, ease: "easeOut" }}
            >
              <Link href="/membership" className="btn btn-accent">
                Become a Member <ArrowRight size={18} />
              </Link>
              <Link href="/programs" className="btn btn-light">
                Explore Programs
              </Link>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.32 } },
              }}
            >
              {[
                ["Livelihood", "Skills, learning, and practical support for women"],
                ["Wellness", "Monthly movement and health-centered activities"],
                ["Community", "Service that reaches families, partners, and neighbors"],
              ].map(([number, label]) => (
                <motion.div key={number} className="stat-card" variants={fadeUp}>
                  <span className="stat-number">{number}</span>
                  <span className="stat-label">{label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container">
            <motion.div
              className="section-header centered text-center"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-eyebrow">What We Stand For</span>
              <h2 className="section-title">
                A community built through action.
              </h2>
              <p className="section-description">
                Every activity reflects a simple belief. Women deserve spaces where they can grow, lead, stay healthy, and support one another with dignity.
              </p>
            </motion.div>

            <div className="grid grid-3">
              {[
                {
                  icon: <HeartHandshake size={25} />,
                  title: "Confidence in Action",
                  text: "Programs are designed to help women build courage, skills, and a stronger sense of self.",
                },
                {
                  icon: <Megaphone size={25} />,
                  title: "Visible Community Work",
                  text: "Updates and activities are shared clearly so members and supporters can stay connected.",
                },
                {
                  icon: <Images size={25} />,
                  title: "Stories Worth Keeping",
                  text: "Photos and milestones preserve the people, effort, and moments behind the organization.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="feature-card formal-card"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-90px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="feature-icon">{item.icon}</div>
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-text">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section-soft">
          <div className="site-container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-eyebrow">Programs and Activities</span>
              <h2 className="section-title">Health, livelihood, and service in one community.</h2>
              <p className="section-description">
                From movement sessions to livelihood learning and outreach work, Green Ladies creates opportunities for women to stay active, capable, and involved.
              </p>
            </motion.div>

            <div className="grid grid-4">
              {programs.map((program, index) => (
                <ActivityCard key={program.id} program={program} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="site-section">
          <div className="site-container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-eyebrow">Community Notes</span>
              <h2 className="section-title">Stories from the community.</h2>
              <p className="section-description">
                Follow the programs, announcements, and moments that show how Green Ladies continues to serve and support women in the community.
              </p>
            </motion.div>

            <div className="grid grid-4">
              {newsItems.map((item, index) => (
                <NewsCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="site-section cta-band">
          <motion.div
            className="site-container cta-content"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.65 }}
          >
            <UsersRound size={42} />
            <h2 className="cta-title">Ready to be part of the work?</h2>
            <p className="cta-text">
              Women who want to join may coordinate with the Green Ladies president at the barangay
              and complete the membership form.
            </p>
            <Link href="/membership" className="btn btn-accent">
              See Membership Details
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
