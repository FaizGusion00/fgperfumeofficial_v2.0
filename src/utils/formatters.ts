/**
 * Format currency and pricing according to Malaysian market standards (MYR)
 */

export function formatPriceMYR(
  price: number | null | undefined,
  placeholder: string = "Price TBA"
): string {
  if (price === null || price === undefined || isNaN(price)) {
    return placeholder;
  }
  return `RM ${price.toFixed(2)}`;
}

export function formatSavingsMYR(originalPrice: number, promoPrice: number): string {
  const savings = originalPrice - promoPrice;
  const percentage = Math.round((savings / originalPrice) * 100);
  return `Save RM ${savings.toFixed(2)} (${percentage}% OFF)`;
}
