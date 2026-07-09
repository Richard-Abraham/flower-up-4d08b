interface ContentOverlapProps {
  eyebrow?: string;
  heading?: string;
  body?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryLabel?: string;
  primaryHref?: string;
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Brand-history split: a framed photo with a soft offset accent block behind it, and a copy card
// that overlaps the image on desktop for a layered, editorial feel. Adapted from the
// "heritage/woodcare" Stitch mockup's "Forge of Woodcraft" section (stitch-mockup,
// designer-mockup license) — distinct from `content-split` (no overlap) and `content-story`
// (stacked narrative). Tokens + plan-113 foundation classes only (emit-safe).
export function ContentOverlap({ eyebrow, heading, body, imageSrc, imageAlt = '', primaryLabel, primaryHref, _editable }: ContentOverlapProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-0 lg:grid-cols-12">
          <div className="reveal relative lg:col-span-7">
            <div className="absolute -left-4 -top-4 -z-10 h-full w-full rounded-2xl bg-primary/10" />
            {imageSrc ? (
              <img loading="lazy" src={imageSrc} alt={imageAlt} {...(_editable ? { 'data-edit-img': 'props.imageSrc' } : {})} className="shadow-glow aspect-[4/3] w-full rounded-2xl border border-border object-cover" />
            ) : (
              <div {...(_editable ? { 'data-edit-img': 'props.imageSrc' } : {})} className="shadow-glow aspect-[4/3] w-full rounded-2xl border border-border bg-muted" />
            )}
          </div>
          <div className="reveal shadow-soft relative z-10 rounded-2xl border border-border bg-background p-10 lg:col-span-5 lg:-ml-16 lg:p-12">
            {eyebrow && <span className="eyebrow" {...editable('props.eyebrow')}>{eyebrow}</span>}
            {heading && (
              <h2 className="text-h2 text-balance">
                <span className="text-gradient" {...editable('props.heading')}>{heading}</span>
              </h2>
            )}
            {body && <p className="text-lead mt-5 text-foreground/70" {...editable('props.body')}>{body}</p>}
            {primaryLabel && (
              <div className="mt-8">
                <a
                  href={primaryHref ?? '#'}
                  {...(_editable ? { 'data-edit-link': 'props.primaryHref' } : {})}
                  className="hover-lift inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-light px-6 py-3 text-sm font-semibold text-white shadow-glow"
                >
                  <span {...editable('props.primaryLabel')}>{primaryLabel}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
