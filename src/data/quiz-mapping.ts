import { products, bundles, type Product, type Bundle } from "./products";

export interface QuizAnswers {
  style: string;
  brightness: string;
  placement: string;
  budget: string;
  usbc: string;
}

export interface QuizResult {
  product: Product;
  bundle: Bundle | null;
  reason: string;
}

const styleMap: Record<string, string[]> = {
  retro: ["ретро", "70-е"],
  industrial: ["индустриальный", "гибкая ножка"],
  artdeco: ["арт-деко", "тиффани", "витраж"],
  steampunk: ["стимпанк", "медь"],
};

const budgetMap: Record<string, [number, number]> = {
  budget: [0, 4500],
  mid: [4000, 6500],
  premium: [6000, 99999],
};

export function getQuizRecommendation(answers: QuizAnswers): QuizResult {
  let scored = products.map((p) => {
    let score = 0;

    const styleTags = styleMap[answers.style] || [];
    styleTags.forEach((tag) => {
      if (p.tags.some((t) => t.includes(tag))) score += 3;
    });

    if (answers.brightness === "adjustable" && p.tags.includes("диммер")) score += 2;
    if (answers.brightness === "reading" && p.features.some((f) => f.includes("Гибкая")))
      score += 2;
    if (answers.brightness === "ambient") score += 1;

    if (answers.placement === "desk" && p.features.some((f) => f.includes("Высота"))) score += 1;
    if (answers.placement === "nightstand" && p.name.includes("Edison")) score += 1;
    if (answers.placement === "kids" && p.name.includes("Mushroom")) score += 2;

    const [minB, maxB] = budgetMap[answers.budget] || [0, 99999];
    if (p.price >= minB && p.price <= maxB) score += 2;

    if ((answers.usbc === "yes" || answers.usbc === "nice") && p.tags.includes("USB-C"))
      score += answers.usbc === "yes" ? 3 : 1;

    return { product: p, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const recommended = scored[0].product;

  let bundle: Bundle | null = null;
  if (recommended.id === "lamp-edison-classic") bundle = bundles[0];
  else if (recommended.id === "lamp-banker-green" || recommended.id === "lamp-industrial-arm")
    bundle = bundles[2];
  else bundle = bundles[1];

  const reasons: string[] = [];
  if (answers.style) reasons.push(`подходит под стиль "${answers.style}"`);
  if (answers.usbc === "yes" && recommended.tags.includes("USB-C"))
    reasons.push("есть USB-C зарядка");
  if (recommended.tags.includes("диммер") && answers.brightness === "adjustable")
    reasons.push("встроенный диммер");

  return {
    product: recommended,
    bundle,
    reason:
      reasons.length > 0
        ? `Рекомендуем ${recommended.name}: ${reasons.join(", ")}.`
        : `Рекомендуем ${recommended.name} — отличный выбор для вашего интерьера.`,
  };
}
