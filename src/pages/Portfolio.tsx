import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ZoomIn } from "lucide-react";

type Photo = {
  id: number;
  src: string;
  thumb: string;
  title: string;
  category: string;
};

const categories = ["Все", "Профнастил", "Сварные заборы", "Сетка рабица", "Штакетник", "Ворота", "Навесы"];

const photos: Photo[] = [
  { id: 1, src: "https://picsum.photos/seed/p1/900/600", thumb: "https://picsum.photos/seed/p1/400/300", title: "Забор из профнастила", category: "Профнастил" },
  { id: 2, src: "https://picsum.photos/seed/p2/900/600", thumb: "https://picsum.photos/seed/p2/400/300", title: "Вертикальный профлист", category: "Профнастил" },
  { id: 3, src: "https://picsum.photos/seed/p3/900/600", thumb: "https://picsum.photos/seed/p3/400/300", title: "Горизонтальный профлист", category: "Профнастил" },
  { id: 4, src: "https://picsum.photos/seed/p4/900/600", thumb: "https://picsum.photos/seed/p4/400/300", title: "Сварной металлический забор", category: "Сварные заборы" },
  { id: 5, src: "https://picsum.photos/seed/p5/900/600", thumb: "https://picsum.photos/seed/p5/400/300", title: "Секционный сварной забор", category: "Сварные заборы" },
  { id: 6, src: "https://picsum.photos/seed/p6/900/600", thumb: "https://picsum.photos/seed/p6/400/300", title: "Забор сварной с кирп. столбами", category: "Сварные заборы" },
  { id: 7, src: "https://picsum.photos/seed/p7/900/600", thumb: "https://picsum.photos/seed/p7/400/300", title: "Забор из сетки рабица", category: "Сетка рабица" },
  { id: 8, src: "https://picsum.photos/seed/p8/900/600", thumb: "https://picsum.photos/seed/p8/400/300", title: "Секционный забор рабица", category: "Сетка рабица" },
  { id: 9, src: "https://picsum.photos/seed/p9/900/600", thumb: "https://picsum.photos/seed/p9/400/300", title: "Натяжной забор рабица", category: "Сетка рабица" },
  { id: 10, src: "https://picsum.photos/seed/p10/900/600", thumb: "https://picsum.photos/seed/p10/400/300", title: "Металлический штакетник", category: "Штакетник" },
  { id: 11, src: "https://picsum.photos/seed/p11/900/600", thumb: "https://picsum.photos/seed/p11/400/300", title: "Штакетник двусторонний", category: "Штакетник" },
  { id: 12, src: "https://picsum.photos/seed/p12/900/600", thumb: "https://picsum.photos/seed/p12/400/300", title: "Штакетник в шахматном порядке", category: "Штакетник" },
  { id: 13, src: "https://picsum.photos/seed/p13/900/600", thumb: "https://picsum.photos/seed/p13/400/300", title: "Ворота распашные из профлиста", category: "Ворота" },
  { id: 14, src: "https://picsum.photos/seed/p14/900/600", thumb: "https://picsum.photos/seed/p14/400/300", title: "Ворота сварные металлические", category: "Ворота" },
  { id: 15, src: "https://picsum.photos/seed/p15/900/600", thumb: "https://picsum.photos/seed/p15/400/300", title: "Калитка из металла", category: "Ворота" },
  { id: 16, src: "https://picsum.photos/seed/p16/900/600", thumb: "https://picsum.photos/seed/p16/400/300", title: "Автонавес металлический", category: "Навесы" },
  { id: 17, src: "https://picsum.photos/seed/p17/900/600", thumb: "https://picsum.photos/seed/p17/400/300", title: "Навес двойной для машины", category: "Навесы" },
  { id: 18, src: "https://picsum.photos/seed/p18/900/600", thumb: "https://picsum.photos/seed/p18/400/300", title: "Профнастил с кирпичными столбами", category: "Профнастил" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);

  const filtered =
    activeCategory === "Все" ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Page header */}
      <section className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">Портфолио</h1>
          <p className="text-gray-400 text-lg">Примеры наших работ — установленные заборы в Рязани и области</p>
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Link to="/" className="hover:text-orange-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-gray-300">Портфолио</span>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-16 lg:top-20 z-30">
        <div className="container mx-auto px-4 max-w-7xl py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((photo) => (
              <div
                key={photo.id}
                className="relative group cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                onClick={() => setLightboxPhoto(photo)}
              >
                <div className="aspect-video">
                  <img
                    src={photo.thumb}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="text-white text-sm font-medium">{photo.title}</p>
                  <p className="text-gray-300 text-xs">{photo.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setLightboxPhoto(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full">
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="w-full rounded-lg"
            />
            <p className="text-white text-center mt-4 font-medium">{lightboxPhoto.title}</p>
            <p className="text-gray-400 text-center text-sm">{lightboxPhoto.category}</p>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Хотите такой же результат?</h2>
          <p className="text-gray-500 mb-6">Свяжитесь с нами — бесплатно выедем и рассчитаем стоимость</p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Обсудить проект
          </Link>
        </div>
      </section>
    </div>
  );
}
