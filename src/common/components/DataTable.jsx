import React, { useState } from 'react';
import Button from './Button'; // Your gradient button
import Input from './Input';   // Your glowing input

const DataTable = ({ columns, data = [], searchPlaceholder = "Search records..." }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Filter Logic
  const filteredData = data.filter((row) =>
    Object.values(row).some(
      (val) => val && val.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="relative group w-full">
      {/* OUTER GRADIENT GLOW (Subtle background glow for the whole table) */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 opacity-50 blur-xl" />

      <div className="relative bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Table Header / Search Area */}
        <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/50">
          <div className="w-full md:w-80">
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="!gap-0" // Tighten spacing for table header
              icon={
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              }
            />
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
              Showing <span className="text-blue-400">{filteredData.length}</span> records
            </span>
            <Button variant="primary" size="sm">Export CSV</Button>
          </div>
        </div>

        {/* Actual Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/30">
                {columns.map((col, idx) => (
                  <th key={idx} className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800">
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredData.length > 0 ? (
                filteredData.map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-slate-800/40 transition-colors group">
                    {columns.map((col, colIdx) => (
                      <td key={colIdx} className="px-6 py-4 text-sm text-slate-300">
                        {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="px-6 py-16 text-center text-slate-500 italic">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-8 h-8 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                      No matching records found.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataTable;