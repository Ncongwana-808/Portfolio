import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Lwazi Ncongwana — ICT Graduate, ERP & Software Developer",
  description:
    "Portfolio of Lwazi Ncongwana — BICT graduate from Durban University of Technology with practical experience in Odoo ERP development, PostgreSQL, Python, and backend systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#FAFAFB] font-sans text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
