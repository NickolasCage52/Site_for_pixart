import Link from "next/link";
import { legal } from "@/data/legal";

export const metadata = {
  title: "Политика конфиденциальности",
  description: "Политика обработки персональных данных PixArt Lamps. Сбор, использование и защита данных.",
};

const lastUpdated = "2026-02-20";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <p className="mb-6 text-sm">
          <Link href="/" className="underline" style={{ color: "var(--text-secondary)" }}>← Вернуться на главную</Link>
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          Политика конфиденциальности
        </h1>
        <p className="text-sm mb-10" style={{ color: "var(--text-secondary)" }}>
          Последнее обновление: {lastUpdated}
        </p>

        <div className="prose prose-sm max-w-none space-y-6" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              1. Оператор данных
            </h2>
            <p>
              Оператором персональных данных является {legal.operatorName} (далее — «мы», «компания»).
              Контакты: {legal.email}, {legal.phone}, {legal.address}. ИНН {legal.inn}, ОГРНИП {legal.ogrn}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              2. Какие данные мы собираем
            </h2>
            <p>Мы можем обрабатывать следующие персональные данные:</p>
            <ul className="list-disc list-inside ml-2 space-y-1">
              <li>имя, телефон, адрес электронной почты — при заполнении заявки или формы подбора;</li>
              <li>ответы в опросе (квиз) — для подбора товара и улучшения сервиса;</li>
              <li>технические данные (IP, тип устройства, cookies) — для работы сайта и аналитики при вашем согласии.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              3. Цели обработки
            </h2>
            <p>
              Данные обрабатываются в целях: обработки заявок и связи с вами; исполнения договора купли-продажи;
              улучшения работы сайта; аналитики (при согласии); рассылки акций и новостей (только при вашем согласии).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              4. Правовое основание и согласие
            </h2>
            <p>
              Обработка осуществляется на основании вашего согласия (отметка в форме заявки), исполнения договора
              и законных интересов оператора. Отправляя заявку с отметкой о согласии на обработку персональных данных,
              вы даёте согласие на обработку указанных данных в соответствии с настоящей политикой.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              5. Срок хранения
            </h2>
            <p>
              Данные заявок хранятся в течение срока, необходимого для обработки заказа и решения споров, но не менее
              срока, установленного законодательством РФ. Данные для рассылки — до отзыва согласия.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              6. Передача третьим лицам
            </h2>
            <p>
              Мы можем передавать данные службам доставки (СДЭК, Почта России и др.) для выполнения заказа,
              хостингу и аналитическим сервисам (при вашем согласии на cookies). Передача осуществляется
              в объёме, необходимом для указанных целей.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              7. Ваши права
            </h2>
            <p>
              Вы имеете право запросить доступ к своим данным, их исправление, удаление или ограничение обработки.
              Обращайтесь по адресу {legal.email}. Вы также можете отозвать согласие на рассылку в любой момент.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              8. Безопасность
            </h2>
            <p>
              Мы применяем организационные и технические меры для защиты персональных данных от неправомерного доступа,
              изменения или уничтожения (ограничение доступа, надёжный хостинг, шифрование при передаче).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              9. Cookies
            </h2>
            <p>
              Подробная информация об использовании cookies приведена в отдельном документе —{" "}
              <Link href="/cookies" className="underline">Политика cookies</Link>.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm" style={{ color: "var(--text-secondary)" }}>
          <Link href="/" className="underline">Вернуться на главную</Link> ·{" "}
          <Link href="/offer" className="underline">Публичная оферта</Link> ·{" "}
          <Link href="/delivery-return" className="underline">Доставка и возврат</Link>
        </p>
      </div>
    </div>
  );
}
