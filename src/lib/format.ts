export function formatPrice(price: number | null | undefined): string | null {
  if (price === null || price === undefined || Number.isNaN(Number(price))) return null;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(
    Number(price),
  );
}
