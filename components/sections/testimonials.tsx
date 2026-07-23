"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { testimonials } from "@/data/testimonials";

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

export function Testimonials() {
  return (
    <Section id="testimonials">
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
            Depoimentos
          </span>
          <Heading as="h2" size="h2" className="mt-3 text-balance">
            O que nossos clientes dizem
          </Heading>
          <p className="section-subtitle mx-auto mt-4">
            A confiança dos nossos clientes reflete nosso compromisso com um
            atendimento jurídico de excelência.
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
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.id}
              variants={cardVariants}
              className="relative flex flex-col p-8 md:p-10 rounded-3xl border border-border bg-white card-hover"
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-primary/10 absolute top-8 right-8"
              />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-primary fill-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-sm md:text-base text-foreground leading-relaxed flex-1">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 pt-6 border-t border-border flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <span className="block text-sm font-semibold text-primary">
                    {testimonial.name}
                  </span>
                  <span className="text-xs text-muted">{testimonial.role}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
