import React from 'react';

const Input = ({
  label,
  error,
  icon,
  helperText,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  // Determine the glow color based on the state (Error vs. Normal)
  const glowColor = error 
    ? "from-red-500 to-orange-400" 
    : "from-blue-600 to-cyan-500";

  return (
    <div className={`flex flex-col w-full gap-1.5 ${className}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className="text-sm font-semibold text-slate-300 ml-0.5"
        >
          {label}
        </label>
      )}

      <div className="relative group">
        {/* GRADIENT GLOW LAYER - Only visible when input is focused */}
        <div className={`
          absolute -inset-0.5 rounded-lg bg-gradient-to-r ${glowColor} 
          opacity-0 blur transition duration-300 
          group-focus-within:opacity-60
        `} />
        
        {/* ICON LOGIC */}
        {icon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none z-10 text-slate-400 group-focus-within:text-blue-500 transition-colors">
            {icon}
          </div>
        )}
        
        {/* ACTUAL INPUT */}
        <input
          id={inputId}
          className={`
            relative w-full px-4 py-2.5 bg-slate-900 border rounded-lg text-sm text-white transition-all duration-200 outline-none
            ${icon ? 'pl-10' : 'pl-4'}
            ${error 
              ? 'border-red-500/50' 
              : 'border-slate-700 group-focus-within:border-transparent'
            }
            placeholder:text-slate-500 disabled:bg-slate-800 disabled:text-slate-600
          `}
          {...props}
        />
      </div>

      {/* FOOTER TEXT */}
      {error ? (
        <p className="text-xs text-red-400 mt-1 ml-1 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-slate-500 mt-1 ml-1">{helperText}</p>
      ) : null}
    </div>
  );
};

export default Input;