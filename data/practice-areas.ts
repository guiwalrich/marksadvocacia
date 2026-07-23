export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    id: "previdenciario",
    title: "Direito Previdenciário",
    description:
      "Atuação em aposentadorias, benefícios do INSS, revisões, auxílios e planejamento previdenciário.",
    icon: "ShieldCheck",
    href: "#areas",
  },
  {
    id: "trabalhista",
    title: "Direito Trabalhista",
    description:
      "Defesa dos direitos de trabalhadores e empregadores em demandas trabalhistas.",
    icon: "Briefcase",
    href: "#areas",
  },
  {
    id: "civel",
    title: "Direito Cível",
    description:
      "Soluções jurídicas para contratos, responsabilidade civil, indenizações e litígios.",
    icon: "Scale",
    href: "#areas",
  },
  {
    id: "empresarial",
    title: "Direito Empresarial",
    description:
      "Consultoria e assessoria jurídica para empresas, contratos e gestão de riscos.",
    icon: "Building2",
    href: "#areas",
  },
];
