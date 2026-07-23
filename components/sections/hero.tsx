"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Shield } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

      <Container className="relative pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-medium text-muted mb-6"
            >
              <Shield size={14} className="text-primary" />
              <span>Advocacia de Excelência desde 2010</span>
            </motion.div>

            <Heading as="h1" size="h1" className="text-balance">
              Confiança que{" "}
              <span className="text-primary-light">protege</span>{" "}
              seu patrimônio
            </Heading>

            <p className="mt-5 text-lg md:text-xl text-muted leading-relaxed max-w-lg">
              Advocacia especializada em Direito Previdenciário, Trabalhista, Civil e Empresarial. Atendimento personalizado com a excelência que seu caso merece.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" asChild>
                <a href="#cta">
                  Agende uma Consulta
                  <ArrowRight size={16} />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#about">Conheça o Escritório</a>
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-border grid grid-cols-3 gap-6"
            >
              {[
                { value: "15+", label: "Anos de Experiência" },
                { value: "2.000+", label: "Casos Resolvidos" },
                { value: "98%", label: "Taxa de Sucesso" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="block font-heading text-2xl md:text-3xl font-semibold text-primary">{stat.value}</span>
                  <span className="text-xs md:text-sm text-muted mt-1 block">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden bg-primary/5">
              <Image
                src="/about-me.jpg"
                alt="Marks Cruz Advocacia"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </Container>
    </section>
  );
}
