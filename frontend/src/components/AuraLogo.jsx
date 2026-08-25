import React from 'react';

const AuraLogo = ({ size = 'md', showText = true }) => {
  const sizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex items-center gap-3 group select-none">
      {/* Custom Shopping Bag + A Monogram E-Commerce Logo */}
      <div className={`${sizes[size] || sizes.md} rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 p-2 shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round">
          {/* Shopping Bag Handles */}
          <path d="M8 8V6A4 4 0 0 1 16 6V8" />
          {/* Shopping Bag Base */}
          <path d="M4 8H20L19 20A2 2 0 0 1 17 22H7A2 2 0 0 1 5 20L4 8Z" />
          {/* Stylized 'A' Monogram inside Bag */}
          <path d="M12 11L9.5 17H14.5L12 11Z" fill="white" stroke="none" opacity="0.9" />
          <path d="M10.2 15H13.8" stroke="#2563eb" strokeWidth="1.8" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Aura<span className="text-brand-600 dark:text-brand-400">Mart</span>
          </span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-0.5">
            Premium Store
          </span>
        </div>
      )}
    </div>
  );
};

export default AuraLogo;
