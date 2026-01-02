import { useMemo } from 'react';

/**
 * useReorderLogic
 * @param {Array} products - Full list of inventory products
 * @param {Array} suppliers - Full list of vendors
 */
export const useReorderLogic = (products, suppliers) => {
  
  const reorderReport = useMemo(() => {
    // 1. Identify products below threshold
    const lowStockItems = products.filter(
      (p) => p.quantity <= p.minThreshold
    );

    // 2. Group items by their assigned Supplier
    const suggestionsBySupplier = lowStockItems.reduce((acc, product) => {
      const supplier = suppliers.find(s => s.id === product.supplierId) || { name: 'Unassigned' };
      
      if (!acc[supplier.id]) {
        acc[supplier.id] = {
          supplierName: supplier.name,
          items: [],
          totalEstimatedCost: 0
        };
      }

      acc[supplier.id].items.push(product);
      // Logic: Recommend reordering enough to reach 2x the threshold
      const recommendedQty = (product.minThreshold * 2) - product.quantity;
      acc[supplier.id].totalEstimatedCost += (recommendedQty * product.costPrice);
      
      return acc;
    }, {});

    return {
      lowStockCount: lowStockItems.length,
      suggestions: Object.values(suggestionsBySupplier)
    };
  }, [products, suppliers]);

  return reorderReport;
};