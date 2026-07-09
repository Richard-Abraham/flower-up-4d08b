import { ArrowRight } from 'lucide-react';

interface CtaCenteredProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Centered CTA with up to two buttons. Bold, Lovable-style — surface glow, gradient heading,
// gradient-glow primary CTA, staggered reveal. Tokens + plan-113 foundation classes only (emit-safe).
export function CtaCentered({ heading, description, primaryLabel, primaryHref, secondaryLabel, secondaryHref, _editable }: CtaCenteredProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="surface-glow bg-background py-16 sm:py-24 lg:py-32">
      <div className="reveal-stagger mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-h1 text-balance">
          <span className="text-gradient" {...editable('props.heading')}>{heading ?? 'Ready to begin?'}</span>
        </h2>
        {description && <p className="text-lead mt-5 text-foreground/70" {...editable('props.description')}>{description}</p>}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          {primaryLabel && (
            <a
              href={primaryHref ?? '#'}
              {...(_editable ? { 'data-edit-link': 'props.primaryHref' } : {})}
              className="hover-lift inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-light px-7 py-3.5 text-sm font-semibold text-white shadow-glow"
            >
              <span {...editable('props.primaryLabel')}>{primaryLabel}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          )}
          {secondaryLabel && (
            <a
              href={secondaryHref ?? '#'}
              {...(_editable ? { 'data-edit-link': 'props.secondaryHref' } : {})}
              className="inline-flex items-center justify-center rounded-xl border border-border px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-muted"
             {...editable('props.secondaryLabel')}>
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
