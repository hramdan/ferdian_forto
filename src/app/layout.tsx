import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ferdian Trikusuma — PR & Corporate Communication Portfolio",
  description:
    "Interactive Toy Story & Neo-Brutalist portfolio of Ferdian Trikusuma, PR & Corporate Communications Specialist. Telkom Group, Runtut Media, KCIC Whoosh, and Universitas Brawijaya experience.",
  keywords: [
    "Ferdian Trikusuma",
    "Public Relations",
    "Corporate Communications",
    "Telkom Group",
    "KCIC Whoosh",
    "Andy's Room Portfolio",
    "Toy Story Portfolio",
  ],
  authors: [{ name: "Ferdian Trikusuma" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="antialiased andys-sky-bg min-h-screen text-toy-midnight relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
