import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import membershipHero from "@/assets/images/gallery-health-celebration.jpg";
import { CheckCircle2, ClipboardList, MapPin, MessageCircle, UsersRound } from "lucide-react";
import { motion } from "framer-motion";

export default function MembershipPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="page-hero with-image">
          <img src={membershipHero} alt="Green Ladies members during community membership activity" />

          <motion.div
            className="site-container page-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">Membership</span>
            <h1 className="page-title">For women who want to show up and take part.</h1>
            <p className="page-description">
              Membership starts by coordinating with the organization, completing the form, and joining the activities.
            </p>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container membership-panel">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="section-header">
                <span className="section-eyebrow">Who can join?</span>
                <h2 className="section-title">Women who want to participate, learn, and serve.</h2>
                <p className="section-description">
                  Green Ladies welcomes women in the community who want to join activities, support programs, and grow with other members.
                </p>
              </div>

              <ul className="check-list">
                <li><CheckCircle2 size={18} /> Open to women in the community</li>
                <li><CheckCircle2 size={18} /> Members may participate in monthly activities</li>
                <li><CheckCircle2 size={18} /> Members may join livelihood and wellness programs</li>
                <li><CheckCircle2 size={18} /> Interested applicants need to fill out a membership form</li>
              </ul>
            </motion.div>

            <div className="grid">
              {[
                [<MapPin size={22} />, "1. Visit the barangay", "Start by going to the barangay where the organization is based."],
                [<MessageCircle size={22} />, "2. Ask for the president", "Coordinate with Lorena Secoya, president of Green Ladies in SADP1."],
                [<ClipboardList size={22} />, "3. Complete the form", "Fill out the official membership form provided by the organization."],
                [<UsersRound size={22} />, "4. Take part", "Join activities, support programs, and become part of the Green Ladies community."],
              ].map(([icon, title, text], index) => (
                <motion.div
                  key={String(title)}
                  className="step-card formal-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-90px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="step-number">{icon}</div>
                  <h3 className="step-title">{title}</h3>
                  <p className="step-text">{text}</p>
                </motion.div>
              ))}

              <Link href="/contact" className="btn btn-primary">
                Send Online Inquiry
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
