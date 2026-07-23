export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ana Beatriz Oliveira",
    role: "Empresária",
    content:
      "O escritório conduziu meu caso com extrema competência e transparência. Me senti acolhida e segura durante todo o processo. Recomendo de olhos fechados.",
    rating: 5,
    avatar: "/avatars/avatar-1.jpg",
  },
  {
    id: "2",
    name: "Carlos Eduardo Mendes",
    role: "Engenheiro",
    content:
      "Profissionais incríveis. Resolveram uma questão trabalhista complexa com agilidade e precisão. A comunicação foi clara do início ao fim.",
    rating: 5,
    avatar: "/avatars/avatar-2.jpg",
  },
  {
    id: "3",
    name: "Mariana Costa Lima",
    role: "Professora",
    content:
      "Graças ao Marks Cruz Advocacia, consegui meu benefício previdenciário depois de anos de tentativas. Atendimento humano e técnico excepcional.",
    rating: 5,
    avatar: "/avatars/avatar-3.jpg",
  },
  {
    id: "4",
    name: "Fernando Albuquerque",
    role: "Médico",
    content:
      "Consultoria jurídica empresarial de alto nível. Resolveram questões contratuais que travavam o crescimento da minha clínica. Equipe nota 10.",
    rating: 5,
    avatar: "/avatars/avatar-4.jpg",
  },
];
