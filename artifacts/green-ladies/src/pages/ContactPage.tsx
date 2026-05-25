import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import contactHero from "@/assets/images/gallery-partner-visit.jpg";
import { CheckCircle2, Mail, MapPin, MessageSquare, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import { FaFacebook } from "react-icons/fa";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const values: FormValues = {
      fullName: String(form.get("fullName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      interest: String(form.get("interest") || ""),
      message: String(form.get("message") || ""),
    };

    console.log("Green Ladies inquiry:", values);
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="page-shell">
      <Navbar />

      <main className="site-main">
        <section className="page-hero with-image">
          <img src={contactHero} alt="Green Ladies partner visit and contact section cover" />

          <motion.div
            className="site-container page-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">Contact</span>
            <h1 className="page-title">Get in touch with Green Ladies.</h1>
            <p className="page-description">
              Reach out for membership, participation, partnership, or questions about the organization.
            </p>
          </motion.div>
        </section>

        <section className="site-section">
          <div className="site-container contact-grid">
            <motion.aside
              className="contact-card formal-card"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              <h2>Contact Person</h2>
              <p>
                For membership and organization-related concerns, interested women may coordinate
                with the Green Ladies president in SADP1.
              </p>

<div className="contact-list">
  <div className="contact-item">
    <UsersRound size={20} />
    <span><strong>Lorena Secoya</strong>, President of Green Ladies in SADP1</span>
  </div>

  <div className="contact-item">
    <FaFacebook size={20} />
    <span>
      Facebook:{" "}
      <a
        href="https://www.facebook.com/profile.php?id=100064372164798"
        target="_blank"
        rel="noopener noreferrer"
      >
        Green Ladies Official Page
      </a>
    </span>
  </div>

  <div className="contact-item">
    <MapPin size={20} />
    <span>
      Applicants may also visit the barangay and ask for the Green Ladies president.
    </span>
  </div>

  <div className="contact-item">
    <Mail size={20} />
    <span>
      Gmail:{" "}
      <a href="mailto:dasmarinascitygreenladies@gmail.com">
        dasmarinascitygreenladies@gmail.com
      </a>
    </span>
  </div>
</div>


            </motion.aside>

            <motion.section
              className="form-card"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6 }}
            >
              {submitted ? (
                <motion.div
                  className="success-box"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <CheckCircle2 size={42} />
                  <h2>Thank you for your message!</h2>
                  <p>
                    Your inquiry has been recorded on this demo website. The form can be
                    connected to a real database, email, or admin panel in a future phase.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form className="form-grid" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <label htmlFor="fullName">Full Name</label>
                    <input id="fullName" name="fullName" placeholder="Enter your full name" required />
                  </div>

                  <div className="form-row">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" placeholder="name@example.com" required />
                  </div>

                  <div className="form-row">
                    <label htmlFor="phone">Contact Number</label>
                    <input id="phone" name="phone" placeholder="09XX XXX XXXX" required />
                  </div>

                  <div className="form-row">
                    <label htmlFor="interest">Reason for Contacting</label>
                    <select id="interest" name="interest" required defaultValue="">
                      <option value="" disabled>Select one</option>
                      <option value="membership">Membership inquiry</option>
                      <option value="volunteer">Volunteer interest</option>
                      <option value="programs">Program participation</option>
                      <option value="partnership">Partnership or support</option>
                      <option value="other">Other concern</option>
                    </select>
                  </div>

                  <div className="form-row">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Write your message here..."
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Submit Inquiry
                  </button>
                </form>
              )}
            </motion.section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
