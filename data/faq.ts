export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "1",
    question: "Como funciona a primeira consulta?",
    answer:
      "Na primeira consulta, realizamos uma escuta atenta do seu caso, analisamos os documentos apresentados e esclarecemos todas as suas dúvidas. Ao final, traçamos um panorama jurídico inicial e apresentamos as possibilidades de atuação, sem qualquer compromisso imediato.",
  },
  {
    id: "2",
    question: "O atendimento é presencial ou online?",
    answer:
      "Oferecemos ambas as modalidades. Nosso escritório está preparado para atendimento presencial, mas também realizamos consultas online por videoconferência, garantindo comodidade e segurança para clientes em qualquer localidade.",
  },
  {
    id: "3",
    question: "Quais documentos devo levar?",
    answer:
      "Recomendamos trazer documentos pessoais (RG, CPF, comprovante de residência) e toda documentação relacionada ao caso, como contratos, notificações, comprovantes, correspondências e decisões judiciais ou administrativas, se houver.",
  },
  {
    id: "4",
    question: "Como acompanho meu processo?",
    answer:
      "Mantemos nossos clientes informados em todas as etapas. Você receberá relatórios periódicos sobre o andamento do seu caso e poderá entrar em contato conosco sempre que precisar de esclarecimentos ou atualizações.",
  },
  {
    id: "5",
    question: "Quanto tempo um processo pode durar?",
    answer:
      "O prazo de um processo varia conforme a complexidade do caso, a vara judicial e a fase em que se encontra. Após a análise inicial, nossa equipe apresenta uma estimativa realista do tempo esperado, considerando a experiência em casos similares.",
  },
  {
    id: "6",
    question: "O escritório atende empresas?",
    answer:
      "Sim. Oferecemos consultoria preventiva e contenciosa empresarial, abrangendo áreas como direito contratual, tributário, trabalhista e societário. Atendemos desde pequenas empresas até organizações de médio porte.",
  },
  {
    id: "7",
    question: "O atendimento é realizado em todo o Brasil?",
    answer:
      "Sim. Atuamos em todo o território nacional, seja por meio de atendimento online direto ou em parceria com correspondentes locais em diferentes estados, garantindo presença jurídica onde você precisar.",
  },
  {
    id: "8",
    question: "Como posso solicitar um orçamento?",
    answer:
      "Você pode solicitar um orçamento entrando em contato pelos nossos canais oficiais: telefone, e-mail ou diretamente pelo formulário em nosso site. Após uma breve análise inicial, apresentamos uma proposta transparente e personalizada.",
  },
];
