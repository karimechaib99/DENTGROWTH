import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DentaGrow — Croissance Dentaire",
  description: "Plateforme SaaS de croissance et gestion pour cabinets dentaires marocains",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
