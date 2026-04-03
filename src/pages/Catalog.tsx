import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    id: 1,
    title: "Заборы из профнастила",
    desc: "Самый популярный вид ограждения. Профилированный лист надёжно защищает участок от пыли, шума и посторонних взглядов. Доступны вертикальное и горизонтальное расположение листа, оцинкованные и цветные варианты.",
    price: "от 2 400 руб/м.п.",
    image: "https://picsum.photos/seed/profnastil/600/350",
    features: ["Оцинкованный и цветной профлист", "Вертикальный и горизонтальный монтаж", "Высота от 1.5 до 3.0 м", "Гарантия на покрытие"],
  },
  {
    id: 2,
    title: "Заборы металлические сварные",
    desc: "Прочные секционные ограждения из металлопроката. Отличаются высокой прочностью и долговечностью. Подходят для промышленных объектов, коммерческой и жилой недвижимости.",
    price: "от 3 000 руб/м.п.",
    image: "https://picsum.photos/seed/svarnye/600/350",
    features: ["Секционная конструкция", "Столбы 60×60 мм", "Порошковая покраска", "Высота от 1.5 до 2.5 м"],
  },
  {
    id: 3,
    title: "Заборы из сетки рабица",
    desc: "Экономичный и практичный вариант для дач, огородов и садовых участков. Лёгкий монтаж, хорошая вентиляция участка. Несколько вариантов крепления сетки.",
    price: "от 1 000 руб/м.п.",
    image: "https://picsum.photos/seed/rabica/600/350",
    features: ["Оцинкованная сетка 55×55 мм", "Несколько способов крепления", "Высота от 1.5 до 2.0 м", "Секционный и натяжной варианты"],
  },
  {
    id: 4,
    title: "Забор из металлического штакетника",
    desc: "Современный и красивый вариант ограждения. Металлический штакетник с порошковым покрытием любых цветов RAL. Одностороннее и двустороннее расположение.",
    price: "от 2 600 руб/м.п.",
    image: "https://picsum.photos/seed/shtaketnik/600/350",
    features: ["Шаг штакетника 2–6 см", "Двустороннее покрытие", "Цвета RAL по каталогу", "Порошковая покраска БЕСПЛАТНО"],
  },
  {
    id: 5,
    title: "Заборы из сетки Fensys",
    desc: "Современные заборы из сварной 3D-сетки Fensys. Элегантный внешний вид, высокая прочность, не требуют особого обслуживания. Отлично подходят для загородных домов.",
    price: "от 2 700 руб/м.п.",
    image: "https://picsum.photos/seed/fensys/600/350",
    features: ["Сварная 3D-сетка", "Столбы 60×40 и 80×80", "Высота от 1.5 до 3.0 м", "Различные цвета"],
  },
  {
    id: 6,
    title: "Ворота и калитки из профнастила",
    desc: "Распашные ворота и калитки из профилированного листа. Органично дополняют заборы из профнастила. Устанавливаются как вместе с забором, так и отдельно.",
    price: "от 15 000 руб.",
    image: "https://picsum.photos/seed/vorotaprofl/600/350",
    features: ["Ширина ворот 3 м", "Ширина калитки 1 м", "Замки и петли в комплекте", "Покраска в цвет забора"],
  },
  {
    id: 7,
    title: "Ворота и калитки из металла",
    desc: "Сварные металлические ворота и калитки. Максимальная прочность и долговечность. Могут быть установлены как отдельная конструкция или в паре с любым забором.",
    price: "от 18 000 руб.",
    image: "https://picsum.photos/seed/vorotametal/600/350",
    features: ["Ширина ворот 3 м", "Ширина калитки 1 м", "Столбы 80×80 мм", "Порошковая покраска"],
  },
  {
    id: 8,
    title: "Автонавесы",
    desc: "Навесы для автомобилей из профнастила и металлоконструкций. Защищают автомобиль от осадков и прямых солнечных лучей. Размеры и конфигурация — по вашему проекту.",
    price: "по запросу",
    image: "https://picsum.photos/seed/navesy/600/350",
    features: ["Индивидуальные размеры", "Профнастил или поликарбонат", "Металлический каркас", "Покраска в любой цвет"],
  },
];

export default function Catalog() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">Каталог заборов и ограждений</h1>
          <p className="text-gray-400 text-lg">
            Полный ассортимент заборов, ворот, калиток и навесов в Рязани
          </p>
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Link to="/" className="hover:text-orange-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-gray-300">Каталог</span>
          </div>
        </div>
      </section>

      {/* Catalog grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <Card key={cat.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h2 className="text-xl font-bold text-gray-900">{cat.title}</h2>
                    <span className="shrink-0 bg-orange-50 text-orange-600 text-sm font-semibold px-3 py-1 rounded-full border border-orange-200">
                      {cat.price}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{cat.desc}</p>
                  <ul className="grid grid-cols-2 gap-1.5 mb-5">
                    {cat.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contacts"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Заказать расчёт <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-orange-500">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Порошковая покраска — БЕСПЛАТНО!</h2>
          <p className="text-orange-100 mb-6">
            При заказе любого забора — порошковая покраска в цвет по каталогу RAL без доплаты
          </p>
          <Link
            to="/prices"
            className="inline-flex items-center gap-2 bg-white text-orange-500 hover:bg-orange-50 px-8 py-3 rounded-lg font-bold transition-colors"
          >
            Смотреть цены <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
