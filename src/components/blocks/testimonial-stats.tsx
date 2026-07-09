import { Star } from 'lucide-react';

interface StatQuote {
  quote?: string;
  authorName?: string;
  authorRole?: string;
}

interface TestimonialStatsProps {
  heading?: string;
  ratingValue?: string;
  ratingNote?: string;
  items?: StatQuote[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Social-proof header + quotes: an aggregate rating banner (stars + "4.9/5 from 2,000+ reviews")
// above a three-quote row. Tokens + plan-113 foundation classes only.
export function TestimonialStats({ heading, ratingValue, ratingNote, items = [], _editable }: TestimonialStatsProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal-stagger text-center">
          {heading && (
            <h2 className="text-h2 text-balance">
              <span className="text-gradient" {...editable('props.heading')}>{heading}</span>
            </h2>
          )}
          {(ratingValue || ratingNote) && (
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-border bg-muted px-5 py-2.5">
              <span className="flex items-center gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star aria-hidden="true" key={i} className="size-4 fill-primary text-primary" />
                ))}
              </span>
              {ratingValue && <span className="text-sm font-bold text-foreground" {...editable('props.ratingValue')}>{ratingValue}</span>}
              {ratingNote && <span className="text-sm text-foreground/60" {...editable('props.ratingNote')}>{ratingNote}</span>}
            </div>
          )}
        </div>
        <div
          className="reveal-stagger mt-12 grid gap-6 md:grid-cols-3"
          {...(_editable ? { 'data-edit-list': 'props.items' } : {})}
        >
          {items.map((item, i) => (
            <figure
              key={i}
              {...(_editable ? { 'data-edit-item': '' } : {})}
              className="hover-lift flex flex-col rounded-2xl border border-border bg-background p-7 shadow-soft"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground/80">
                <span {...editable(`props.items.${i}.quote`)}>“{item.quote}”</span>
              </blockquote>
              <figcaption className="mt-5 text-xs">
                {item.authorName && (
                  <span className="font-semibold text-foreground" {...editable(`props.items.${i}.authorName`)}>{item.authorName}</span>
                )}
                {item.authorRole && (
                  <span className="text-foreground/50" {...editable(`props.items.${i}.authorRole`)}> · {item.authorRole}</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
