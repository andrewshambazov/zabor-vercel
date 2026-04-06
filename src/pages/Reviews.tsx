import { Link } from "react-router-dom";
import { Star, Phone, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Клиент компании",
    date: "Март 2025",
    rating: 5,
    text: "Заказала забор в этой фирме, видела как они делали у моих соседей, ребята молодцы, мне понравилось их работа. Заказала 70 метров с профлистом, работали до позднего вечера, поставили за один день, бригадира зовут Артём. Советую, кому нужен надёжный забор.",
    type: "Забор из профнастила",
    initials: "АК",
  },
  {
    name: "Довольный заказчик",
    date: "Февраль 2025",
    rating: 5,
    text: "Хочу поблагодарить бригаду номер 4 — ребята просто супер, установили мне забор очень быстро и качественно. Валера, Сергей, Усатый и Владимир — советую всем, лучшая бригада!",
    type: "Металлический забор",
    initials: "МП",
  },
  {
    name: "Сергей К.",
    date: "Январь 2025",
    rating: 5,
    text: "Отличная компания! Сделали всё быстро и качественно. Заказывал забор из штакетника 60 метров с воротами и калиткой. Всё установили за 2 дня. Цена соответствует качеству. Рекомендую!",
    type: "Забор из штакетника",
    initials: "СК",
  },
  {
    name: "Наталья М.",
    date: "Декабрь 2024",
    rating: 5,
    text: "Заказывали забор из профнастила для дачи. Приехали на замер в тот же день. Смету прислали быстро. Установили забор через 3 дня после подписания договора. Очень довольны результатом, забор выглядит отлично!",
    type: "Забор из профнастила",
    initials: "НМ",
  },
  {
    name: "Алексей П.",
    date: "Ноябрь 2024",
    rating: 5,
    text: "Профессиональный подход, соблюдение сроков, качественные материалы. Заказывал сварной секционный забор с воротами. Всё чётко, без лишних вопросов и проволочек. Буду рекомендовать знакомым.",
    type: "Сварной секционный забор",
    initials: "АП",
  },
  {
    name: "Ирина Сидорова",
    date: "Октябрь 2024",
    rating: 5,
    text: "Обратилась по совету соседки. Поставили забор из сетки рабица вокруг всего участка — 120 метров. Всё сделали аккуратно, мусор убрали. Цена оказалась ниже, чем у конкурентов. Спасибо большое!",
    type: "Забор из сетки рабица",
    initials: "ИС",
  },
  {
    name: "Дмитрий В.",
    date: "Сентябрь 2024",
    rating: 5,
    text: "Делал навес для автомобиля. Выезд специалиста был на следующий день после звонка. Смета понравилась, цена адекватная. Навес поставили быстро, выглядит хорошо, уже третий месяц пользуемся — всё отлично.",
    type: "Навес для автомобиля",
    initials: "ДВ",
  },
  {
    name: "Людмила К.",
    date: "Август 2024",
    rating: 5,
    text: "Очень понравилась работа. Забор из профнастила поставили ровно, всё красиво. Бригада вежливая и аккуратная. Соседи тоже спрашивали контакты — порекомендовала вашу компанию. Спасибо!",
    type: "Забор из профнастила",
    initials: "ЛК",
  },
];

const colors = [
  "bg-orange-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-red-500",
  "bg-yellow-500",
  "bg-teal-500",
  "bg-pink-500",
];

export default function Reviews() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-900 py-12 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center gap-3 mb-3">
            <MessageSquare className="w-8 h-8 text-orange-400" />
            <h1 className="text-3xl font-bold">Отзывы клиентов</h1>
          </div>
          <p className="text-gray-400 max-w-xl">
            Реальные отзывы наших заказчиков из Рязани и Рязанской области
          </p>

          {/* Summary stats */}
          <div className="flex flex-wrap gap-6 mt-8">
            <div>
              <div className="text-3xl font-bold text-orange-400">500+</div>
              <div className="text-sm text-gray-400">выполненных заказов</div>
            </div>
            <div>
              <div className="flex items-center gap-1 text-3xl font-bold text-orange-400">
                5.0
                <Star className="w-6 h-6 fill-orange-400 text-orange-400" />
              </div>
              <div className="text-sm text-gray-400">средний рейтинг</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-400">15+</div>
              <div className="text-sm text-gray-400">лет на рынке</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardContent className="p-6 flex flex-col flex-1">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`w-10 h-10 ${colors[i % colors.length]} rounded-full flex items-center justify-center shrink-0`}
                    >
                      <span className="text-white font-bold text-sm">{review.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                      <div className="text-xs text-gray-400">{review.date}</div>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-orange-400 text-orange-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 text-sm leading-relaxed italic flex-1">
                    «{review.text}»
                  </p>

                  {/* Type badge */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="inline-block bg-orange-50 text-orange-600 text-xs font-medium px-2.5 py-1 rounded-full">
                      {review.type}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Leave review CTA */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Вы уже работали с нами? Поделитесь своим опытом!</p>
            <Link
              to="/contacts"
              className="inline-flex items-center gap-2 border-2 border-orange-400 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-2.5 rounded-lg font-semibold transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Оставить отзыв
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-orange-500 text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-2xl font-bold mb-4">Хотите стать нашим следующим довольным клиентом?</h2>
          <p className="text-orange-100 mb-6">Позвоните нам и получите бесплатную консультацию и замер</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+74912995331"
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-500 hover:bg-orange-50 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              <Phone className="w-4 h-4" />
              +7(4912)99-53-31
            </a>
            <Link
              to="/contacts"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-orange-500 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
