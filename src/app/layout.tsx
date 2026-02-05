import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";
import { Header } from "@/components/header";
import { ArrowUpFromDot } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevMotors - sua oficina especializada",
  description: "Oficinas de carros especializadas em diversas marcas e modelos.",
  keywords: [
    "oficina de carros",
    "manutenção automotiva",
    "reparação de veículos",
    "serviços automotivos",
    "oficina especializada",
    "mecânica de carros",
    "diagnóstico automotivo",
    "troca de óleo",
    "alinhamento e balanceamento",
    "revisão de veículos",
    "conserto de motores",
    "suspensão e freios",
    "instalação de acessórios automotivos",
    "oficina multimarca",
    "atendimento personalizado",
  ],
  authors: [{ name: "DevMotors", url: "https://devmotors.com.br" }],
  openGraph: {
    title: "DevMotors - sua oficina especializada",
    description:
      "Oficinas de carros especializadas em diversas marcas e modelos.",
    url: "https://devmotors.com.br",
    siteName: "DevMotors",
    images: [`${process.env.NEXT_PUBLIC_IMG_URL}/logo.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header />

        {children}

        <p className="footerGlobal">
          Todos os direitos reservados. &copy; @{new Date().getFullYear()}
        </p>
        <div className="scrollToTop">
          <Link href="/#top">
            <ArrowUpFromDot size={32} />
          </Link>
        </div>
      </body>
    </html>
  );
}
