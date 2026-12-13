// Правила расчёта цены. Все цены в прайсе «от»
const rub = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
const validQty = q => /^\d+$/.test(q) && Number(q) >= 1 && Number(q) <= 10000;

// chosen: Map «id услуги -> количество или площадь (строкой)»
function order(services, chosen) {
  let sum = 0, unknown = 0;
  const rows = services.filter(s => chosen.has(s.id)).map(s => {
    const q = String(chosen.get(s.id)).trim();
    if (!validQty(q) || !s.price) { unknown++; return `• ${s.name}${validQty(q) ? `, ${q} ${s.unit}` : ""}: цену уточним`; }
    sum += s.price * Number(q);
    return `• ${s.name}, ${q} ${s.unit}: от ${rub(s.price * Number(q))}`;
  });
  const total = !sum ? "уточним" : "от " + rub(sum) + (unknown ? " + остальное уточним" : "");
  return {rows, total};
}
