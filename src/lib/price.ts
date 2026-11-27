/**
 * Price text shown on cards and detail pages, driven by the data files.
 * "₹24,999" -> "From ₹24,999"; anything without a number (e.g. "Quote on Request") is shown as-is.
 * Fill in startingPrice / offerPrice in src/data to show real prices everywhere (and in schema).
 */
export const priceLabel = (price?: string, suffix = ''): string => {
  if (!price || !/\d/.test(price)) return price || 'Quote on Request';
  return `From ${price}${suffix}`;
};
