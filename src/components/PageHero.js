import React from 'react';

/**
 * The lid band of an inner page: green shell continuing from the breadcrumb,
 * a curved lower lip with its seam, and the page title stamped in foil.
 */
const PageHero = ({ title, subtitle, children }) => (
  <section className="relative text-foil bg-gradient-to-b from-[#144734] via-shell to-shell-deep rounded-b-[2rem] sm:rounded-b-[2.75rem] stitch-lip shadow-[0_14px_30px_-18px_rgba(5,22,16,0.8)]">
    <div className="relative z-10 max-w-case mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:flex lg:items-end lg:justify-between lg:gap-12">
      <div className="max-w-4xl">
        <h1 className="stamp display text-foil">{title}</h1>
        {subtitle && <p className="mt-5 text-lg sm:text-xl text-foil/85 max-w-[54ch]">{subtitle}</p>}
      </div>
      {children && <div className="mt-8 lg:mt-0 shrink-0">{children}</div>}
    </div>
  </section>
);

export default PageHero;
