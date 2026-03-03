/**
 * Calculate pagination values
 */
export const getPagination = (page: number = 1, limit: number = 20) => {
  const skip = (page - 1) * limit;
  const take = limit;

  return { skip, take };
};

/**
 * Calculate total pages
 */
export const getTotalPages = (total: number, limit: number) => {
  return Math.ceil(total / limit);
};

/**
 * Exclude fields from object
 */
export function exclude<T, Key extends keyof T>(
  obj: T,
  keys: Key[],
): Omit<T, Key> {
  const result = { ...obj };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}

/**
 * Check if date is in the future
 */
export const isFutureDate = (date: Date): boolean => {
  return new Date(date) > new Date();
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};
