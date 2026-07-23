"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const trustData = [
  {
    number: "15+",
    label: "Anos de Experiência",
  },
  {
    number: "1200+",
    label: "Clientes Atendidos",
  },
  {
    number: "98%",
    label: "Índice de Satisfação",
  },
  {
    number: "",
    label: "Atendimento em todo o Brasil",
    fullText: true,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Trust() {
  return (
    <Section className="border-t border-border/50">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-16"
        >
          {trustData.map((item) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              className="flex flex-col"
            >
              <div className="divider-primary mb-5" />
              {item.fullText ? (
                <span className="font-heading text-2xl md:text-3xl font-semibold text-primary leading-tight">
                  {item.label}
                </span>
              ) : (
                <>
                  <span className="font-heading text-4xl md:text-5xl font-semibold text-primary tracking-tight">
                    {item.number}
                  </span>
                  <span className="mt-2 text-sm text-muted">{item.label}</span>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
