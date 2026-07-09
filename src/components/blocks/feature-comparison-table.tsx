import { Check, X } from 'lucide-react';

interface ComparisonColumn {
  name?: string;
  highlighted?: boolean;
}

interface ComparisonRow {
  feature?: string;
  values?: string[];
}

interface FeatureComparisonTableProps {
  heading?: string;
  columns?: ComparisonColumn[];
  rows?: ComparisonRow[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// A cell value of "true"/"yes"/"✓" renders a check, "false"/"no"/"-" renders an x, anything
// else renders as text. Empty/undefined renders an em dash.
function Cell({ value }: { value?: string }) {
  if (value === undefined || value === '') return <span className="text-foreground/30">&mdash;</span>;
  const v = value.trim().toLowerCase();
  if (v === 'true' || v === 'yes' || v === '✓') return <Check aria-hidden="true" className="mx-auto h-5 w-5 text-primary" />;
  if (v === 'false' || v === 'no' || v === '-') return <X aria-hidden="true" className="mx-auto h-5 w-5 text-foreground/30" />;
  return <span className="text-sm text-foreground/70">{value}</span>;
}

// Comparison table. Bold, Lovable-style — gradient heading, the highlighted plan column gets a
// gradient tint, rounded elevated frame, reveal. Emit-safe (imports only lucide-react).
export function FeatureComparisonTable({ heading, columns = [], rows = [], _editable }: FeatureComparisonTableProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  // Empty fragment (not `null`) keeps this a real JSX.Element: the emitted CUSTOM_MAP is typed
  // `Record<string, (props: any) => JSX.Element>`, which a nullable return breaks under `next build`'s
  // type check.
  if (columns.length === 0 || rows.length === 0) return <></>;
  return (
    <section className="bg-background px-4 py-14 sm:px-6 sm:py-20 lg:py-28 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {heading && (
          <h2 className="reveal text-h2 text-gradient mx-auto mb-12 max-w-2xl text-balance text-center" {...editable('props.heading')}>{heading}</h2>
        )}
        <div className="reveal overflow-x-auto rounded-2xl border border-border shadow-soft">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-5 py-4 text-sm font-medium text-foreground/50">Feature</th>
                {columns.map((col, ci) => (
                  <th
                    key={ci}
                    className={`px-5 py-4 text-center text-sm font-semibold ${
                      col.highlighted ? 'bg-gradient-to-b from-primary/10 to-transparent text-primary' : 'text-foreground'
                    }`}
                  >
                    {col.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody {...(_editable ? { 'data-edit-list': 'props.rows' } : {})}>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-b border-border last:border-0 hover:bg-muted/20" {...(_editable ? { 'data-edit-item': '' } : {})}>
                  <td className="px-5 py-4 text-sm font-medium text-foreground/80">{row.feature}</td>
                  {columns.map((col, ci) => (
                    <td key={ci} className={`px-5 py-4 text-center ${col.highlighted ? 'bg-primary/5' : ''}`}>
                      <Cell value={row.values?.[ci]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
