import { Link } from "react-router-dom";
import {
  Star,
  Phone,
  ArrowRight,
  Shield,
  Clock,
  Award,
  Truck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const advantages = [
  {
    icon: <Shield className="w-6 h-6 text-orange-500" />,
    title: "Гарантия на работы",
    desc: "Письменная гарантия на все виды выполненных работ",
  },
  {
    icon: <Clock className="w-6 h-6 text-orange-500" />,
    title: "Работаем круглый год",
    desc: "Устанавливаем заборы в любое время года без перерывов",
  },
  {
    icon: <Award className="w-6 h-6 text-orange-500" />,
    title: "Опыт с 2010 года",
    desc: "Более 15 лет на рынке установки заборов и ограждений",
  },
  {
    icon: <Truck className="w-6 h-6 text-orange-500" />,
    title: "Бесплатная доставка",
    desc: "Доставка материалов по городу Рязань бесплатно",
  },
];

const services = [
  {
    title: "Заборы из профнастила",
    desc: "Надёжные и долговечные заборы из профилированного листа различных цветов",
    price: "от 2 400 руб/м.п.",
    image: "https://picsum.photos/seed/fence1/400/250",
  },
  {
    title: "Металлические сварные заборы",
    desc: "Прочные сварные ограждения из металлопроката для максимальной защиты",
    price: "от 3 000 руб/м.п.",
    image: "https://picsum.photos/seed/fence2/400/250",
  },
  {
    title: "Заборы из сетки рабица",
    desc: "Экономичный вариант ограждения для дачных участков и садовых территорий",
    price: "от 1 000 руб/м.п.",
    image: "https://picsum.photos/seed/fence3/400/250",
  },
  {
    title: "Забор из штакетника",
    desc: "Современные металлические штакетники с покрытием различных цветов RAL",
    price: "от 2 600 руб/м.п.",
    image: "https://picsum.photos/seed/fence4/400/250",
  },
  {
    title: "Ворота и калитки",
    desc: "Распашные ворота и калитки из профнастила и металла под ключ",
    price: "от 15 000 руб.",
    image: "https://picsum.photos/seed/fence5/400/250",
  },
  {
    title: "Автонавесы",
    desc: "Навесы для автомобилей — практичная защита от осадков на вашем участке",
    price: "по запросу",
    image: "https://picsum.photos/seed/fence6/400/250",
  },
];

const reviews = [
  {
    name: "Клиент компании",
    text: "Заказала забор в этой фирме, видела как они делали у моих соседей, ребята молодцы, мне понравилось их работа. Заказала 70 метров с профлистом, работали до позднего вечера, поставили за один день, бригадира зовут Артём. Советую, кому нужен надёжный забор.",
    rating: 5,
  },
  {
    name: "Довольный заказчик",
    text: "Хочу поблагодарить бригаду номер 4, ребята просто супер, установили мне забор очень быстро и качественно. Валера, Сергей, Усатый и Владимир — советую всем, лучшая бригада!",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url(https://picsum.photos/seed/hero-fence/1400/600)",
          }}
        />
        <div className="relative container mx-auto px-4 max-w-7xl py-20 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-orange-300 text-sm font-medium">Работаем по всей Рязанской области</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Установка заборов и ограждений в{" "}
              <span className="text-orange-400">Рязани</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Профессиональный монтаж заборов, ворот и навесов под ключ. Более 15 лет опыта.
              Гарантия на все работы. Бесплатный расчёт и выезд специалиста.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contacts"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Получить расчёт бесплатно
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Каталог заборов
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-white/10">
              {[
                ["15+", "лет опыта"],
                ["500+", "объектов сдано"],
                ["Гарантия", "на все работы"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-orange-400">{num}</div>
                  <div className="text-sm text-gray-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Почему выбирают нас</h2>
            <p className="text-gray-500">Наши преимущества перед другими компаниями</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv) => (
              <Card key={adv.title} className="border border-gray-100 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-4">{adv.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{adv.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{adv.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Наши услуги</h2>
            <p className="text-gray-500">Полный спектр услуг по установке заборов и ограждений</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-500 mb-3 leading-relaxed">{service.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-500 font-semibold text-sm">{service.price}</span>
                    <Link
                      to="/catalog"
                      className="text-sm text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-1"
                    >
                      Подробнее <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/prices"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Смотреть все цены <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="py-12 bg-orange-500">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Расчёт стоимости забора — БЕСПЛАТНО!</h2>
              <p className="text-orange-100">Вызов специалиста для замера и консультации без оплаты</p>
            </div>
            <Link
              to="/contacts"
              className="shrink-0 bg-white text-orange-500 hover:bg-orange-50 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Заказать звонок
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Отзывы клиентов</h2>
            <p className="text-gray-500">Что говорят наши заказчики</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reviews.map((review, i) => (
              <Card key={i} className="border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic mb-4">
                    «{review.text}»
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-500 font-bold text-xs">К</span>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{review.name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-3xl font-bold mb-4">Готовы обсудить ваш проект?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Позвоните нам или оставьте заявку — наш специалист бесплатно проконсультирует и рассчитает стоимость
          </p>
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
