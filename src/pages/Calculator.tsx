import { useState } from "react";
import { Calculator, CheckCircle, Phone, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const fenceTypes = [
  { id: "profnastil", label: "Профнастил", prices: { "1.5": 2500, "1.8": 2600, "2.0": 2700 } },
  { id: "shtaketnik", label: "Штакетник металлический", prices: { "1.5": 2600, "1.8": 2700, "2.0": 2800 } },
  { id: "rabica", label: "Сетка рабица", prices: { "1.5": 1000, "1.8": 1100, "2.0": 1300 } },
  { id: "svarnoy", label: "Сварной секционный", prices: { "1.5": 3000, "1.8": 3200, "2.0": 3300 } },
  { id: "fensys", label: "Сетка Fensys", prices: { "1.5": 2700, "1.8": 2800, "2.0": 3000 } },
];

const heights = ["1.5", "1.8", "2.0"] as const;

type Height = typeof heights[number];

const extras = [
  { id: "vorota", label: "Ворота распашные (3 м.)", price: 22000 },
  { id: "kalitka", label: "Калитка стандартная (1 м.)", price: 15000 },
];

export default function CalculatorPage() {
  const [fenceType, setFenceType] = useState("profnastil");
  const [height, setHeight] = useState<Height>("1.8");
  const [length, setLength] = useState<number | "">("");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [poles, setPoles] = useState<number | "">("");
  const [calculated, setCalculated] = useState(false);
  const [result, setResult] = useState({ fence: 0, extras: 0, poles: 0, total: 0 });
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const calculate = () => {
    const fence = fenceTypes.find((f) => f.id === fenceType)!;
    const pricePerM = fence.prices[height];
    const fenceCost = (Number(length) || 0) * pricePerM;
    const extrasCost = extras
      .filter((e) => selectedExtras.includes(e.id))
      .reduce((sum, e) => sum + e.price, 0);
    const polesCost = (Number(poles) || 0) * 500;
    const total = fenceCost + extrasCost + polesCost;

    setResult({ fence: fenceCost, extras: extrasCost, poles: polesCost, total });
    setCalculated(true);
    // Scroll to result
    setTimeout(() => {
      document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const formatPrice = (n: number) =>
    n.toLocaleString("ru-RU") + " руб.";

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-900 py-12 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center gap-3 mb-3">
            <Calculator className="w-8 h-8 text-orange-400" />
            <h1 className="text-3xl font-bold">Калькулятор забора</h1>
          </div>
          <p className="text-gray-400 max-w-xl">
            Рассчитайте примерную стоимость забора онлайн. Точная цена — после выезда специалиста и замеров.
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Calculator form */}
            <Card className="shadow-md">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Параметры забора</h2>

                {/* Fence type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Тип забора
                  </label>
                  <select
                    value={fenceType}
                    onChange={(e) => setFenceType(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white"
                  >
                    {fenceTypes.map((ft) => (
                      <option key={ft.id} value={ft.id}>
                        {ft.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Height */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Высота забора
                  </label>
                  <div className="flex gap-3">
                    {heights.map((h) => (
                      <label
                        key={h}
                        className={`flex-1 flex items-center justify-center py-2.5 border-2 rounded-lg cursor-pointer text-sm font-medium transition-colors ${
                          height === h
                            ? "border-orange-500 bg-orange-50 text-orange-600"
                            : "border-gray-200 text-gray-600 hover:border-orange-300"
                        }`}
                      >
                        <input
                          type="radio"
                          value={h}
                          checked={height === h}
                          onChange={() => setHeight(h)}
                          className="sr-only"
                        />
                        {h} м
                      </label>
                    ))}
                  </div>
                </div>

                {/* Length */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Длина забора (в погонных метрах)
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Например: 50"
                    value={length}
                    onChange={(e) => setLength(e.target.value ? Number(e.target.value) : "")}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                {/* Extras */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Дополнительно
                  </label>
                  <div className="space-y-2">
                    {extras.map((extra) => (
                      <label key={extra.id} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedExtras.includes(extra.id)}
                          onChange={() => toggleExtra(extra.id)}
                          className="w-4 h-4 accent-orange-500"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-orange-500 transition-colors">
                          {extra.label}{" "}
                          <span className="text-gray-400">(+{formatPrice(extra.price)})</span>
                        </span>
                      </label>
                    ))}
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={poles !== ""}
                        onChange={(e) => setPoles(e.target.checked ? 10 : "")}
                        className="w-4 h-4 accent-orange-500"
                      />
                      <span className="text-sm text-gray-700 group-hover:text-orange-500 transition-colors">
                        Бетонирование столбов{" "}
                        <span className="text-gray-400">(+500 руб./шт.)</span>
                      </span>
                    </label>
                    {poles !== "" && (
                      <div className="pl-7">
                        <input
                          type="number"
                          min="1"
                          placeholder="Количество столбов"
                          value={poles}
                          onChange={(e) => setPoles(e.target.value ? Number(e.target.value) : "")}
                          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 w-48"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={calculate}
                  disabled={!length}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Calculator className="w-5 h-5" />
                  Рассчитать стоимость
                </button>
              </CardContent>
            </Card>

            {/* Result */}
            <div id="result" className="space-y-4">
              {!calculated ? (
                <Card className="shadow-md border-dashed border-gray-200">
                  <CardContent className="p-8 text-center text-gray-400">
                    <Calculator className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p className="text-sm">Заполните параметры слева и нажмите «Рассчитать»</p>
                  </CardContent>
                </Card>
              ) : (
                <>
                  <Card className="shadow-md border-orange-200">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-orange-500" />
                        Расчёт стоимости
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Стоимость забора ({length} м.п.)</span>
                          <span className="font-semibold text-gray-900">{formatPrice(result.fence)}</span>
                        </div>
                        {result.extras > 0 && (
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Ворота / калитки</span>
                            <span className="font-semibold text-gray-900">{formatPrice(result.extras)}</span>
                          </div>
                        )}
                        {result.poles > 0 && (
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Бетонирование столбов</span>
                            <span className="font-semibold text-gray-900">{formatPrice(result.poles)}</span>
                          </div>
                        )}
                        <div className="border-t border-gray-200 pt-3 flex justify-between">
                          <span className="font-bold text-gray-900">Итого (примерно)</span>
                          <span className="font-bold text-2xl text-orange-500">{formatPrice(result.total)}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-4">
                        * Цены ориентировочные. Точная стоимость рассчитывается после выезда специалиста и замеров на объекте.
                      </p>
                      {Number(length) < 25 && (
                        <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                          <p className="text-xs text-yellow-700">⚠️ При заказе менее 25 м.п. действует наценка 30%</p>
                        </div>
                      )}
                      {Number(length) >= 500 && (
                        <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-xs text-green-700">✅ При заказе от 500 м.п. действует скидка 5%</p>
                        </div>
                      )}
                      {Number(length) >= 50 && Number(length) < 500 && (
                        <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-xs text-green-700">✅ При заказе от 50 м.п. действует скидка 3%</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Contact form */}
                  <Card className="shadow-md">
                    <CardContent className="p-6">
                      <h3 className="text-base font-bold text-gray-900 mb-4">Получить точный расчёт</h3>
                      {submitted ? (
                        <div className="text-center py-4">
                          <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2" />
                          <p className="text-green-700 font-semibold">Заявка отправлена!</p>
                          <p className="text-sm text-gray-500">Мы перезвоним в течение 15 минут</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <input
                            type="text"
                            placeholder="Ваше имя *"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                          />
                          <input
                            type="tel"
                            placeholder="Ваш телефон *"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                          />
                          <button
                            onClick={() => { if (formData.name && formData.phone) setSubmitted(true); }}
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg transition-colors text-sm"
                          >
                            Отправить заявку
                          </button>
                          <p className="text-xs text-gray-400 text-center">Или позвоните сами: <a href="tel:+74912995331" className="text-orange-500 font-semibold">+7(4912)99-53-31</a></p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </>
              )}

              {/* Quick contact */}
              <Card className="shadow-sm bg-gray-900 text-white">
                <CardContent className="p-5">
                  <p className="font-semibold mb-3">Нужна помощь с расчётом?</p>
                  <a
                    href="tel:+74912995331"
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg font-bold text-sm transition-colors w-full justify-center"
                  >
                    <Phone className="w-4 h-4" />
                    +7(4912)99-53-31
                  </a>
                  <p className="text-xs text-gray-400 mt-2 text-center">Работаем с 8:00 до 22:00</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Why calculate */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">После расчёта наш специалист:</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: "📐", title: "Выедет на замер", desc: "Бесплатный выезд специалиста для точных замеров" },
                { icon: "📋", title: "Составит смету", desc: "Точная смета с учётом всех материалов и работ" },
                { icon: "🚧", title: "Установит в срок", desc: "Монтаж в оговорённые сроки с гарантией" },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/contacts"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Заказать бесплатный замер <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
