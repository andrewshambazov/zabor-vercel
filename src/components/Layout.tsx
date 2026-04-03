import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { Calculator } from "lucide-react";

export default function Layout() {
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowCta(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Sticky CTA */}
      {showCta && (
        <div className="fixed bottom-6 right-6 z-40 animate-in slide-in-from-bottom-4 duration-300">
          <Link
            to="/contacts"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-full shadow-lg font-semibold text-sm transition-colors"
          >
            <Calculator className="w-4 h-4" />
            Получить расчёт
          </Link>
        </div>
      )}
    </div>
  );
}
