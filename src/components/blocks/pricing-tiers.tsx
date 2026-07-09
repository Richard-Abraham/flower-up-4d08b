import { Check } from 'lucide-react';

interface PricingPlan {
  name?: string;
  price?: string;
  period?: string;
  features?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  featured?: boolean;
}

interface PricingTiersProps {
  heading?: string;
  subheading?: string;
  plans?: PricingPlan[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Three pricing tiers. Bold, Lovable-style — gradient heading, the featured plan lifts with a primary
// glow + gradient CTA, staggered reveal. Tokens + plan-113 foundation classes only (emit-safe).
export function PricingTiers({ heading, subheading, plans = [], _editable }: PricingTiersProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {heading && <h2 className="reveal text-h2 text-gradient text-balance text-center" {...editable('props.heading')}>{heading}</h2>}
        {subheading && <p className="reveal text-lead mx-auto mt-4 max-w-2xl text-center text-foreground/60" {...editable('props.subheading')}>{subheading}</p>}
        <div className="reveal-stagger mt-14 grid items-start gap-6 md:grid-cols-3" {...(_editable ? { 'data-edit-list': 'props.plans' } : {})}>
          {plans.map((plan, i) => (
            <div key={i}
              {...(_editable ? { 'data-edit-item': '' } : {})}
              className={`hover-lift flex flex-col rounded-2xl border bg-background p-8 ${
                plan.featured ? 'border-primary shadow-glow lg:-translate-y-2' : 'border-border shadow-soft'
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground" {...editable(`props.plans.${i}.name`)}>{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground" {...editable(`props.plans.${i}.price`)}>{plan.price}</span>
                {plan.period && <span className="text-sm text-foreground/50">/{plan.period}</span>}
              </p>
              <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm text-foreground/70">
                {(plan.features ?? []).map((f, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              {plan.ctaLabel && (
                <a
                  href={plan.ctaUrl ?? '#'}
                  className={`mt-8 rounded-xl px-5 py-3 text-center text-sm font-semibold ${
                    plan.featured
                      ? 'hover-lift bg-gradient-to-r from-primary to-primary-light text-white shadow-glow'
                      : 'border border-border text-foreground hover:bg-muted'
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
