"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { faqItems } from "@/data/faq";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq">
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
            FAQ
          </span>
          <Heading as="h2" size="h2" className="mt-3 text-balance">
            Perguntas Frequentes
          </Heading>
          <p className="section-subtitle mx-auto mt-4">
            Esclareça as principais dúvidas sobre nosso atendimento e nossa
            forma de atuação.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="max-w-[900px] mx-auto divide-y divide-border"
        >
          {faqItems.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className="py-4 md:py-5">
                <button
                  onClick={() => toggle(item.id)}
                  className="flex items-center justify-between w-full text-left gap-4 group"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm md:text-base font-medium text-primary group-hover:text-primary-light transition-colors duration-200 pr-4">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 flex items-center justify-center w-6 h-6 rounded-full border border-border transition-all duration-300",
                      isOpen && "bg-primary border-primary",
                    )}
                  >
                    <Plus
                      size={14}
                      className={cn(
                        "text-primary transition-all duration-300",
                        isOpen && "rotate-45 text-primary-foreground",
                      )}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pb-1 text-sm md:text-base text-muted leading-relaxed max-w-[90%]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
