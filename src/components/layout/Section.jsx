// A numbered sheet section: "§ 02 · Research", big heading, then content.
export const pad = 'mx-auto max-w-page px-10 max-[820px]:px-4';

export default function Section({ id, number, label, title, children, headerGap = 'mb-12' }) {
  return (
    <section id={id} className={`${pad} scroll-mt-20 pb-40 pt-24 max-[820px]:pb-28 max-[820px]:pt-16`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className={`border-b border-line pb-7 ${headerGap}`}>
        <div className="label !text-accent">§ {number} · {label}</div>
        <h2 id={id ? `${id}-title` : undefined} className="mt-4 font-display text-[44px] font-semibold leading-[1.05] tracking-[-.02em] max-[820px]:text-[34px]">{title}</h2>
      </div>
      {children}
    </section>
  );
}
