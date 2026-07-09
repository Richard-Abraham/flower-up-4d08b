interface Logo {
  name?: string;
  imageSrc?: string;
}

interface LogoCardsProps {
  heading?: string;
  logos?: Logo[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Logos as individual elevated cards that lift and glow their border on hover; sized for real logo
// images (grayscale → colour on hover) with a text-name fallback. Plan-113 foundation classes only.
export function LogoCards({ heading, logos = [], _editable }: LogoCardsProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-6">
        {heading && <p className="reveal mb-8 text-center text-sm font-medium uppercase tracking-wider text-foreground/50" {...editable('props.heading')}>{heading}</p>}
        <div className="reveal-stagger grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" {...(_editable ? { 'data-edit-list': 'props.logos' } : {})}>
          {logos.map((logo, i) => (
            <div key={i}
              {...(_editable ? { 'data-edit-item': '' } : {})}
              className="group hover-lift flex h-24 items-center justify-center rounded-2xl border border-border bg-background shadow-soft transition hover:border-primary/30"
            >
              {logo.imageSrc ? (
                <img loading="lazy"
                  src={logo.imageSrc} {...(_editable ? { 'data-edit-img': `props.logos.${i}.imageSrc` } : {})}
                  alt={logo.name ?? ''}
                  className="max-h-10 w-auto opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
                />
              ) : (
                <span className="text-base font-bold text-foreground/60 transition group-hover:text-foreground" {...editable(`props.logos.${i}.name`)}>{logo.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
