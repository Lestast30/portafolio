import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Efrén Carlos Villalobos — Data Engineer",
  description: "Data Engineer con 5 años de experiencia en Databricks, AWS, Terraform y más.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={geist.className}>
        <Nav />
        {children}
      </body>
    </html>
  );
}