import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Heart, Shield, BookOpen } from "lucide-react";

export default function MembershipPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow bg-background">
        {/* Page Header */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold mb-6"
            >
              Membership
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-primary-foreground/90"
            >
              Maging isang opisyal na Green Lady. Sumali sa aming lumalaking pamilya ng mga matatapang na Filipina.
            </motion.p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-16">

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-foreground mb-8">Mga Benepisyo</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center">
                        <Heart size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Supportive Community</h3>
                      <p className="text-muted-foreground">Isang pamilya na laging nandiyan para sumuporta.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center">
                        <BookOpen size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Libreng Trainings</h3>
                      <p className="text-muted-foreground">Access sa aming mga livelihood at skill-building workshops.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center">
                        <Shield size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Health & Wellness</h3>
                      <p className="text-muted-foreground">Prioridad sa aming mga medical missions at health seminars.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center">
                        <CheckCircle2 size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Voting Rights</h3>
                      <p className="text-muted-foreground">Boses sa pagpapasya ng mga susunod na proyekto ng samahan.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Requirements & Steps */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="border-border/50 shadow-lg bg-card">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-foreground mb-6">Paano Sumali?</h2>

                    <div className="mb-8">
                      <h3 className="font-bold text-primary mb-3">Mga Kinakailangan:</h3>
                      <ul className="list-disc pl-5 space-y-2 text-foreground/80">
                        <li>Filipina, 18 taong gulang pataas</li>
                        <li>Residente ng komunidad</li>
                        <li>May pusong maglingkod sa kapwa</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-primary mb-4">Mga Hakbang:</h3>
                      <ol className="space-y-4">
                        <li className="flex gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">1</span>
                          <span className="text-foreground/80">Kumpletuhin ang application form sa ibaba.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">2</span>
                          <span className="text-foreground/80">Dumalo sa aming monthly orientation meeting.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">3</span>
                          <span className="text-foreground/80">Tanggapin ang iyong Green Ladies ID at opisyal na pin.</span>
                        </li>
                      </ol>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-muted text-center">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground mb-6">Maging Bahagi ng Green Ladies!</h2>
            <p className="text-lg text-foreground/70 mb-8">
              Handa na ba kayong maging bahagi ng pagbabago? Simulan ang iyong paglalakbay kasama namin.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-6">Mag-apply Ngayon</Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
