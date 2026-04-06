import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  Star,
  Phone,
  ArrowRight,
  Shield,
  Clock,
  Award,
  Truck,
  Calculator,
  CheckCircle,
  Tag,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Animated counter hook
function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, 1500, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl lg:text-5xl font-bold text-orange-500 mb-2">
        {count}{suffix}
      </div>
      <div className="text-gray-300 text-sm">{label}</div>
    </div>
  );
}

const services = [
  {
    title: "Заборы из профнастила",
    price: "от 2 400 руб./м.п.",
    image: "https://picsum.photos/seed/profnastil/600/350",
    features: [
      "Полностью закрывает участок от посторонних взглядов",
      "Долговечный — более 30 лет службы",
      "Полимерное покрытие различных цветов",
      "Высота от 1 до 3 метров",
      "Монтаж до 80 м.п. в день",
    ],
  },
  {
    title: "Заборы из металлического штакетника",
    price: "от 2 600 руб./м.п.",
    image: "https://picsum.photos/seed/shtaket/600/350",
    features: [
      "Продувается участок, постоянная циркуляция воздуха",
      "Регулируется расстояние между планками",
      "Срок службы от 30 лет",
      "Высота от 1.5 до 2.5 метров",
      "Монтаж до 80 м.п. в день",
    ],
  },
  {
    title: "Сварные секционные заборы",
    price: "от 3 000 руб./м.п.",
    image: "https://picsum.photos/seed/svarnoy/600/350",
    features: [
      "Подходит для загородных и городских объектов",
      "Срок эксплуатации более 15 лет",
      "Высота от 1.5 до 2.5 метров",
      "Секционный монтаж",
      "Порошковая покраска в любой цвет RAL",
    ],
  },
  {
    title: "Заборы из сетки рабица",
    price: "от 1 000 руб./м.п.",
    image: "https://picsum.photos/seed/rabica/600/350",
    features: [
      "Самое бюджетное ограждение для дачи",
      "Оцинкованная или окрашенная сетка",
      "Высота 1.5м, 1.8м, 2.0м",
      "Установка до 100 м.п. в день",
    ],
  },
  {
    title: "Ворота и калитки",
    price: "от 15 000 руб./шт.",
    image: "https://picsum.photos/seed/vorota/600/350",
    features: [
      "Распашные и откатные конструкции",
      "Автоматика под заказ",
      "Любые размеры",
      "Профнастил, металл, сетка",
    ],
  },
  {
    title: "Навесы для автомобилей",
    price: "от 6 000 руб./кв.м.",
    image: "https://picsum.photos/seed/navesy/600/350",
    features: [
      "Защита от дождя и снега",
      "Монтаж под ключ",
      "Любые размеры и конфигурации",
      "Профнастил или поликарбонат",
    ],
  },
];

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

const steps = [
  { num: "01", title: "Бесплатный замер", desc: "Выезжаем к вам без предоплаты, делаем точные замеры" },
  { num: "02", title: "Составляем смету", desc: "Согласовываем стоимость и сроки, подписываем договор" },
  { num: "03", title: "Доставляем материалы", desc: "Привозим всё необходимое на объект бесплатно" },
  { num: "04", title: "Монтаж за 1–3 дня", desc: "Профессиональная установка без ущерба качеству" },
  { num: "05", title: "Уборка и сдача", desc: "Убираем мусор, принимаете работу и подписываете акт" },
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
          style={{ backgroundImage: "url(https://picsum.photos/seed/hero-fence/1400/600)" }}
        />
        <div className="relative container mx-auto px-4 max-w-7xl py-20 lg:py-32">
          <div className="max-w-2xl">
            {/* Promo badge */}
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 mb-3">
              <Tag className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium">Скидка 5% при заказе от 500 м.п.</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 ml-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-gray-300 text-sm font-medium">Работаем по всей Рязанской области</span>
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
                to="/calculator"
                className="inline-flex items-center gap-2 border-2 border-orange-400 text-orange-300 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <Calculator className="w-4 h-4" />
                Калькулятор забора
              </Link>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Каталог заборов
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats counters */}
      <section className="py-14 bg-gray-800">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard value={15} suffix="+" label="лет на рынке" />
            <StatCard value={500} suffix="+" label="объектов сдано" />
            <StatCard value={3} suffix=" дня" label="срок установки" />
            <StatCard value={100} suffix="%" label="гарантия на работы" />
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

      {/* Services - detailed cards */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Виды заборов</h2>
            <p className="text-gray-500">Полный спектр услуг по установке заборов и ограждений</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="overflow-hidden hover:shadow-xl transition-shadow group flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <span className="text-white font-bold text-sm">{service.price}</span>
                  </div>
                </div>
                <CardContent className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 mb-3 text-base">{service.title}</h3>
                  <ul className="space-y-1.5 mb-4 flex-1">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2 mt-auto">
                    <Link
                      to="/contacts"
                      className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-2 px-3 rounded-lg transition-colors"
                    >
                      Заказать забор
                    </Link>
                    <Link
                      to="/calculator"
                      className="flex items-center gap-1 border border-orange-300 text-orange-500 hover:bg-orange-50 text-sm font-semibold py-2 px-3 rounded-lg transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      Цена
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
      <section className="py-8 bg-orange-500">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white text-center md:text-left">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 shrink-0 text-orange-200" />
                <span className="text-sm font-medium">При заказе от 50 м.п. — <strong>скидка 3%</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 shrink-0 text-orange-200" />
                <span className="text-sm font-medium">При заказе от 500 м.п. — <strong>скидка 5%</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 shrink-0 text-orange-200" />
                <span className="text-sm font-medium">Порошковая покраска — <strong>БЕСПЛАТНО</strong></span>
              </div>
            </div>
            <Link
              to="/akcii"
              className="shrink-0 bg-white text-orange-500 hover:bg-orange-50 px-6 py-2.5 rounded-lg font-bold transition-colors text-sm"
            >
              Все акции →
            </Link>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Готовый забор под ключ за 3 дня</h2>
            <p className="text-gray-500">Работаем быстро, качественно и прозрачно</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="relative text-center">
                <div className="w-14 h-14 bg-orange-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{step.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 bg-gray-50">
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
          <div className="text-center mt-8">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 border border-orange-300 text-orange-500 hover:bg-orange-50 px-6 py-2.5 rounded-lg font-semibold transition-colors text-sm"
            >
              Все отзывы <ArrowRight className="w-4 h-4" />
            </Link>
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
            <Link
              to="/calculator"
              className="inline-flex items-center justify-center gap-2 border border-orange-400 text-orange-300 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <Calculator className="w-4 h-4" />
              Рассчитать стоимость
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
