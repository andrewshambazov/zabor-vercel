import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { to: "/", label: "Главная" },
  { to: "/catalog", label: "Каталог" },
  { to: "/prices", label: "Цены" },
  { to: "/portfolio", label: "Портфолио" },
  { to: "/about", label: "О компании" },
  { to: "/contacts", label: "Контакты" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow ${
        scrolled ? "shadow-md" : "border-b border-gray-200"
      }`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">З</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-gray-900 leading-tight text-sm lg:text-base">
                ООО «Заборы Рязани»
              </div>
              <div className="text-xs text-gray-500">Заборы. Ворота. Навесы.</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? "text-orange-500 bg-orange-50"
                      : "text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Phones */}
          <div className="hidden md:flex flex-col items-end gap-0.5 shrink-0">
            <a
              href="tel:+74912995331"
              className="flex items-center gap-1 text-sm font-semibold text-gray-800 hover:text-orange-500 transition-colors"
            >
              <Phone className="w-3 h-3 text-orange-500" />
              +7(4912)99-53-31
            </a>
            <a
              href="tel:+79156005438"
              className="flex items-center gap-1 text-sm font-semibold text-gray-800 hover:text-orange-500 transition-colors"
            >
              <Phone className="w-3 h-3 text-orange-500" />
              +7(915)600-54-38
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden p-2 rounded text-gray-700 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white shadow-lg">
          <div className="container mx-auto px-4 py-3 max-w-7xl">
            <nav className="flex flex-col gap-1 mb-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded text-sm font-medium transition-colors ${
                      isActive
                        ? "text-orange-500 bg-orange-50"
                        : "text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex flex-col gap-1 pt-3 border-t border-gray-100">
              <a href="tel:+74912995331" className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                <Phone className="w-4 h-4 text-orange-500" />
                +7(4912)99-53-31
              </a>
              <a href="tel:+79156005438" className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                <Phone className="w-4 h-4 text-orange-500" />
                +7(915)600-54-38
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
