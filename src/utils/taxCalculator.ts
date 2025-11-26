export function calculateTax(price: number, category: string): number {
  const STANDARD_RATE = 0.0475;
  const GROCERIES_RATE = 0.03;
  const rate = category.toLowerCase() === "groceries" ? GROCERIES_RATE : STANDARD_RATE;
  return price * rate;
}
