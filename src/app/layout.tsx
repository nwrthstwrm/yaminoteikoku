
import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Yami no Teikoku | Архив проклятых знаний",
  description:
    "Справочник по миру Yami no Teikoku. Расы, классы, способности и правила настольной ролевой игры.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
