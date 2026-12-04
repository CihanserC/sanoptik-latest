import React from 'react';

/**
 * A set of choice cards built on native radio buttons, so arrow keys, focus and
 * screen readers behave as a form would.
 */
const OptionCards = ({ name, legend, options, value, onChange, columns = 'sm:grid-cols-2', hint }) => (
  <fieldset>
    <legend className="stamp text-[1.375rem] sm:text-[1.625rem] text-shell">{legend}</legend>
    {hint && <p className="mt-2 text-ink-soft max-w-[56ch]">{hint}</p>}
    <div className={`mt-6 grid grid-cols-1 gap-3 ${columns}`}>
      {options.map((opt) => {
        const checked = value === opt.value;
        return (
          <label
            key={opt.value}
            className={`group relative flex items-center gap-4 min-h-[3.5rem] px-4 py-3 rounded-[14px] border-[1.5px] cursor-pointer transition-colors
              has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-brass/45
              ${checked ? 'bg-shell border-brass text-foil shadow-[inset_0_0_0_1px_#B88A3E]' : 'bg-[#fbfcf9] border-[#b8c7bc] text-ink hover:border-shell'}`}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={checked}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            {opt.icon && <span className={`shrink-0 ${checked ? 'text-foil' : 'text-shell'}`}>{opt.icon}</span>}
            <span className="flex flex-col">
              <span className="font-bold text-[1.0625rem] leading-snug">{opt.label}</span>
              {opt.desc && <span className={`mt-0.5 text-[0.9375rem] ${checked ? 'text-foil/80' : 'text-ink-soft'}`}>{opt.desc}</span>}
            </span>
            {opt.badge && (
              <span className="ml-auto self-start stamp-sm text-[0.6875rem] px-2 py-1 rounded-md bg-brass-light text-shell-deep">{opt.badge}</span>
            )}
          </label>
        );
      })}
    </div>
  </fieldset>
);

export default OptionCards;
