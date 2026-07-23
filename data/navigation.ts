export interface NavItem {
  label: string;
  href: string;
}

export const navigation: NavItem[] = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#about" },
  { label: "Áreas", href: "#areas" },
  { label: "Processo", href: "#process" },
  { label: "Depoimentos", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#cta" },
];

export const company = {
  name: "Marks Cruz Advocacia",
  shortName: "Marks Cruz",
  tagline: "Excelência em Direito",
  email: "contato@markscruz.adv.br",
  phone: "(87) 98137-0020",
  address: "Avenida Mestre Lula, 337, KG Empresarial, sala 08",
  city: "Juazeiro — BA",
  cep: "48903-295",
  social: {
    instagram: "https://www.instagram.com/markscruzadvocacia",
    linkedin: "https://linkedin.com/company/markscruzadvocacia",
  },
};
