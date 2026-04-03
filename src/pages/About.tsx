import { Link } from "react-router-dom";
import { CheckCircle, Shield, Clock, Award, Wrench, Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const advantages = [
  {
    icon: <Award className="w-7 h-7 text-orange-500" />,
    title: "Опыт с 2010 года",
    desc: "Более 15 лет успешной работы на рынке установки заборов и ограждений в Рязани и области",
  },
  {
    icon: <Shield className="w-7 h-7 text-orange-500" />,
    title: "Письменная гарантия",
    desc: "Даём письменную гарантию на все виды выполненных работ. Уверены в качестве каждого объекта",
  },
  {
    icon: <Clock className="w-7 h-7 text-orange-500" />,
    title: "Работаем круглый год",
    desc: "Устанавливаем заборы в любое время года без перерывов и выходных. Мобильный офис работает с 8:00 до 22:00",
  },
  {
    icon: <Wrench className="w-7 h-7 text-orange-500" />,
    title: "Спецоборудование",
    desc: "Имеется высокотехнологичное оборудование для комплексного монтажа любого вида ограждений",
  },
  {
    icon: <Users className="w-7 h-7 text-orange-500" />,
    title: "Профессиональные бригады",
    desc: "Опытные монтажные бригады с многолетним стажем. Сжатые сроки установки без ущерба качеству",
  },
  {
    icon: <CheckCircle className="w-7 h-7 text-orange-500" />,
    title: "Качественные материалы",
    desc: "Используем только проверенные и качественные материалы от надёжных поставщиков",
  },
];

const services = [
  "Заборы из профнастила (профлиста) — вертикальные и горизонтальные",
  "Металлические сварные заборы — секционные и с кирпичными столбами",
  "Заборы из сетки рабица — натяжные и секционные",
  "Заборы из металлического штакетника — одностороннего и двустороннего",
  "Заборы из сетки Fensys (3D-сетка)",
  "Ворота распашные из профнастила и металла",
  "Калитки из профнастила, металла и сетки",
  "Установка откатных ворот",
  "Автонавесы и теплицы",
  "Рекламные щиты 6×3 м",
  "Кирпичные столбы на ленточном фундаменте",
  "Установка ограждений из материала заказчика",
];

export default function About() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">О компании</h1>
          <p className="text-gray-400 text-lg">ООО «Заборы Рязани» — профессиональная установка ограждений с 2010 года</p>
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Link to="/" className="hover:text-orange-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-gray-300">О компании</span>
          </div>
        </div>
      </section>

      {/* About text */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Установка заборов и ограждений в Рязани и Рязанской области
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Наша компания <strong>ООО «Заборы Рязани»</strong> предлагает полный комплекс услуг
                  по ограждению территорий — от доставки материалов до монтажа забора в Рязани и
                  Рязанской области.
                </p>
                <p>
                  Мы специализируемся на изготовлении и установке сварных металлических ограждений,
                  заборов из профнастила, профлиста, сетки рабица и металлического штакетника.
                  Также изготавливаем и устанавливаем навесы, теплицы, рекламные щиты (6м×3м),
                  откатные ворота.
                </p>
                <p>
                  Если вы хотите построить забор самостоятельно, мы можем помочь с приобретением
                  всех комплектующих: профлист, сетка рабица, металлические столбы. Возможна
                  установка ограждений из материала заказчика.
                </p>
                <p>
                  На все виды работ даётся <strong>письменная гарантия</strong>. Также возможна
                  разработка и реализация индивидуального проекта с учётом пожеланий заказчика.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  ["15+", "лет на рынке"],
                  ["500+", "объектов"],
                  ["3", "региона"],
                ].map(([num, label]) => (
                  <div key={label} className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-3xl font-bold text-orange-500">{num}</div>
                    <div className="text-sm text-gray-500 mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://picsum.photos/seed/about-company/700/500"
                alt="Компания Заборы Рязани"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Наши преимущества</h2>
            <p className="text-gray-500">Почему тысячи клиентов выбирают «Заборы Рязани»</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv) => (
              <Card key={adv.title} className="border border-gray-100 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-orange-50 rounded-lg w-fit">{adv.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{adv.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{adv.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Что мы устанавливаем
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((service) => (
                <div key={service} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Geography */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-2xl font-bold mb-4">География работ</h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Работаем в Рязани, Рязанской области, Тульской области и Московской области
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["г. Рязань", "Рязанская область", "Тульская область", "Московская область"].map((region) => (
              <span key={region} className="px-4 py-2 bg-white/10 rounded-full text-sm">
                {region}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-orange-500">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Готовы к сотрудничеству?</h2>
              <p className="text-orange-100">Свяжитесь с нами для получения консультации и расчёта</p>
            </div>
            <Link
              to="/contacts"
              className="shrink-0 bg-white text-orange-500 hover:bg-orange-50 px-8 py-3 rounded-lg font-bold transition-colors flex items-center gap-2"
            >
              Написать нам <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
