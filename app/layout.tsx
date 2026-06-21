import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Quantum Edge Safety Consultants | Engineering Safety. Protecting People.",
  description:
    "Quantum Edge Safety Consultants is a global EHS engineering and risk advisory firm delivering industrial safety, fire safety, road safety, disaster management, and ISO 45001 compliance programs across oil & gas, manufacturing, construction, mining, and energy sectors.",
  keywords: [
    "EHS consulting",
    "industrial safety consultants",
    "ISO 45001",
    "fire risk assessment",
    "HIRA",
    "safety audit",
    "occupational safety",
  ],
  openGraph: {
    title: "Quantum Edge Safety Consultants",
    description: "Engineering Safety. Protecting People. Transforming Industries.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-base text-ink">
        {children}
      </body>
    </html>
  );
}
