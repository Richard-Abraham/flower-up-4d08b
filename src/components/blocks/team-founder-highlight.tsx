interface FounderMember {
  name?: string;
  role?: string;
  bio?: string;
  imageSrc?: string;
  imageAlt?: string;
}

interface SupportMember {
  name?: string;
  role?: string;
  imageSrc?: string;
}

interface TeamFounderHighlightProps {
  eyebrow?: string;
  heading?: string;
  founder?: FounderMember;
  members?: SupportMember[];
  /** Builder edit mode (Plan 009): wires on-canvas inline editing. Never set in deployed sites. */
  _editable?: boolean;
}

// One large founder/lead profile (photo + full bio) beside a compact supporting grid of smaller
// member cards. Unlike `team-spotlight` (two EQUAL-sized bio columns, no lead/support
// hierarchy) and `team-photos`/`team-cards` (a uniform grid where every member gets the same
// treatment), this deliberately elevates a single named lead above the rest of the team.
// Tokens + plan-113 foundation classes only.
export function TeamFounderHighlight({ eyebrow, heading, founder, members = [], _editable }: TeamFounderHighlightProps) {
  const editable = (field: string) =>
    _editable ? ({ contentEditable: 'plaintext-only' as const, suppressContentEditableWarning: true, 'data-edit': field }) : {};
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal-stagger mb-12 max-w-2xl">
          {eyebrow && <span className="eyebrow" {...editable('props.eyebrow')}>{eyebrow}</span>}
          {heading && <h2 className="text-h2 text-balance" {...editable('props.heading')}>{heading}</h2>}
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {founder && (
            <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-center">
              {founder.imageSrc ? (
                <img
                  src={founder.imageSrc}
                  alt={founder.imageAlt ?? ''}
                  {...(_editable ? { 'data-edit-img': 'props.founder.imageSrc' } : {})}
                  className="aspect-square w-40 shrink-0 rounded-2xl border border-border object-cover shadow-glow"
                />
              ) : (
                <div
                  {...(_editable ? { 'data-edit-img': 'props.founder.imageSrc' } : {})}
                  className="aspect-square w-40 shrink-0 rounded-2xl border border-border bg-muted"
                />
              )}
              <div>
                {founder.name && <h3 className="text-xl font-semibold text-foreground" {...editable('props.founder.name')}>{founder.name}</h3>}
                {founder.role && <p className="mt-1 text-sm font-medium text-primary" {...editable('props.founder.role')}>{founder.role}</p>}
                {founder.bio && <p className="mt-3 text-sm leading-relaxed text-foreground/70" {...editable('props.founder.bio')}>{founder.bio}</p>}
              </div>
            </div>
          )}
          <div
            className="reveal-stagger grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-2"
            {...(_editable ? { 'data-edit-list': 'props.members' } : {})}
          >
            {members.map((member, i) => (
              <div key={i} {...(_editable ? { 'data-edit-item': '' } : {})} className="text-center">
                {member.imageSrc ? (
                  <img
                    src={member.imageSrc}
                    alt=""
                    {...(_editable ? { 'data-edit-img': `props.members.${i}.imageSrc` } : {})}
                    className="mx-auto aspect-square w-16 rounded-full border border-border object-cover"
                  />
                ) : (
                  <div
                    {...(_editable ? { 'data-edit-img': `props.members.${i}.imageSrc` } : {})}
                    className="mx-auto aspect-square w-16 rounded-full border border-border bg-muted"
                  />
                )}
                {member.name && <p className="mt-2 text-sm font-semibold text-foreground" {...editable(`props.members.${i}.name`)}>{member.name}</p>}
                {member.role && <p className="text-xs text-foreground/50" {...editable(`props.members.${i}.role`)}>{member.role}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
