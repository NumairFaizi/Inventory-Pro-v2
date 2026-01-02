import React from 'react';

const Button = ({ 
  children, 
  type = 'button', 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  icon = null, 
  className = '', 
  disabled = false,
  ...props 
}) => {

  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.95]";

  // 1. Define the Button Face Colors
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-300",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    success: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-200",
  };

  // 2. Define the Shadow/Glow Colors (Respective to variants)
  const glowColors = {
    primary: "from-blue-600 to-indigo-500",
    secondary: "from-slate-400 to-slate-300",
    danger: "from-red-600 to-orange-500",
    success: "from-emerald-600 to-teal-500",
    ghost: "from-slate-300 to-transparent",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantClass = variants[variant] || variants.primary;
  const glowClass = glowColors[variant] || glowColors.primary;
  const sizeClass = sizes[size] || sizes.md;

  return (
    <div className="group relative w-fit">
      {/* THE GRADIENT SHADOW LAYER */}
      {!disabled && (
        <div className={`absolute -inset-0.5 rounded-lg bg-gradient-to-r ${glowClass} opacity-0 blur transition duration-500 group-hover:opacity-75 group-hover:duration-200`} />
      )}

      {/* THE ACTUAL BUTTON */}
      <button
        type={type}
        className={`${baseStyles} ${variantClass} ${sizeClass} ${className}`}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          <>
            {icon && <span className="mr-2">{icon}</span>}
            {children}
          </>
        )}
      </button>
    </div>
  );
};

export default Button;