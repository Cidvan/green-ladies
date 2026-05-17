import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActivityCard from "@/components/ActivityCard";
import NewsCard from "@/components/NewsCard";
import programs from "@/data/programs";
import newsItems from "@/data/news";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Users, Leaf, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B5E20]/90 to-transparent z-10" />
          <img
            src="/src/assets/images/hero.png"
            alt="Green Ladies Community"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="container relative z-20 mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <h1
                className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg"
                data-testid="hero-heading"
              >
                Lakas, Kaliwanagan, at Pagkakaisa ng mga Kababaihan
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md">
                Isang samahan na nagpapakita ng mga adbokasiya at inisyatibo para sa mga kababaihan sa ating komunidad.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/membership">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-join-hero">
                    Sumali Na
                  </Button>
                </Link>
                <Link href="/programs">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 bg-white/10 hover:bg-white/20 text-white border-white border-2" data-testid="button-programs-hero">
                    Tingnan ang mga Programa
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission Snapshot */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center p-6"
              >
                <div className="h-16 w-16 bg-secondary text-primary rounded-full flex items-center justify-center mb-6 shadow-md">
                  <Heart size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">May Puso</h3>
                <p className="text-muted-foreground">Pagmamalasakit sa kapwa at sa komunidad.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center p-6"
              >
                <div className="h-16 w-16 bg-secondary text-primary rounded-full flex items-center justify-center mb-6 shadow-md">
                  <Users size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Pagkakaisa</h3>
                <p className="text-muted-foreground">Sama-samang pag-angat at pagsuporta sa bawat isa.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center p-6"
              >
                <div className="h-16 w-16 bg-secondary text-primary rounded-full flex items-center justify-center mb-6 shadow-md">
                  <Leaf size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Kaliwanagan</h3>
                <p className="text-muted-foreground">Pagpapalawak ng kaalaman at kakayahan ng mga kababaihan.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Programs */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">Ang Aming Mga Programa</h2>
                <p className="text-foreground/70 max-w-2xl">Mga inisyatibo na naglalayong patatagin at bigyang kakayahan ang mga kababaihan.</p>
              </div>
              <Link href="/programs">
                <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Lahat ng Programa <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.slice(0, 3).map((program, index) => (
                <ActivityCard key={program.id} program={program} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* News Highlights */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">Mga Pinakabagong Balita</h2>
                <p className="text-foreground/70 max-w-2xl">Alamin ang mga naganap sa ating samahan at komunidad.</p>
              </div>
              <Link href="/news">
                <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Iba Pang Balita <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {newsItems.slice(0, 3).map((item, index) => (
                <NewsCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Maging Bahagi ng Green Ladies</h2>
              <p className="text-xl mb-10 text-primary-foreground/90">
                Hindi limitasyon ang pagiging babae para maging mahina. May kapangyarihan at kaliwanagan ang bawat isa.
              </p>
              <Link href="/contact">
                <Button size="lg" className="text-lg px-10 py-6 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl">
                  Sumali Ngayon
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
