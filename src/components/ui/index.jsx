// Small building blocks shared by every section and tool.

export const Panel = ({ as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag className={`panel ${className}`} {...rest}>{children}</Tag>
);

export const Label = ({ className = '', children, ...rest }) => (
  <div className={`label ${className}`} {...rest}>{children}</div>
);

const btnBase = 'inline-flex min-h-btn items-center gap-2.5 border px-5 font-mono text-xs font-semibold uppercase tracking-[.1em] no-underline transition-colors';
const btnKinds = {
  primary: 'border-accent bg-accent text-accent-ink hover:brightness-110 hover:text-accent-ink',
  ghost: 'border-line-strong bg-transparent text-fg hover:border-accent hover:text-fg',
};
export const buttonClass = (kind = 'ghost', extra = '') => `${btnBase} ${btnKinds[kind]} ${extra}`;

export const Button = ({ kind = 'ghost', className = '', children, ...rest }) => (
  <button type="button" className={buttonClass(kind, className)} {...rest}>{children}</button>
);

export const Tag = ({ accent, className = '', children }) => (
  <span className={`inline-block border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[.08em] ${accent ? 'border-accent/55 text-accent' : 'border-line-strong text-muted'} ${className}`}>
    {children}
  </span>
);

// A real range input with its label and current value next to it.
export const Slider = ({ id, label, value, display, min, max, step, onChange }) => (
  <div>
    <div className="flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="text-sm text-lead">{label}</label>
      <output htmlFor={id} className="border border-line px-2 py-0.5 font-mono text-[13px] font-semibold tabular-nums text-fg">{display ?? value}</output>
    </div>
    <input id={id} type="range" className="range mt-1" min={min} max={max} step={step} value={value}
      style={{ '--p': `${((value - min) / (max - min)) * 100}%` }} onChange={(e) => onChange(parseFloat(e.target.value))} />
  </div>
);

// Two-column tool layout: inputs on the left, results on the right. Stacks on narrow screens.
export const ToolGrid = ({ className = '', children }) => (
  <div className={`grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10 ${className}`}>{children}</div>
);

// Inputs column with a small heading.
export const Inputs = ({ title = 'Inputs', className = '', children }) => (
  <div className={`flex flex-col gap-5 ${className}`}>
    <Label className="border-b border-line pb-2.5">{title}</Label>
    {children}
  </div>
);

// The results box: a faint inset panel so outputs read as one block.
export const Readout = ({ className = '', children, ...rest }) => (
  <div className={`border border-line bg-[rgba(150,172,214,.04)] p-7 max-[820px]:p-5 ${className}`} {...rest}>{children}</div>
);

// Horizontal bar with a label and value. pct is 0–100.
export const Meter = ({ label, value, pct, tone = 'note' }) => (
  <div>
    <div className="flex justify-between text-sm text-lead">
      <span>{label}</span><span className="font-mono text-sm font-semibold tabular-nums text-fg">{value}</span>
    </div>
    <div className="relative mt-2 h-2.5 overflow-hidden bg-[rgba(150,172,214,.12)]">
      <div className={`h-full transition-[width] duration-300 motion-reduce:transition-none ${tone === 'accent' ? 'bg-accent' : 'bg-note/80'}`} style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </div>
  </div>
);

export const BigNumber = ({ className = '', children }) => (
  <div className={`font-display text-[64px] font-semibold leading-none tracking-[-.02em] tabular-nums max-[820px]:text-[46px] ${className}`}>{children}</div>
);

// Segmented choice button (part-development steps, Attrack students).
export const Segment = ({ on, onClick, kicker, children }) => (
  <button type="button" aria-pressed={on} onClick={onClick}
    className={`min-h-[48px] flex-[1_1_140px] border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors ${on ? 'border-accent bg-accent/[.08] text-fg' : 'border-line bg-transparent text-muted hover:border-line-strong hover:text-fg'}`}>
    <span className="block font-mono text-[11px] text-dim">{kicker}</span>
    <span className="mt-1 block font-semibold">{children}</span>
  </button>
);
