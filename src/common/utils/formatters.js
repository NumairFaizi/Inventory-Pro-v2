/**
 * Formats a number into Indian Rupee (INR) currency format
 * @param {number} amount - The numeric value (e.g., 150000)
 * @returns {string} - Formatted string (e.g., ₹1,50,000.00)
 */
export const formatCurrency = (amount) => {
  if (isNaN(amount)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
};

/**
 * Formats dates for Indian standards (DD/MM/YYYY)
 */
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return new Intl.NumberFormat('en-IN').format(d); // Or custom string manipulation
};

/**
 * Formats stock quantities with a suffix
 */
export const formatStock = (qty, unit = 'Units') => {
  return `${qty.toLocaleString('en-IN')} ${unit}`;
};