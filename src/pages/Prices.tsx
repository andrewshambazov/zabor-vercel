import { Link } from "react-router-dom";
import { AlertCircle, Phone } from "lucide-react";

type PriceRow = {
  name: string;
  sizes: { size: string; price: string }[];
};

type PriceSection = {
  title: string;
  rows: PriceRow[];
};

const priceSections: PriceSection[] = [
  {
    title: "Заборы из профнастила",
    rows: [
      {
        name: "Забор из оцинкованного профлиста С8, 2 лаги 40×20, столбы 60×40",
        sizes: [
          { size: "1,5 м", price: "2 400" },
          { size: "1,8 м", price: "2 500" },
          { size: "2,0 м", price: "2 600" },
        ],
      },
      {
        name: "Забор из цветного профлиста С8, 2 лаги, столбы 60×60 (бетонируются)",
        sizes: [
          { size: "1,5 м", price: "2 500" },
          { size: "1,8 м", price: "2 600" },
          { size: "2,0 м", price: "2 700" },
        ],
      },
      {
        name: "Забор двусторонний профлист С8, 2 лаги, столбы 60×60",
        sizes: [
          { size: "1,5 м", price: "2 800" },
          { size: "1,8 м", price: "2 900" },
          { size: "2,0 м", price: "3 000" },
        ],
      },
      {
        name: "Забор из профлиста С8 на трёх лагах, столбы 60×60",
        sizes: [
          { size: "1,5 м", price: "2 800" },
          { size: "1,8 м", price: "2 900" },
          { size: "2,0 м", price: "3 000" },
        ],
      },
      {
        name: "Забор горизонтальный С21-1030 (цинк/цвет)",
        sizes: [
          { size: "2,0 м (цинк)", price: "2 300" },
          { size: "2,0 м (цвет)", price: "2 400" },
          { size: "3,0 м (цвет)", price: "4 200" },
        ],
      },
      {
        name: "Ворота распашные из профлиста (ширина 3 м)",
        sizes: [{ size: "3,0 м", price: "22 000" }],
      },
      {
        name: "Калитка стандартная из профлиста (ширина 1 м)",
        sizes: [{ size: "стандарт", price: "15 000" }],
      },
    ],
  },
  {
    title: "Сварные металлические заборы",
    rows: [
      {
        name: "Сварной секционный забор, столбы 60×60 (бетонируются), секции 20×20",
        sizes: [
          { size: "1,5 м", price: "3 000" },
          { size: "1,8 м", price: "3 200" },
          { size: "2,0 м", price: "3 300" },
        ],
      },
      {
        name: "Ворота сварные металлические (ширина 3 м, столбы 80×80)",
        sizes: [{ size: "3,0 м", price: "25 000" }],
      },
      {
        name: "Калитка металлическая сварная (ширина 1 м)",
        sizes: [{ size: "стандарт", price: "18 000" }],
      },
    ],
  },
  {
    title: "Заборы из сетки рабица",
    rows: [
      {
        name: "Забор из сетки рабица, столбы 40×40 (Эконом)",
        sizes: [{ size: "1,5–2,0 м", price: "1 000" }],
      },
      {
        name: "Забор из сетки рабица на двух прожилинах 20×10, столбы 60×40",
        sizes: [
          { size: "1,5 м", price: "1 000" },
          { size: "1,8 м", price: "1 100" },
          { size: "2,0 м", price: "1 300" },
        ],
      },
      {
        name: "Забор натяжной из сетки рабица на трёх прожилинах, столбы 60×40",
        sizes: [
          { size: "1,5 м", price: "1 400" },
          { size: "1,8 м", price: "1 500" },
          { size: "2,0 м", price: "1 600" },
        ],
      },
      {
        name: "Забор секционный из сетки рабица, столбы 60×40",
        sizes: [
          { size: "1,5 м", price: "2 700" },
          { size: "1,8 м", price: "2 800" },
          { size: "2,0 м", price: "3 000" },
        ],
      },
      {
        name: "Ворота стандартные из сетки рабица (ширина 3 м)",
        sizes: [{ size: "3,0 м", price: "22 000" }],
      },
      {
        name: "Калитка стандартная из сетки рабица (ширина 1 м)",
        sizes: [{ size: "стандарт", price: "15 000" }],
      },
    ],
  },
  {
    title: "Металлический штакетник",
    rows: [
      {
        name: "Забор из штакетника, шаг 5 см, 2 лаги, столбы 60×60 (бетонируются)",
        sizes: [
          { size: "1,5 м", price: "2 600" },
          { size: "1,8 м", price: "2 700" },
          { size: "2,0 м", price: "2 800" },
        ],
      },
      {
        name: "Забор из штакетника, шаг 4 см",
        sizes: [
          { size: "1,5 м", price: "2 700" },
          { size: "1,8 м", price: "2 800" },
          { size: "2,0 м", price: "2 900" },
        ],
      },
      {
        name: "Забор из штакетника двусторонний, шаг 5 см",
        sizes: [
          { size: "1,5 м", price: "3 100" },
          { size: "1,8 м", price: "3 200" },
          { size: "2,0 м", price: "3 300" },
        ],
      },
      {
        name: "Забор из штакетника в шахматном порядке, двусторонний, шаг 6 см",
        sizes: [
          { size: "1,5 м", price: "4 100" },
          { size: "1,8 м", price: "4 200" },
          { size: "2,0 м", price: "4 300" },
        ],
      },
      {
        name: "Ворота из штакетника (ширина 3 м)",
        sizes: [{ size: "3,0 м", price: "26 000" }],
      },
      {
        name: "Калитка из штакетника (ширина 1 м)",
        sizes: [{ size: "стандарт", price: "20 000" }],
      },
    ],
  },
  {
    title: "Сетка Fensys",
    rows: [
      {
        name: "Забор из сетки Fensys, столбы 60×40",
        sizes: [
          { size: "1,5 м", price: "2 700" },
          { size: "1,8 м", price: "2 800" },
          { size: "2,0 м", price: "3 000" },
          { size: "3,0 м", price: "5 400" },
        ],
      },
      {
        name: "Ворота из сетки Fensys (ширина 3 м, столбы 80×80)",
        sizes: [{ size: "3,0 м", price: "36 000" }],
      },
      {
        name: "Калитка из сетки Fensys (ширина 1 м)",
        sizes: [{ size: "стандарт", price: "18 000" }],
      },
    ],
  },
  {
    title: "Дополнительные услуги",
    rows: [
      {
        name: "Один кирпичный столб (ширина 0,38 м, кирпич керамический облицовочный)",
        sizes: [
          { size: "2,0 м", price: "20 000" },
          { size: "2,2–2,5 м", price: "договорная" },
        ],
      },
      {
        name: "Ленточный фундамент армированный (за 1 м/п)",
        sizes: [{ size: "0,5 м глубина", price: "4 500" }],
      },
      {
        name: "Установка козырька для забора из профнастила (за 1 м/п)",
        sizes: [{ size: "—", price: "300" }],
      },
      {
        name: "Доставка материалов",
        sizes: [
          { size: "По городу", price: "Бесплатно" },
          { size: "За 1 км по области", price: "30" },
        ],
      },
    ],
  },
];

export default function Prices() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">Цены на заборы</h1>
          <p className="text-gray-400 text-lg">Стоимость установки заборов, ворот и ограждений в Рязани</p>
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Link to="/" className="hover:text-orange-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-gray-300">Цены</span>
          </div>
        </div>
      </section>

      {/* Notice */}
      <div className="bg-orange-50 border-b border-orange-200">
        <div className="container mx-auto px-4 max-w-7xl py-4">
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-orange-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Цены уточняйте у менеджеров по телефону</span>
            </div>
            <div className="text-orange-700">📌 Заказ менее 25 м — наценка 30%</div>
            <div className="text-orange-700">✅ Заказ более 500 м — скидка 5%</div>
            <div className="text-orange-700">📌 Ворота и калитки без забора — наценка 38%</div>
          </div>
        </div>
      </div>

      {/* Price tables */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-7xl space-y-10">
          {priceSections.map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-200">
                {section.title}
              </h2>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border-b border-gray-200">
                        Наименование
                      </th>
                      <th className="text-center px-4 py-3 font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap">
                        Высота / Размер
                      </th>
                      <th className="text-right px-4 py-3 font-semibold text-gray-700 border-b border-gray-200 whitespace-nowrap">
                        Цена, руб.
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.rows.map((row, ri) =>
                      row.sizes.map((size, si) => (
                        <tr
                          key={`${ri}-${si}`}
                          className={`${ri % 2 === 0 ? "bg-white" : "bg-gray-50/50"} hover:bg-orange-50/40 transition-colors`}
                        >
                          {si === 0 && (
                            <td
                              rowSpan={row.sizes.length}
                              className="px-4 py-3 text-gray-700 border-b border-gray-100 align-middle"
                            >
                              {row.name}
                            </td>
                          )}
                          <td className="px-4 py-2.5 text-center text-gray-600 border-b border-gray-100">
                            {size.size}
                          </td>
                          <td className="px-4 py-2.5 text-right font-semibold text-orange-600 border-b border-gray-100 whitespace-nowrap">
                            {size.price === "Бесплатно" || size.price === "договорная"
                              ? size.price
                              : `${size.price} ₽`}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <div className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-7xl py-6">
          <p className="text-xs text-gray-500 text-center">
            * Не является публичной офертой. Все цены указаны с учётом работы и расходных материалов (под ключ).
            Стоимость кирпичных, кованых и комбинированных заборов рассчитывается индивидуально.
          </p>
        </div>
      </div>

      {/* CTA */}
      <section className="py-12 bg-orange-500">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Нужен точный расчёт?</h2>
              <p className="text-orange-100">
                Позвоните нам — мы рассчитаем стоимость вашего забора бесплатно
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="tel:+74912995331"
                className="flex items-center gap-2 bg-white text-orange-500 hover:bg-orange-50 px-6 py-3 rounded-lg font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                Позвонить
              </a>
              <Link
                to="/contacts"
                className="flex items-center gap-2 border-2 border-white text-white hover:bg-orange-600 px-6 py-3 rounded-lg font-bold transition-colors"
              >
                Оставить заявку
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
