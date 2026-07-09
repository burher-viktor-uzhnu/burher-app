import Header from "../components/Header";
import Footer from "../components/Footer";
import { FavoritesProvider } from "../contexts/FavoritesContext";
import "./globals.css"; // або твій файл стилів

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900 antialiased世">
        <FavoritesProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}