import React from 'react';
import { formatCurrency } from '../../../common/utils/formatters';

const PriceAgreementList = ({ agreements }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-4 py-3 font-semibold text-slate-600">Product SKU</th>
            <th className="px-4 py-3 font-semibold text-slate-600">Agreed Cost</th>
            <th className="px-4 py-3 font-semibold text-slate-600">Last Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {agreements.map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-800">{item.sku}</td>
              <td className="px-4 py-3 text-emerald-600 font-bold">{formatCurrency(item.cost)}</td>
              <td className="px-4 py-3 text-slate-400 text-xs">{item.updatedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceAgreementList;