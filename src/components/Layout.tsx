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
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
          <Link
            to="/calculator"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-full shadow-xl font-semibold text-sm transition-colors"
          >
            <Calculator className="w-4 h-4" />
            Калькулятор
          </Link>
          <a
            href="tel:+74912995331"
            className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-3 rounded-full shadow-xl font-semibold text-sm transition-colors"
          >
            <span className="text-orange-400">📞</span>
            Позвонить
          </a>
        </div>
      )}
    </div>
  );
}
