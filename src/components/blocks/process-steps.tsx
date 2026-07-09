interface ProcessStep {
  icon?: string;
  title?: string;
  description?: string;
}

interface ProcessStepsProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  steps?: ProcessStep[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Standalone numbered "how it works" grid: 3-5 equal steps, each a large faded numeral + icon +
// title + description. Unlike `content-specs-steps-gauges` (steps fused into a 3-column block
// alongside a spec list and progress gauges) and `content-timeline` (a dated vertical spine of
// milestones), this is a plain even-width grid meant to stand alone as the "how it works" section
// most service-business sites run right after the hero. Tokens + plan-113 foundation classes only.
export function ProcessSteps({ eyebrow, heading, subheading, steps = [], _editable }: ProcessStepsProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal-stagger mb-14 max-w-2xl">
          {eyebrow && <span className="eyebrow" {...editable('props.eyebrow')}>{eyebrow}</span>}
          <h2 className="text-h2 text-balance">
            <span className="text-gradient" {...editable('props.heading')}>{heading ?? 'How it works'}</span>
          </h2>
          {subheading && <p className="text-lead mt-4 text-foreground/70" {...editable('props.subheading')}>{subheading}</p>}
        </div>
        <div
          className="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          {...(_editable ? { 'data-edit-list': 'props.steps' } : {})}
        >
          {steps.map((step, i) => (
            <div key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="relative">
              <span aria-hidden="true" className="text-gradient block text-4xl font-bold opacity-25">
                {String(i + 1).padStart(2, '0')}
              </span>
              {step.icon && <span className="mt-2 block text-2xl" {...editable(`props.steps.${i}.icon`)}>{step.icon}</span>}
              {step.title && <h3 className="mt-3 text-lg font-semibold text-foreground" {...editable(`props.steps.${i}.title`)}>{step.title}</h3>}
              {step.description && (
                <p className="mt-2 text-sm leading-relaxed text-foreground/70" {...editable(`props.steps.${i}.description`)}>{step.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
