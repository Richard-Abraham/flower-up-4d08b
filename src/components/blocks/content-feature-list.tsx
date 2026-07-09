import { Check } from 'lucide-react';

interface ContentFeatureListProps {
  heading?: string;
  body?: string;
  items?: string[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// Prose with a checked highlight list. Bold, Lovable-style — gradient heading, lead body, gradient
// check chips, scroll reveal. Tokens + plan-113 foundation classes only (emit-safe).
export function ContentFeatureList({ heading, body, items = [], _editable }: ContentFeatureListProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="reveal mx-auto max-w-3xl px-6">
        {heading && (
          <h2 className="text-h2 text-balance">
            <span className="text-gradient" {...editable('props.heading')}>{heading}</span>
          </h2>
        )}
        {body && <p className="text-lead mt-5 whitespace-pre-line text-foreground/70" {...editable('props.body')}>{body}</p>}
        {items.length > 0 && (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" {...(_editable ? { 'data-edit-list': 'props.items' } : {})}>
            {items.map((item, i) => (
              <li key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="flex items-center gap-3 text-foreground">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light text-white">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
