import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { clinic } from "@/lib/clinic";
import Header from "@/components/Header copy";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${clinic.name} | ${clinic.specialty} - ${clinic.area}`,
  description: `احجز موعدك في ${clinic.name} مع ${clinic.doctor[0].name}. ${clinic.specialty} في ${clinic.area}.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className={`${cairo.className} bg-background text-foreground antialiased`}>
        <Header/>
        <div className="mt-15">
        {children}
        </div>
      </body>
    </html>
  );
}