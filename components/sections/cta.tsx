"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <Section id="cta" className="relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative bg-primary rounded-3xl md:rounded-[32px] px-6 py-16 md:py-24 lg:py-28 lg:px-12 text-center overflow-hidden"
        >
          {/* Subtle top accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-white/20 rounded-full" />

          {/* Background decorative grain */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.06),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(0,0,0,0.03),transparent_60%)]" />

          <div className="relative z-10 max-w-[700px] mx-auto">
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-block text-[10px] md:text-xs font-semibold tracking-[0.2em] text-white/60 uppercase mb-6 md:mb-8"
            >
              Atendimento Personalizado
            </motion.span>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <Heading as="h2" size="h2" light className="text-balance">
                Seu caso merece uma
                <br />
                estratégia jurídica sólida.
              </Heading>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-white/60 text-sm md:text-base leading-relaxed mt-4 md:mt-5 max-w-[560px] mx-auto"
            >
              Entre em contato com nossa equipe e agende uma consulta. Estamos
              preparados para oferecer atendimento especializado, transparente e
              comprometido com os melhores resultados.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mt-8 md:mt-10"
            >
              <Button
                variant="outline-white"
                size="lg"
                asChild
              >
                <a
                  href="https://wa.me/5587981370020?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20gostaria%20de%20falar%20com%20o%20escrit%C3%B3rio%20Marks%20Cruz%20Advocacia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={16} />
                  Fale Conosco
                </a>
              </Button>

              <Button
                variant="outline-white"
                size="lg"
                asChild
              >
                <a href="#contato">
                  Entrar em Contato
                  <ArrowRight size={14} />
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
