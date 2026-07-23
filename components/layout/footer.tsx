"use client";

import Link from "next/link";
import { Camera, Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { navigation, company } from "@/data/navigation";

const practiceLinks = [
  { label: "Direito Previdenciário", href: "#areas" },
  { label: "Direito Trabalhista", href: "#areas" },
  { label: "Direito Civil", href: "#areas" },
  { label: "Direito Empresarial", href: "#areas" },
];

const quickLinks = navigation.filter((item) =>
  ["Início", "Sobre", "Áreas", "Contato"].includes(item.label),
);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contato" className="bg-primary text-white">
      <Container>
        <div className="py-16 md:py-20 lg:py-24">
          {/* Main grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="#hero" className="inline-block text-lg font-heading font-semibold text-white tracking-tight">{company.name}</Link>
              <p className="text-sm text-white/60 leading-relaxed mt-3 max-w-[280px]">Advocacia especializada com atendimento humanizado e compromisso com a excelência jurídica.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-semibold tracking-[0.12em] text-white/80 uppercase mb-5">Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((item) => (
                  <li key={item.label}><Link href={item.href} className="group inline-flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors duration-200">{item.label}<ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" /></Link></li>
                ))}
              </ul>
            </div>

            {/* Practice Areas */}
            <div>
              <h4 className="text-xs font-semibold tracking-[0.12em] text-white/80 uppercase mb-5">Áreas</h4>
              <ul className="space-y-3">
                {practiceLinks.map((item) => (
                  <li key={item.label}><Link href={item.href} className="group inline-flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors duration-200">{item.label}<ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" /></Link></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-semibold tracking-[0.12em] text-white/80 uppercase mb-5">Contato</h4>
              <ul className="space-y-4">
                <li><a href={"tel:" + company.phone} className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200"><Phone size={14} className="shrink-0 text-white/40" />{company.phone}</a></li>
                <li><a href="https://wa.me/5587981370020?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20gostaria%20de%20falar%20com%20o%20escrit%C3%B3rio%20Marks%20Cruz%20Advocacia" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200"><MessageCircle size={14} className="shrink-0 text-white/40" />WhatsApp</a></li>
                <li><a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-200"><Camera size={14} className="shrink-0 text-white/40" />Instagram</a></li>
                <li className="flex items-start gap-2 text-sm text-white/60"><MapPin size={14} className="shrink-0 text-white/40 mt-0.5" /><span>{company.address}<br />{company.city}</span></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>&copy; {year} {company.name}. Todos os direitos reservados.</p>
            <div className="flex items-center gap-6">
              <Link href="#contato" className="hover:text-white transition-colors duration-200">Política de Privacidade</Link>
              <Link href="#contato" className="hover:text-white transition-colors duration-200">Termos de Uso</Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
