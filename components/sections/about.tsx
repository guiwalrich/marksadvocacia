"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { UserCheck, Eye, Target, TrendingUp, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";

const differentiators = [
  {
    icon: UserCheck,
    label: "Atendimento Personalizado",
  },
  {
    icon: Eye,
    label: "Transparência em todas as etapas",
  },
  {
    icon: Target,
    label: "Estratégia Jurídica",
  },
  {
    icon: TrendingUp,
    label: "Compromisso com Resultados",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function About() {
  return (
    <Section id="about">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Left — Text */}
          <div className="flex flex-col gap-6">
            <motion.span
              variants={itemVariants}
              className="text-xs font-medium tracking-[0.15em] text-muted uppercase"
            >
              Sobre o Escritório
            </motion.span>

            <motion.div variants={itemVariants}>
              <Heading as="h2" size="h2" className="text-balance max-w-lg">
                Advocacia construída sobre confiança, estratégia e resultados.
              </Heading>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-muted leading-relaxed max-w-md"
            >
              Nosso compromisso é oferecer atendimento jurídico personalizado,
              com transparência, ética e excelência técnica. Atuamos de forma
              estratégica para proteger os interesses de nossos clientes,
              buscando sempre soluções eficientes e seguras para cada caso.
            </motion.p>

            {/* Differentiators */}
            <motion.ul
              variants={itemVariants}
              className="flex flex-col gap-3 mt-2"
            >
              {differentiators.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary shrink-0">
                    <item.icon size={16} />
                  </span>
                  <span className="text-sm text-foreground">
                    {item.label}
                  </span>
                </li>
              ))}
            </motion.ul>

            <motion.div variants={itemVariants} className="mt-2">
              <Button variant="outline" size="lg" asChild>
                <a href="#about">
                  Conheça nossa história
                  <ArrowRight size={16} />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Right — Image */}
          <motion.div
            variants={itemVariants}
            className="relative aspect-[3/4] lg:aspect-auto lg:h-[32rem] w-full overflow-hidden rounded-[1.5rem] bg-primary/5"
          >
            <Image
              src="/about-office.png"
              alt="Escritório Marks Cruz Advocacia"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
            />
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
