import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contacts() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Page header */}
      <section className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">Контакты</h1>
          <p className="text-gray-400 text-lg">Свяжитесь с нами для расчёта или консультации</p>
          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Link to="/" className="hover:text-orange-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-gray-300">Контакты</span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Наши контакты</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <Card className="border-gray-100">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-50 rounded-lg">
                        <Phone className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Телефоны</p>
                        <a href="tel:+74912995331" className="block font-semibold text-gray-900 hover:text-orange-500 transition-colors text-sm">
                          +7(4912)99-53-31
                        </a>
                        <a href="tel:+79156005438" className="block font-semibold text-gray-900 hover:text-orange-500 transition-colors text-sm">
                          +7(915)600-54-38
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email */}
                <Card className="border-gray-100">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-50 rounded-lg">
                        <Mail className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Электронная почта</p>
                        <a href="mailto:info@zabor-62.ru" className="block font-semibold text-gray-900 hover:text-orange-500 transition-colors text-sm">
                          info@zabor-62.ru
                        </a>
                        <a href="mailto:r_zabor@mail.ru" className="block text-gray-600 hover:text-orange-500 transition-colors text-sm">
                          r_zabor@mail.ru
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Address */}
                <Card className="border-gray-100">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-50 rounded-lg">
                        <MapPin className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Адрес офиса</p>
                        <p className="font-semibold text-gray-900 text-sm">г. Рязань</p>
                        <p className="text-gray-600 text-sm">ул. Татарская д.21,</p>
                        <p className="text-gray-600 text-sm">«Флагман», оф. 404</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Hours */}
                <Card className="border-gray-100">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-50 rounded-lg">
                        <Clock className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Режим работы</p>
                        <p className="font-semibold text-gray-900 text-sm">Офис: 09:00–18:00</p>
                        <p className="text-gray-600 text-xs">Сб, Вс — выходной</p>
                        <p className="font-semibold text-gray-900 text-sm mt-1">Мобильный: 08:00–22:00</p>
                        <p className="text-gray-600 text-xs">Без выходных</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Staff */}
              <Card className="border-gray-100">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Наши сотрудники</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Директор:</span>
                      <span className="font-medium text-gray-900">Клюкин Владимир Александрович</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Менеджер:</span>
                      <span className="font-medium text-gray-900">
                        Татьяна&nbsp;
                        <a href="tel:+74912995331" className="text-orange-500 hover:underline">
                          +7(4912)99-53-31
                        </a>
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map placeholder */}
              <div className="rounded-xl overflow-hidden border border-gray-200 h-48 bg-gray-200 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <MapPin className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">г. Рязань, ул. Татарская д.21</p>
                  <p className="text-xs">«Флагман», офис 404</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Оставьте заявку</h2>

              {submitted ? (
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Заявка отправлена!</h3>
                    <p className="text-gray-600 mb-6">
                      Спасибо! Наш менеджер свяжется с вами в ближайшее время.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", message: "" }); }}
                    >
                      Отправить ещё одну
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-gray-100">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-700">
                          Ваше имя <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="name"
                          required
                          placeholder="Иван Иванов"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-700">
                          Телефон <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="phone"
                          required
                          type="tel"
                          placeholder="+7(___) ___-__-__"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-gray-700">
                          Сообщение
                        </Label>
                        <Textarea
                          id="message"
                          rows={4}
                          placeholder="Опишите что вам нужно: тип забора, длину, высоту, адрес..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold h-12"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Отправить заявку
                      </Button>
                      <p className="text-xs text-gray-400 text-center">
                        Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                      </p>
                    </form>
                  </CardContent>
                </Card>
              )}

              {/* Quick call */}
              <Card className="mt-4 border-orange-200 bg-orange-50">
                <CardContent className="p-5">
                  <p className="text-sm text-orange-800 font-medium mb-3">
                    Хотите поговорить прямо сейчас?
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="tel:+74912995331"
                      className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex-1"
                    >
                      <Phone className="w-4 h-4" />
                      +7(4912)99-53-31
                    </a>
                    <a
                      href="tel:+79156005438"
                      className="flex items-center justify-center gap-2 border border-orange-400 text-orange-700 hover:bg-orange-100 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex-1"
                    >
                      <Phone className="w-4 h-4" />
                      +7(915)600-54-38
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
