import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, Calculator } from "lucide-react";

const catalogItems = [
  {
    group: "Заборы",
    items: [
      { label: "Заборы из профнастила", to: "/catalog" },
      { label: "Заборы из металлического штакетника", to: "/catalog" },
      { label: "Заборы сварные секционные", to: "/catalog" },
      { label: "Заборы из сетки рабица", to: "/catalog" },
      { label: "Кованые заборы", to: "/catalog" },
      { label: "Заборы из дерева", to: "/catalog" },
    ],
  },
  {
    group: "Ворота и калитки",
    items: [
      { label: "Ворота автоматические откатные", to: "/catalog" },
      { label: "Ворота механические откатные", to: "/catalog" },
      { label: "Ворота распашные", to: "/catalog" },
      { label: "Калитки", to: "/catalog" },
    ],
  },
  {
    group: "Дополнительно",
    items: [
      { label: "Кирпичные столбы", to: "/catalog" },
      { label: "Ленточный фундамент", to: "/catalog" },
      { label: "Навесы для автомобилей", to: "/catalog" },
    ],
  },
];

const aboutItems = [
  { label: "О компании", to: "/about" },
  { label: "Отзывы", to: "/reviews" },
  { label: "Вакансии", to: "/about" },
  { label: "Контакты", to: "/contacts" },
];

function DropdownMenu({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 px-3 py-2 rounded text-sm font-medium text-gray-700 hover:text-orange-500 hover:bg-gray-50 transition-colors"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div
          className="absolute top-full left-0 z-50 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl"
          style={{ minWidth: 280 }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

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
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                }`
              }
            >
              Главная
            </NavLink>

            {/* Catalog dropdown */}
            <DropdownMenu label="Каталог">
              <div className="p-3 grid grid-cols-1 gap-0">
                {catalogItems.map((group) => (
                  <div key={group.group} className="mb-3">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 mb-1">
                      {group.group}
                    </div>
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="block px-2 py-1.5 text-sm text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </DropdownMenu>

            <NavLink
              to="/prices"
              className={({ isActive }) =>
                `px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                }`
              }
            >
              Цены
            </NavLink>

            <NavLink
              to="/calculator"
              className={({ isActive }) =>
                `px-3 py-2 rounded text-sm font-medium transition-colors flex items-center gap-1 ${
                  isActive
                    ? "text-orange-500 bg-orange-50"
                    : "text-orange-500 hover:bg-orange-50"
                }`
              }
            >
              <Calculator className="w-3.5 h-3.5" />
              Калькулятор
            </NavLink>

            <NavLink
              to="/akcii"
              className={({ isActive }) =>
                `px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                }`
              }
            >
              Акции
            </NavLink>

            <NavLink
              to="/portfolio"
              className={({ isActive }) =>
                `px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                }`
              }
            >
              Фото
            </NavLink>

            {/* About dropdown */}
            <DropdownMenu label="О компании">
              <div className="p-2">
                {aboutItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block px-3 py-2 text-sm text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </DropdownMenu>
          </nav>

          {/* Phones + CTA */}
          <div className="hidden md:flex flex-col items-end gap-1 shrink-0">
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
            <Link
              to="/contacts"
              className="mt-1 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              Заказать звонок
            </Link>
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
        <div className="lg:hidden border-t border-gray-200 bg-white shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="container mx-auto px-4 py-3 max-w-7xl">
            <nav className="flex flex-col gap-1 mb-4">
              <NavLink
                to="/"
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded text-sm font-medium ${isActive ? "text-orange-500 bg-orange-50" : "text-gray-700"}`
                }
              >
                Главная
              </NavLink>

              {/* Mobile catalog */}
              <button
                onClick={() => setCatalogOpen((o) => !o)}
                className="flex items-center justify-between px-3 py-2 rounded text-sm font-medium text-gray-700 text-left"
              >
                Каталог
                <ChevronDown className={`w-4 h-4 transition-transform ${catalogOpen ? "rotate-180" : ""}`} />
              </button>
              {catalogOpen && (
                <div className="pl-4 flex flex-col gap-0.5">
                  {catalogItems.flatMap((g) =>
                    g.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className="px-3 py-1.5 text-sm text-gray-600 hover:text-orange-500"
                      >
                        {item.label}
                      </Link>
                    ))
                  )}
                </div>
              )}

              <NavLink to="/prices" onClick={() => setMenuOpen(false)} className={({ isActive }) => `px-3 py-2 rounded text-sm font-medium ${isActive ? "text-orange-500 bg-orange-50" : "text-gray-700"}`}>Цены</NavLink>
              <NavLink to="/calculator" onClick={() => setMenuOpen(false)} className={({ isActive }) => `px-3 py-2 rounded text-sm font-medium flex items-center gap-1 ${isActive ? "text-orange-500 bg-orange-50" : "text-orange-500"}`}>
                <Calculator className="w-4 h-4" /> Калькулятор
              </NavLink>
              <NavLink to="/akcii" onClick={() => setMenuOpen(false)} className={({ isActive }) => `px-3 py-2 rounded text-sm font-medium ${isActive ? "text-orange-500 bg-orange-50" : "text-gray-700"}`}>Акции</NavLink>
              <NavLink to="/portfolio" onClick={() => setMenuOpen(false)} className={({ isActive }) => `px-3 py-2 rounded text-sm font-medium ${isActive ? "text-orange-500 bg-orange-50" : "text-gray-700"}`}>Фото</NavLink>

              {/* Mobile about */}
              <button
                onClick={() => setAboutOpen((o) => !o)}
                className="flex items-center justify-between px-3 py-2 rounded text-sm font-medium text-gray-700 text-left"
              >
                О компании
                <ChevronDown className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
              </button>
              {aboutOpen && (
                <div className="pl-4 flex flex-col gap-0.5">
                  {aboutItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="px-3 py-1.5 text-sm text-gray-600 hover:text-orange-500"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </nav>

            <div className="flex flex-col gap-2 pt-3 border-t border-gray-100">
              <a href="tel:+74912995331" className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                <Phone className="w-4 h-4 text-orange-500" />
                +7(4912)99-53-31
              </a>
              <a href="tel:+79156005438" className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                <Phone className="w-4 h-4 text-orange-500" />
                +7(915)600-54-38
              </a>
              <Link
                to="/contacts"
                onClick={() => setMenuOpen(false)}
                className="mt-1 bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg text-center"
              >
                Заказать звонок
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
