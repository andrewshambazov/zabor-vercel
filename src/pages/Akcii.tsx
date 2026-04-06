import { Link } from "react-router-dom";
import { Tag, Phone, ArrowRight, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const promos = [
  {
    badge: "Всегда",
    color: "bg-green-500",
    title: "Бесплатный замер и консультация",
    desc: "Вызов специалиста для замера и профессиональной консультации — абсолютно бесплатно. Без предоплаты и обязательств.",
    details: [
      "Выезд специалиста в любой район Рязани",
      "Точные замеры и расчёт материалов",
      "Консультация по видам и материалам",
      "Составление сметы на месте",
    ],
    cta: "Вызвать замерщика",
    link: "/contacts",
    icon: "📐",
  },
  {
    badge: "Скидка",
    color: "bg-orange-500",
    title: "Скидка 3% при заказе от 50 м.п.",
    desc: "При заказе забора от 50 погонных метров вы получаете скидку 3% от общей стоимости. Действует на все виды заборов.",
    details: [
      "Скидка 3% при заказе от 50 м.п.",
      "Скидка 5% при заказе от 500 м.п.",
      "Распространяется на все виды заборов",
      "Скидка суммируется с другими акциями",
    ],
    cta: "Рассчитать стоимость",
    link: "/calculator",
    icon: "💰",
  },
  {
    badge: "Акция",
    color: "bg-blue-500",
    title: "Порошковая покраска столбов — БЕСПЛАТНО",
    desc: "При заказе забора с установкой — порошковая покраска металлических столбов в любой цвет RAL в подарок.",
    details: [
      "Любой цвет по каталогу RAL",
      "Долговечное порошковое покрытие",
      "Срок службы покраски от 15 лет",
      "Защита от коррозии и атмосферных осадков",
    ],
    cta: "Заказать забор",
    link: "/contacts",
    icon: "🎨",
  },
  {
    badge: "Акция",
    color: "bg-purple-500",
    title: "Расчёт стоимости онлайн за 1 минуту",
    desc: "Используйте наш онлайн-калькулятор, чтобы получить примерную стоимость забора прямо сейчас, не ожидая звонка.",
    details: [
      "Все популярные виды заборов",
      "Учёт ворот и калитки",
      "Расчёт бетонирования столбов",
      "Быстрая форма для точного расчёта",
    ],
    cta: "Открыть калькулятор",
    link: "/calculator",
    icon: "🧮",
  },
  {
    badge: "Сезон",
    color: "bg-red-500",
    title: "Работаем круглый год",
    desc: "Мы не делаем перерывов на зиму — устанавливаем заборы в любое время года. Цены не повышаются в зависимости от сезона.",
    details: [
      "Монтаж при любой погоде",
      "Одинаковые цены круглый год",
      "Бригады работают без выходных",
      "Мобильный офис 8:00–22:00 без выходных",
    ],
    cta: "Связаться с нами",
    link: "/contacts",
    icon: "❄️",
  },
  {
    badge: "Бонус",
    color: "bg-yellow-500",
    title: "Уборка мусора после монтажа",
    desc: "После установки забора наша бригада полностью убирает строительный мусор. Ваш участок останется чистым.",
    details: [
      "Вывоз строительного мусора",
      "Уборка территории после монтажа",
      "Выравнивание грунта у столбов",
      "Сдача объекта «под ключ»",
    ],
    cta: "Заказать забор",
    link: "/contacts",
    icon: "🧹",
  },
];

export default function Akcii() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-orange-500 py-12 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center gap-3 mb-3">
            <Tag className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Акции и спецпредложения</h1>
          </div>
          <p className="text-orange-100 max-w-xl">
            Актуальные акции и выгодные предложения от компании «Заборы Рязани»
          </p>
        </div>
      </section>

      {/* Promo banner */}
      <section className="bg-gray-900 py-6">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-orange-400" />
              <span className="text-sm">Акции действуют <strong>на постоянной основе</strong> — уточняйте условия у менеджеров</span>
            </div>
            <a
              href="tel:+74912995331"
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              +7(4912)99-53-31
            </a>
          </div>
        </div>
      </section>

      {/* Promos grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promos.map((promo) => (
              <Card key={promo.title} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                <div className={`${promo.color} px-5 py-3 flex items-center justify-between`}>
                  <span className="text-white font-bold text-sm uppercase tracking-wider">{promo.badge}</span>
                  <span className="text-2xl">{promo.icon}</span>
                </div>
                <CardContent className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-base mb-2">{promo.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{promo.desc}</p>
                  <ul className="space-y-1.5 mb-5 flex-1">
                    {promo.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={promo.link}
                    className="w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    {promo.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-2xl font-bold mb-4">Есть вопросы по акциям?</h2>
          <p className="text-gray-400 mb-6">Позвоните нам — менеджер подберёт лучшее предложение для вашего проекта</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+74912995331"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              +7(4912)99-53-31
            </a>
            <Link
              to="/contacts"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
