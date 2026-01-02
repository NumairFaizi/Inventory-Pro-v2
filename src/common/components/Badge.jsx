import React from 'react';

const Badge = ({ 
  label, 
  children,
  variant = 'neutral', 
  dot = false, 
  className = '' 
}) => {
  
  // Dark mode optimized variants with alpha-blending
  const variants = {
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.1)]", 
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_8px_rgba(245,158,11,0.1)]", 
    danger: "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_8px_rgba(244,63,94,0.1)]", 
    info: "bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_8px_rgba(59,130,246,0.1)]", 
    neutral: "bg-slate-500/10 text-slate-400 border-slate-500/20 shadow-[0_0_8px_rgba(148,163,184,0.1)]", 
  };

  const dotColors = {
    success: "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]",
    warning: "bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.6)]",
    danger: "bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.6)]",
    info: "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.6)]",
    neutral: "bg-slate-400 shadow-[0_0_6px_rgba(148,163,184,0.6)]",
  };

  return (
    <span className={`
      inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] tracking-wide font-bold border uppercase
      ${variants[variant]} ${className}
    `}>
      {dot && (
        <span className={`mr-1.5 h-1.5 w-1.5 rounded-full animate-pulse-slow ${dotColors[variant]}`} />
      )}
      {label || children}
    </span>
  );
};

export default Badge;