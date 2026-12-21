import type { Metadata } from "next";
import { Footer } from "./footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Анализатор YouTube-каналов",
  description:
    "Таблица Video и Shorts канала с просмотрами, лайками, комментариями и оценкой вирусности.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col antialiased">
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
