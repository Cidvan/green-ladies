import { Link } from "wouter";
import { Mail, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="footer">
      <motion.div
        className="site-container footer-grid"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <h3 className="footer-title">Green Ladies Organization</h3>
          <p>
            Bringing women together through wellness, livelihood, service, and leadership. Every activity is a way to help women grow stronger and more active in the community.
          </p>
        </div>

        <div>
          <h4>Website</h4>
          <ul className="footer-list">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/programs">Programs</Link></li>
            <li><Link href="/news">Updates</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/membership">Membership</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer-list">
            <li><MapPin size={16} /> Barangay-based organization in SADP1</li>
            <li><Users size={16} /> Contact person: Lorena Secoya, Green Ladies president</li>
            <li><Mail size={16} /> Other official contact details: To follow</li>
          </ul>
        </div>
      </motion.div>

      <div className="site-container footer-bottom">
        <span>&copy; {new Date().getFullYear()} Green Ladies Organization. All rights reserved.</span>
        <span>Service-learning website project</span>
      </div>
    </footer>
  );
}
