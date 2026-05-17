import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, HeartHandshake, Lightbulb } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Header */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src="/src/assets/images/about-hero.png"
            alt="About Green Ladies"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="container relative z-20 mx-auto px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-extrabold text-white mb-4"
            >
              Tungkol Sa Amin
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/90 max-w-2xl mx-auto"
            >
              Kilalanin ang samahan na nagpapalakas sa boses at kakayahan ng mga Filipina.
            </motion.p>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-primary mb-6">Ang Ating Kwento</h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Ang Green Ladies Organization ay isang online platform at samahan na nagpapakita ng mga adbokasiya,
                aktibidad, at inisyatibo para sa mga kababaihan sa komunidad. Nagsimula kami sa isang simpleng pangarap:
                na magkaroon ng ligtas at masiglang espasyo kung saan ang bawat babae ay maaaring matuto, lumago, at magtulungan.
              </p>
              <blockquote className="mt-8 border-l-4 border-accent pl-6 text-2xl font-medium text-foreground italic py-2">
                "Hindi limitasyon ang pagiging babae para maging mahina. May kapangyarihan at kaliwanagan ang bawat isa."
              </blockquote>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/30 transition-colors shadow-sm">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-secondary text-primary rounded-lg flex items-center justify-center mb-6">
                      <Target size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Aming Misyon</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Mapalawak ang kaalaman at patatagin ang mga kababaihan sa pamamagitan ng mga programa at edukasyon.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/30 transition-colors shadow-sm">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-secondary text-primary rounded-lg flex items-center justify-center mb-6">
                      <Eye size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Aming Bisyon</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Isang komunidad kung saan ang mga kababaihan ay may boses, kakayahan, at pantay na pagkakataon na umunlad.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/30 transition-colors shadow-sm">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-secondary text-primary rounded-lg flex items-center justify-center mb-6">
                      <HeartHandshake size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Aming Adbokasiya</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Isulong ang karapatan, kalusugan, at kabuhayan ng bawat Filipina sa ating lipunan.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/30 transition-colors shadow-sm">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-secondary text-primary rounded-lg flex items-center justify-center mb-6">
                      <Lightbulb size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Aming Layunin</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Maging isang gabay at inspirasyon sa mga kababaihan na nais gumawa ng positibong pagbabago.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
