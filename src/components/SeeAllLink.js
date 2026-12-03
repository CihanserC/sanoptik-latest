import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Quiet "see all" link used under homepage previews. Filled buttons are
 * reserved for contact actions, so these stay as underlined text.
 */
const SeeAllLink = ({ to, children, tone = 'light', align = 'center' }) => (
  <div className={`mt-8 flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 min-h-[2.75rem] px-1 font-semibold underline underline-offset-[6px] transition-colors ${
        tone === 'dark'
          ? 'text-white decoration-white/50 hover:decoration-white'
          : 'text-emerald-800 decoration-emerald-800/30 hover:decoration-emerald-800'
      }`}
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  </div>
);

export default SeeAllLink;
