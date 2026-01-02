export const validateProduct = (product) => {
  const errors = {};

  if (!product.name || product.name.trim().length < 3) {
    errors.name = "Product name must be at least 3 characters.";
  }

  if (product.price <= 0) {
    errors.price = "Price must be a positive number.";
  }

  if (product.sku && !/^[a-zA-Z0-9-]+$/.test(product.sku)) {
    errors.sku = "SKU should only contain alphanumeric characters and hyphens.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validates Indian GST Number
 */
export const validateGST = (gst) => {
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstRegex.test(gst);
};

/**
 * Validates Stock Adjustment (Ensures you don't sell more than you have)
 */
export const validateStockAvailability = (requestedQty, availableQty) => {
  return requestedQty <= availableQty;
};