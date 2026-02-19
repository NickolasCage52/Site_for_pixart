import Link from "next/link";
import { legal } from "@/data/legal";

export const metadata = {
  title: "Доставка и возврат",
  description: "Условия доставки по России и возврата товара PixArt Lamps. СДЭК, Почта России, гарантия.",
};

const lastUpdated = "2026-02-20";

export default function DeliveryReturnPage() {
  return (
    <div className="min-h-screen relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <p className="mb-6 text-sm">
          <Link href="/" className="underline" style={{ color: "var(--text-secondary)" }}>← Вернуться на главную</Link>
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          Доставка и возврат
        </h1>
        <p className="text-sm mb-10" style={{ color: "var(--text-secondary)" }}>
          Последнее обновление: {lastUpdated}
        </p>

        <div className="prose prose-sm max-w-none space-y-6" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              1. Доставка по России
            </h2>
            <p>Мы доставляем заказы по всей территории Российской Федерации.</p>
            <ul className="list-disc list-inside ml-2 space-y-1">
              <li><strong style={{ color: "var(--text-primary)" }}>СДЭК</strong> — доставка в пункты выдачи и курьером. Сроки: 1–3 рабочих дня в зависимости от региона.</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Почта России</strong> — доставка в любую точку страны. Сроки зависят от региона.</li>
              <li><strong style={{ color: "var(--text-primary)" }}>Курьер по городу</strong> — для Москвы и МО при заказе от 5 000 ₽. Согласование времени доставки.</li>
            </ul>
            <p className="mt-2">
              Бесплатная доставка при заказе от 3 000 ₽. Для заказов на меньшую сумму стоимость доставки уточняется
              при оформлении (ориентировочно от 350 ₽). Точные сроки и стоимость сообщаются после подтверждения заказа.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              2. Упаковка
            </h2>
            <p>
              Светильники отправляются в надёжной фирменной упаковке, обеспечивающей сохранность при перевозке.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              3. Гарантия
            </h2>
            <p>
              На товар распространяется гарантия {legal.warranty}. При производственном браке возможна бесплатная
              замена. Поддержка по телефону {legal.phone} и email {legal.email}. График работы: {legal.workingHours}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              4. Возврат
            </h2>
            <p>
              Возврат товара надлежащего качества возможен в течение {legal.returnDays} дней с момента получения
              (в соответствии с Законом о защите прав потребителей). Условия:
            </p>
            <ul className="list-disc list-inside ml-2 space-y-1">
              <li>товар не был в употреблении, сохранён товарный вид и упаковка;</li>
              <li>заявление на возврат направлено нам в указанный срок;</li>
              <li>возврат средств — в течение 3 рабочих дней после получения товара продавцом (на тот же способ оплаты).</li>
            </ul>
            <p className="mt-2">
              Для возврата свяжитесь с нами по {legal.email} или {legal.phone}. Товар ненадлежащего качества
              принимается на возврат и обмен в соответствии с законодательством РФ.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm" style={{ color: "var(--text-secondary)" }}>
          <Link href="/" className="underline">Вернуться на главную</Link> ·{" "}
          <Link href="/offer" className="underline">Публичная оферта</Link> ·{" "}
          <Link href="/privacy" className="underline">Политика конфиденциальности</Link>
        </p>
      </div>
    </div>
  );
}
