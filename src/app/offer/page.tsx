import Link from "next/link";
import { legal } from "@/data/legal";

export const metadata = {
  title: "Публичная оферта",
  description: "Условия продажи и публичная оферта PixArt Lamps. Цены, оплата, доставка.",
};

const lastUpdated = "2026-02-20";

export default function OfferPage() {
  return (
    <div className="min-h-screen relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <p className="mb-6 text-sm">
          <Link href="/" className="underline" style={{ color: "var(--text-secondary)" }}>← Вернуться на главную</Link>
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          Публичная оферта (условия продажи)
        </h1>
        <p className="text-sm mb-10" style={{ color: "var(--text-secondary)" }}>
          Последнее обновление: {lastUpdated}
        </p>

        <div className="prose prose-sm max-w-none space-y-6" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              1. Общие положения
            </h2>
            <p>
              Настоящий документ является публичной офертой {legal.operatorName} (ИНН {legal.inn}, ОГРНИП {legal.ogrn},
              адрес: {legal.address}) — далее «Продавец». Размещение заказа на сайте или принятие условий при оформлении
              заявки означает принятие покупателем условий настоящей оферты.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              2. Товар и цены
            </h2>
            <p>
              Товар — настольные светильники и аксессуары, представленные в каталоге на сайте. Цены указаны в рублях РФ
              и включают НДС (если применимо). Продавец вправе изменять цены; для уже оформленных заказов действует
              цена на момент подтверждения заказа.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              3. Оформление заказа
            </h2>
            <p>
              Заказ оформляется путём заполнения заявки на сайте (имя, телефон, при необходимости email и адрес).
              Подтверждение заказа и условия доставки согласовываются с покупателем по телефону или электронной почте.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              4. Оплата
            </h2>
            <p>
              Оплата возможна банковской картой (Visa, Mastercard, МИР), через СБП (Систему быстрых платежей) или по
              счёту для юридических лиц (по запросу). Оплата осуществляется через защищённый платёжный шлюз. Момент
              перехода права собственности на товар — полная оплата.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              5. Доставка и возврат
            </h2>
            <p>
              Условия доставки, сроки и стоимость указаны на сайте и в разделе{" "}
              <Link href="/delivery-return" className="underline">Доставка и возврат</Link>. Возврат товара
              надлежащего качества возможен в течение {legal.returnDays} дней с момента получения в соответствии
              с законодательством РФ и правилами, изложенными на сайте.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              6. Гарантия
            </h2>
            <p>
              На товар распространяется гарантия {legal.warranty}. Подробные условия гарантии и возврата — в разделе
              «Доставка и возврат».
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              7. Контакты
            </h2>
            <p>
              По вопросам заказов и оферты: {legal.email}, {legal.phone}, {legal.address}. График работы: {legal.workingHours}.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm" style={{ color: "var(--text-secondary)" }}>
          <Link href="/" className="underline">Вернуться на главную</Link> ·{" "}
          <Link href="/privacy" className="underline">Политика конфиденциальности</Link> ·{" "}
          <Link href="/delivery-return" className="underline">Доставка и возврат</Link>
        </p>
      </div>
    </div>
  );
}
