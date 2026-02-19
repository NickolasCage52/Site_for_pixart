import Link from "next/link";

export const metadata = {
  title: "Политика cookies",
  description: "Использование cookies на сайте PixArt Lamps. Категории, цели и управление настройками.",
};

const lastUpdated = "2026-02-20";

export default function CookiesPage() {
  return (
    <div className="min-h-screen relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <p className="mb-6 text-sm">
          <Link href="/" className="underline" style={{ color: "var(--text-secondary)" }}>← Вернуться на главную</Link>
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          Политика cookies
        </h1>
        <p className="text-sm mb-10" style={{ color: "var(--text-secondary)" }}>
          Последнее обновление: {lastUpdated}
        </p>

        <div className="prose prose-sm max-w-none space-y-6" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              1. Что такое cookies
            </h2>
            <p>
              Cookies — это небольшие текстовые файлы, которые сайт сохраняет на вашем устройстве. Они помогают
              запоминать настройки, обеспечивать работу форм и (при вашем согласии) собирать аналитику.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              2. Категории cookies
            </h2>
            <ul className="list-disc list-inside ml-2 space-y-2">
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Необходимые</strong> — обеспечивают работу сайта
                (сессия, безопасность, сохранение выбора cookies). Не требуют согласия и не отключаются.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Аналитика</strong> — помогают понять, как посетители
                пользуются сайтом (без передачи данных рекламным сетям). Включаются только с вашего согласия.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Маркетинг</strong> — используются для рекламы и
                персонализации при подключении соответствующих сервисов. Включаются только с вашего согласия.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              3. Управление настройками
            </h2>
            <p>
              При первом посещении вы можете принять все cookies, отказаться от необязательных или настроить категории.
              Свой выбор можно изменить в любой момент через ссылку «Настройки cookies» в подвале сайта. Данные о
              согласии хранятся в cookie и localStorage с указанием версии и даты.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              4. Срок действия
            </h2>
            <p>
              Cookie с вашим согласием хранится до 1 года или до изменения настроек. Сессионные cookies удаляются
              после закрытия браузера.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mt-8 mb-2" style={{ color: "var(--text-primary)" }}>
              5. Контакты
            </h2>
            <p>
              По вопросам использования cookies и персональных данных обращайтесь по контактам, указанным в{" "}
              <Link href="/privacy" className="underline">Политике конфиденциальности</Link>.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm" style={{ color: "var(--text-secondary)" }}>
          <Link href="/" className="underline">Вернуться на главную</Link> ·{" "}
          <Link href="/privacy" className="underline">Политика конфиденциальности</Link> ·{" "}
          <Link href="/offer" className="underline">Публичная оферта</Link>
        </p>
      </div>
    </div>
  );
}
