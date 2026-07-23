"use client";

import { motion } from "framer-motion";
import {
  MessageSquareText,
  Route,
  RefreshCw,
  Trophy,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Consulta Inicial",
    description:
      "Entendemos seu caso, analisamos os documentos e esclarecemos todas as dúvidas.",
  },
  {
    number: "02",
    icon: Route,
    title: "Estratégia Jurídica",
    description:
      "Definimos a melhor estratégia jurídica para alcançar o resultado esperado.",
  },
  {
    number: "03",
    icon: RefreshCw,
    title: "Acompanhamento",
    description:
      "Mantemos comunicação transparente durante todo o andamento do processo.",
  },
  {
    number: "04",
    icon: Trophy,
    title: "Resultado",
    description:
      "Atuamos com excelência para proteger seus direitos e buscar a melhor solução.",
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
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Process() {
  return (
    <Section id="process" className="bg-white">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <span className="text-xs font-medium tracking-[0.15em] text-muted uppercase">
            Processo
          </span>
          <Heading as="h2" size="h2" className="mt-3 text-balance">
            Como Trabalhamos
          </Heading>
          <p className="section-subtitle mx-auto mt-4">
            Cada cliente recebe um atendimento personalizado, conduzido com
            estratégia, transparência e excelência técnica.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6"
        >
          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-border" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="relative flex flex-col items-center md:items-start text-center md:text-left group"
            >
              {/* Number + Icon */}
              <div className="relative z-10 flex items-center justify-center w-24 h-24 rounded-[1.25rem] bg-background border border-border group-hover:border-primary-light/30 transition-colors duration-300">
                <step.icon
                  size={24}
                  className="text-primary group-hover:text-primary-light transition-colors duration-300"
                />
              </div>

              {/* Step number */}
              <span className="mt-4 text-xs font-semibold tracking-[0.12em] text-primary-light">
                {step.number}
              </span>

              {/* Title */}
              <h3 className="mt-2 font-heading text-lg font-semibold text-primary">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm text-muted leading-relaxed max-w-xs">
                {step.description}
              </p>

              {/* Mobile connector (vertical) */}
              {index < steps.length - 1 && (
                <div className="md:hidden w-px h-8 bg-border mt-4" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
