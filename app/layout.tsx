import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f6f2",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://markscruzadvocacia.com.br"),
  title: {
    default: "Marks Cruz Advocacia | Direito Previdenciário, Trabalhista e Cível",
    template: "%s | Marks Cruz Advocacia",
  },
  description:
    "Advocacia especializada em Direito Previdenciário, Trabalhista, Cível e Empresarial. Atendimento personalizado com excelência e compromisso.",
  keywords: [
    "advocacia",
    "direito previdenciário",
    "direito trabalhista",
    "direito cível",
    "direito empresarial",
    "advogado",
    "escritório de advocacia",
    "Marks Cruz",
    "consultoria jurídica",
    "processo judicial",
    "aposentadoria",
    "reclamação trabalhista",
  ],
  authors: [{ name: "Marks Cruz Advocacia" }],
  creator: "Marks Cruz Advocacia",
  publisher: "Marks Cruz Advocacia",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Marks Cruz Advocacia",
    title: "Marks Cruz Advocacia | Direito Previdenciário, Trabalhista e Cível",
    description:
      "Advocacia especializada em Direito Previdenciário, Trabalhista, Cível e Empresarial. Atendimento personalizado com excelência e compromisso.",
    url: "https://markscruzadvocacia.com.br",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marks Cruz Advocacia",
    description:
      "Advocacia especializada em Direito Previdenciário, Trabalhista, Cível e Empresarial.",
  },
  category: "law",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

