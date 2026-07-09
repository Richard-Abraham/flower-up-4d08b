interface Logo {
  name?: string;
  imageSrc?: string;
}

interface LogoRowProps {
  heading?: string;
  logos?: Logo[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Logo row as soft rounded tiles — reads well with real logo images (sized, grayscale → colour on
// hover) and with text names. Hover lift + staggered reveal. Plan-113 foundation classes only.
export function LogoRow({ heading, logos = [], _editable }: LogoRowProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14">
      <div className="mx-auto max-w-7xl px-6">
        {heading && <p className="reveal mb-8 text-center text-sm font-medium uppercase tracking-wider text-foreground/50" {...editable('props.heading')}>{heading}</p>}
        <div className="reveal-stagger flex flex-wrap items-center justify-center gap-3" {...(_editable ? { 'data-edit-list': 'props.logos' } : {})}>
          {logos.map((logo, i) => (
            <div key={i}
              {...(_editable ? { 'data-edit-item': '' } : {})}
              className="group hover-lift flex h-16 min-w-[140px] items-center justify-center rounded-2xl border border-border bg-muted/40 px-7 transition hover:border-primary/30"
            >
              {logo.imageSrc ? (
                <img loading="lazy"
                  src={logo.imageSrc} {...(_editable ? { 'data-edit-img': `props.logos.${i}.imageSrc` } : {})}
                  alt={logo.name ?? ''}
                  className="max-h-8 w-auto opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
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
