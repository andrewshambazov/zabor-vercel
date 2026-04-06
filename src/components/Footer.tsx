import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">З</span>
              </div>
              <span className="text-white font-bold">ООО «Заборы Рязани»</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Профессиональная установка заборов, ворот и ограждений в Рязани и Рязанской области с 2010 года.
            </p>
            <div className="flex items-start gap-2 text-sm text-gray-400">
              <Clock className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
              <div>
                <div>Офис: пн–пт 9:00–18:00</div>
                <div>Мобильный: 8:00–22:00 без выходных</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Навигация</h3>
            <nav className="flex flex-col gap-2">
              {[
                { to: "/", label: "Главная" },
                { to: "/catalog", label: "Каталог заборов" },
                { to: "/prices", label: "Цены" },
                { to: "/calculator", label: "Калькулятор забора" },
                { to: "/akcii", label: "Акции" },
                { to: "/portfolio", label: "Портфолио" },
                { to: "/reviews", label: "Отзывы" },
                { to: "/about", label: "О компании" },
                { to: "/contacts", label: "Контакты" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Виды заборов</h3>
            <nav className="flex flex-col gap-2">
              {[
                "Заборы из профнастила",
                "Заборы из штакетника",
                "Сварные секционные",
                "Заборы из сетки рабица",
                "Кованые заборы",
                "Ворота и калитки",
                "Навесы для автомобилей",
              ].map((item) => (
                <Link
                  key={item}
                  to="/catalog"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <div className="flex flex-col gap-3">
              <a href="tel:+74912995331" className="flex items-start gap-2 text-sm text-gray-400 hover:text-orange-400 transition-colors">
                <Phone className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                +7(4912)99-53-31
              </a>
              <a href="tel:+79156005438" className="flex items-start gap-2 text-sm text-gray-400 hover:text-orange-400 transition-colors">
                <Phone className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                +7(915)600-54-38
              </a>
              <a href="mailto:info@zabor-62.ru" className="flex items-start gap-2 text-sm text-gray-400 hover:text-orange-400 transition-colors">
                <Mail className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                info@zabor-62.ru
              </a>
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                г. Рязань, ул. Татарская д 21, «Флагман», оф. 404
              </div>
            </div>
            <Link
              to="/contacts"
              className="mt-4 inline-block bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Заказать звонок
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 max-w-7xl py-4">
          <p className="text-center text-xs text-gray-500">
            © 2010–{new Date().getFullYear()} ООО «Заборы Рязани». Установка заборов и ограждений в Рязани и Рязанской области, Тульской и Московской областях.
          </p>
        </div>
      </div>
    </footer>
  );
}
