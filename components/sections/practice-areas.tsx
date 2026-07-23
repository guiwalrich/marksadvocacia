"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Briefcase,
  Scale,
  Building2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { practiceAreas } from "@/data/practice-areas";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Briefcase,
  Scale,
  Building2,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function PracticeAreas() {
  return (
    <Section id="areas" className="bg-white">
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
            Atuação
          </span>
          <Heading as="h2" size="h2" className="mt-3 text-balance">
            Áreas de Atuação
          </Heading>
          <p className="section-subtitle mx-auto mt-4">
            Atuação jurídica especializada para proteger seus direitos com
            estratégia e excelência.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {practiceAreas.map((area) => {
            const Icon = iconMap[area.icon];

            return (
              <motion.article
                key={area.id}
                variants={cardVariants}
                className="group relative flex flex-col p-8 md:p-10 rounded-3xl border border-border bg-background card-hover"
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary-lightest group-hover:text-primary transition-all duration-200 mb-6">
                  {Icon && <Icon size={26} />}
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl md:text-2xl font-semibold text-primary">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm md:text-base text-muted leading-relaxed">
                  {area.description}
                </p>

                {/* Link */}
                <a
                  href={area.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary-light hover:text-primary transition-colors duration-200"
                >
                  Saiba mais
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
