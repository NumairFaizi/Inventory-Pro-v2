import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
          selectedCategory === null 
          ? 'bg-blue-600 text-white' 
          : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
        }`}
      >
        All Products
      </button>
      
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
            selectedCategory === cat 
            ? 'bg-blue-600 text-white' 
            : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;