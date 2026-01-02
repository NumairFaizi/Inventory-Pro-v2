import { API } from '../../../core/api';
import { formatCurrency, formatDate } from '../../../common/utils/formatters';

/**
 * Handles the generation and saving of CSV/Excel backups
 * @param {Array} data - The ledger data to export
 */
export const exportToCSV = async (data) => {
  if (!data || data.length === 0) return;

  // 1. Prepare Headers and Rows
  const headers = "Date,Bill ID,Customer,Subtotal,Tax,Discount,Total,Method\n";
  const rows = data.map(bill => (
    `${formatDate(bill.timestamp)},` +
    `${bill.id},` +
    `"${bill.customerName}",` +
    `${bill.subtotal},` +
    `${bill.taxAmount},` +
    `${bill.discount},` +
    `${bill.finalTotal},` +
    `${bill.paymentMethod}`
  )).join("\n");

  const csvContent = headers + rows;

  // 2. Send to Electron Main Process to show "Save File" dialog
  try {
    const success = await window.api.invoke('save-file-dialog', {
      content: csvContent,
      defaultName: `Ledger_Backup_${new Date().toISOString().split('T')[0]}.csv`
    });
    return success;
  } catch (err) {
    console.error("Export failed", err);
    return false;
  }
};