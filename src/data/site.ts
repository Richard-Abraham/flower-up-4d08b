/**
 * Generated site data — source of truth for static rendering.
 * Re-run the builder to regenerate this file with updated content.
 */

export const SITE_NAME = "flower up";

export interface PageData {
  title: string;
  slug: string;
  /** Derived URL path (Plan 014) — equals slug for a top-level page, "parentSlug/slug" for a
   *  subpage (e.g. "services/branding"). Routing matches on this, not slug. */
  path: string;
  excerpt: string | null;
  layout: Record<string, unknown>[];
}

export interface SiteIdentityData {
  navVariant: string;
  /** children (Plan 014): subpages of this top-level page, when it has any — the nav renders
   *  them as a dropdown instead of a flat link. */
  navLinks: { label: string; url: string; children?: { label: string; url: string }[] }[];
  navCtaButtons: { label: string; url: string }[];
  footerLinks: { label: string; url: string }[];
  footerText: string;
  footerVariant: string;
  logoUrl?: string;
}

export const SITE_PAGES: PageData[] = [
  {
    "title": "Home",
    "slug": "home",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-image-bg",
        "props": {
          "eyebrow": "Copenhagen architecture studio",
          "heading": "Calm homes, carefully renovated.",
          "subheading": "We shape minimalist residential interiors with architecture, material discipline, and a warm sense of restraint. Every detail is considered to feel easier to live in.",
          "primaryLabel": "Book a Consultation",
          "primaryHref": "/contact",
          "imageAlt": "minimalist Scandinavian interior",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(142)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ec4899%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f472b6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "logo-row",
        "props": {
          "heading": "Trusted by considered partners",
          "logos": [
            {
              "name": "Nordic Residence Group",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(3)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238b5cf6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Fjordhaven Developments",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(255)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f97316%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f59e0b%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Studio Kvarter",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(188)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238b5cf6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Aveny Bolig",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(208)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2310b981%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2334d399%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Moss & Oak Living",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(194)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238b5cf6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Harbor House Collective",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(22)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2310b981%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2334d399%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "stats-inline",
        "props": {
          "heading": "Project Snapshot",
          "stats": [
            {
              "value": "12",
              "label": "Years in practice",
              "suffix": "+",
              "prefix": null
            },
            {
              "value": "85",
              "label": "Renovations completed",
              "suffix": "+",
              "prefix": null
            },
            {
              "value": "100",
              "label": "Sustainable materials selected",
              "suffix": "%",
              "prefix": null
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-trio",
        "props": {
          "heading": "Core Services",
          "items": [
            {
              "title": "Residential renovations",
              "description": "We rework homes with a calm, exacting hand, creating spaces that feel open, livable, and quietly resolved."
            },
            {
              "title": "Interior design",
              "description": "Architecture and interiors are shaped together, so every room feels coherent from plan to finish."
            },
            {
              "title": "Material selection",
              "description": "We specify durable, sustainable materials with a restrained palette that adds warmth, texture, and long-term value."
            },
            {
              "title": "Developer collaboration",
              "description": "We partner with developers on clear concepts and disciplined execution, helping projects move from vision to build-ready detail."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-cards",
        "props": {
          "heading": "Client Praise",
          "testimonials": [
            {
              "quote": "They brought calm to a complicated renovation. Every decision felt considered, and the finished home is warmer, lighter, and far more liveable.",
              "authorName": "Mette L.",
              "authorRole": "Homeowner"
            },
            {
              "quote": "A precise studio with a clear point of view. They aligned architecture, interiors, and materials into one coherent result, delivered exactly as promised.",
              "authorName": "Nikolaj R.",
              "authorRole": "Property Developer"
            },
            {
              "quote": "The process felt steady from first sketch to handover. They listened well, pushed the details, and kept the design beautifully restrained.",
              "authorName": "Signe K.",
              "authorRole": "Homeowner"
            },
            {
              "quote": "We valued their discipline as much as their taste. They found sustainable solutions that improved the plan without losing the quiet elegance we wanted.",
              "authorName": "Anders V.",
              "authorRole": "Developer Client"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "content-feature-list",
        "props": {
          "heading": "Approach Overview",
          "body": "We shape homes to feel calm, precise, and lived in. Each renovation balances clear architecture, warm restraint, and materials chosen to age well. From first sketch to final detail, we bring spatial planning and interior design into one coherent process.",
          "items": [
            "Minimal spaces with room to breathe.",
            "Architecture and interiors designed together.",
            "Durable, low-impact materials chosen with care.",
            "Smart planning that improves everyday living."
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-bento-media",
        "props": {
          "heading": "Selected Work",
          "imageAlt": "minimal apartment interior renovation",
          "featuredLabel": "Featured project",
          "featuredTitle": "Light, Stone, Quiet",
          "featuredDescription": "A pared-back family apartment reshaped for better flow, softer light, and a more durable material palette.",
          "primaryLabel": "View portfolio",
          "primaryHref": "/portfolio",
          "items": [
            {
              "icon": "01",
              "title": "Courtyard Flat",
              "description": "Plan reopened, joinery refined, and oak brought warmth to a previously closed layout."
            },
            {
              "icon": "02",
              "title": "Brick House Renewed",
              "description": "Original structure kept in focus while we improved light, storage, and everyday circulation."
            },
            {
              "icon": "03",
              "title": "North Side Apartment",
              "description": "A calm renovation using limewash, natural stone, and custom details to make a compact home feel generous."
            },
            {
              "icon": "04",
              "title": "Townhouse Interior Edit",
              "description": "Architecture and interiors aligned in one pass, from spatial fixes to the final material set."
            }
          ],
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(106)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230ea5e9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-split",
        "props": {
          "heading": "Renovation Questions",
          "subheading": "A few practical answers before we begin. Clear process, careful budgets, and a studio that knows how to work with what is already there.",
          "items": [
            {
              "question": "How long does a renovation usually take?",
              "answer": "Timelines depend on scope, approvals, and what we uncover in the existing building. Smaller apartment renovations may move in months; deeper remodels usually need longer, with design and coordination handled early to keep the process steady."
            },
            {
              "question": "Do you work within a set budget?",
              "answer": "Yes. We begin with priorities, then shape the design around a realistic investment range. Material choices, layout moves, and detailing are calibrated to protect the budget without flattening the result."
            },
            {
              "question": "Will I need a permit?",
              "answer": "Often, yes, especially when structural changes, services, or changes of use are involved. We help identify what needs approval and coordinate the drawings and documentation required for the process."
            },
            {
              "question": "Can you keep parts of the existing home?",
              "answer": "Absolutely. We often retain the structure or elements worth keeping, then refine around them. It is a careful way to reduce waste and let the renovation feel considered, not overworked."
            },
            {
              "question": "How do architecture and interiors fit together?",
              "answer": "They are developed together from the start. That means layout, light, materials, joinery, and furnishings all belong to one clear vision, rather than feeling assembled in stages."
            },
            {
              "question": "What makes your renovations sustainable?",
              "answer": "We prefer durable, low-impact materials and plan spaces that live well over time. The aim is simple: fewer unnecessary changes, better use of what exists, and a home that stays calm and useful for years."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-consultation",
        "props": {
          "heading": "Book a Consultation",
          "subheading": "Share a few details, and we’ll suggest the right next step. We’re happy to discuss a renovation or development project in Copenhagen and beyond.",
          "field1Label": "Project type",
          "field1Placeholder": "Residential renovation, new build, or development",
          "field2Label": "Project stage",
          "field2Placeholder": "Early idea, planning, or ready to begin",
          "primaryLabel": "Schedule an Intro Call",
          "primaryHref": "/contact"
        }
      }
    ],
    "path": "home"
  },
  {
    "title": "Services",
    "slug": "services",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-split",
        "props": {
          "eyebrow": "Services",
          "heading": "Renovations with quiet clarity",
          "subheading": "We shape calm, minimalist homes through architecture and interiors that work as one. For homeowners and developers, we bring a considered process, sustainable materials, and precise execution.",
          "primaryLabel": "Explore services",
          "primaryHref": "/services",
          "imageAlt": "minimalist Copenhagen interior",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(95)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2310b981%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2334d399%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-bento",
        "props": {
          "heading": "Service Offerings",
          "items": [
            {
              "title": "Concept Design",
              "description": "A clear early vision for calm, minimal homes. We shape layout, mood, and material direction so every choice feels intentional."
            },
            {
              "title": "Renovation Planning",
              "description": "Careful spatial planning for residential renovations in Copenhagen. We align structure, flow, and execution before work begins."
            },
            {
              "title": "Sustainable Materials",
              "description": "Practical guidance on low-impact finishes, timber, stone, and surface systems. The result is quieter, healthier, and built to last."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "process-steps",
        "props": {
          "eyebrow": "How We Work",
          "heading": "From brief to build, carefully guided",
          "subheading": "We keep the process clear and measured, so every decision supports the home’s layout, materials, and long-term use.",
          "steps": [
            {
              "icon": "01",
              "title": "Listen to the brief",
              "description": "We start with how you live, what feels unresolved, and where the home should change. The brief sets direction, pace, and priorities."
            },
            {
              "icon": "02",
              "title": "Shape the concept",
              "description": "We develop calm spatial ideas, material direction, and a clear design logic. Architecture and interiors are resolved together from the start."
            },
            {
              "icon": "03",
              "title": "Coordinate the details",
              "description": "We refine drawings, technical solutions, and specifications with the right consultants. Sustainable materials and practical performance are considered at every step."
            },
            {
              "icon": "04",
              "title": "Follow through on site",
              "description": "We stay close during build to protect the intent of the design. Careful site follow-up keeps the renovation consistent, quiet, and precise."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "comparison-two-col",
        "props": {
          "heading": "Residential vs Developer Support",
          "leftTitle": "For private homes",
          "rightTitle": "For developers",
          "leftItems": [
            "Thoughtful renovations for apartments and houses that need calm, clarity, and a better",
            "Architecture and interiors shaped together, so every room feels connected from first",
            "Material-led decisions that bring warmth, durability, and a lighter footprint.",
            "Close collaboration through the full process, with a steady point of view and careful"
          ],
          "rightItems": [
            "Design support for residential projects that need a clear concept and disciplined",
            "Efficient planning that balances layout, cost, and finish without losing the design",
            "A cohesive approach across architecture, interiors, and material selection for strong",
            "Reliable coordination with consultants and contractors to keep the project moving with"
          ]
        }
      },
      {
        "__component": "shared.timeline",
        "heading": "Project Phases",
        "events": [
          {
            "date": "01",
            "title": "Discovery",
            "description": "We review your home, goals, and budget to define the brief and identify what should be kept.",
            "icon": "search"
          },
          {
            "date": "02",
            "title": "Design Development",
            "description": "Layouts, material palettes, and joinery details are refined until the renovation feels cohesive and practical.",
            "icon": "pencil-ruler"
          },
          {
            "date": "03",
            "title": "Procurement",
            "description": "We source trusted makers and durable materials, then coordinate orders, lead times, and site readiness.",
            "icon": "package"
          },
          {
            "date": "04",
            "title": "Handover",
            "description": "Final checks, styling, and documentation complete the project so your renovated space is ready to live in.",
            "icon": "key"
          }
        ],
        "sectionBackground": "default",
        "dividerTop": "none",
        "dividerBottom": "none",
        "gradientHeading": false
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-split",
        "props": {
          "heading": "Calm through every step",
          "testimonials": [
            {
              "quote": "They kept the renovation clear and steady from the first sketch to the final fix. We always knew what was happening, and what came next.",
              "authorName": "Mette L.",
              "authorRole": "Private homeowner, Copenhagen"
            },
            {
              "quote": "The communication was precise and unhurried. Design decisions felt easy because every option was explained with care and a clear point of view.",
              "authorName": "Jonas R.",
              "authorRole": "Residential client"
            },
            {
              "quote": "What could have been a stressful build felt remarkably calm. The studio handled coordination beautifully, and the finished home feels considered in every detail.",
              "authorName": "Sofie K.",
              "authorRole": "Homeowner"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-accordion",
        "props": {
          "heading": "Service FAQs",
          "items": [
            {
              "question": "What kinds of projects do you take on?",
              "answer": "We focus on residential renovations in Copenhagen, from full-apartment remodels to selective reworking of key rooms. The work is minimalist in spirit, but always tailored to how you live."
            },
            {
              "question": "How much of the project do you handle?",
              "answer": "We can take a project from early concept through drawings, material selection, and site coordination. Architecture and interiors are developed together, so the result feels calm and coherent."
            },
            {
              "question": "How long does a typical project take?",
              "answer": "Timelines depend on scope, approvals, and construction complexity. Smaller refurbishments can move quickly; more substantial renovations need longer for planning and careful execution."
            },
            {
              "question": "Do you coordinate with contractors?",
              "answer": "Yes. We can appoint and coordinate contractors, or work alongside your chosen builder. We stay close to the details so the design is carried through on site."
            },
            {
              "question": "Can you work with an existing architect or builder?",
              "answer": "Yes. If your team is already in place, we can join at concept, interiors, or material stages. We adapt to the project structure while keeping the design direction clear."
            },
            {
              "question": "Do you use sustainable materials?",
              "answer": "We prefer materials that age well, feel honest, and support a lower-impact home. Sustainability is considered through choices that improve both the space and its everyday use."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-split",
        "props": {
          "heading": "Start Your Project",
          "description": "Share your brief, and we’ll shape a calm, considered renovation with clear architecture, refined interiors, and sustainable material choices. We work closely with homeowners and developers to align plan, detail, and finish from the start.",
          "primaryLabel": "Book a Consultation",
          "primaryHref": "/contact"
        }
      }
    ],
    "path": "services"
  },
  {
    "title": "Portfolio",
    "slug": "portfolio",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-split-actions",
        "props": {
          "eyebrow": "Portfolio",
          "heading": "Calm spaces, carefully made",
          "subheading": "A curated selection of minimalist renovations and interior transformations in Copenhagen. Each project brings structure, material discipline, and a quieter sense of home.",
          "primaryLabel": "View portfolio",
          "primaryHref": "/portfolio",
          "secondaryLabel": "Start a project",
          "secondaryHref": "/contact",
          "imageAlt": "minimalist home interior",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(241)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230ea5e9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "stats-showcase",
        "props": {
          "heading": "Portfolio Highlights",
          "stats": [
            {
              "value": "42",
              "label": "Residential renovations",
              "suffix": null,
              "prefix": null
            },
            {
              "value": "3",
              "label": "Typical storeys reworked",
              "suffix": null,
              "prefix": null
            },
            {
              "value": "87",
              "label": "Low-impact material share",
              "suffix": "%",
              "prefix": null
            },
            {
              "value": "100",
              "label": "Architecture and interiors in one studio",
              "suffix": "%",
              "prefix": null
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature1",
        "props": {
          "title": "Featured Projects",
          "description": "Selected renovations where quiet planning, material discipline, and careful detailing reshape how a home feels and works.",
          "imageAlt": "minimal Copenhagen apartment renovation",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(74)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ec4899%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f472b6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "content-overlap",
        "props": {
          "eyebrow": "Design Narrative",
          "heading": "Quiet spaces, clearly composed",
          "body": "Our visual language is pared back, but never cold. We shape homes with calm proportions, restrained palettes, and a careful balance of old and new. Each renovation is led by how a space should feel, then refined through material choices, light, and detail that support modern living.",
          "imageAlt": "minimalist interior renovation",
          "primaryLabel": "View portfolio",
          "primaryHref": "/portfolio",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(81)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2310b981%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2334d399%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-icons",
        "props": {
          "heading": "Before and After",
          "subheading": "See how careful planning changes the feel of a home. Light opens up, layouts work harder, and materials settle into something calm and lasting.",
          "items": [
            {
              "icon": "sparkles",
              "title": "Brighter rooms",
              "description": "New openings, lighter surfaces, and better daylight make compact spaces feel open without losing warmth."
            },
            {
              "icon": "ruler",
              "title": "Clearer layouts",
              "description": "We rework flow and storage so every square metre earns its place, quietly and without clutter."
            },
            {
              "icon": "leaf",
              "title": "Material character",
              "description": "Sustainable finishes bring texture and depth, replacing visual noise with a more enduring calm."
            },
            {
              "icon": "shield-check",
              "title": "Architecture to detail",
              "description": "Structure, interiors, and finishing touches are resolved together for a cohesive result from shell to styling."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-case-stat",
        "props": {
          "heading": "Project Outcomes",
          "cards": [
            {
              "quote": "The renovation feels calm from the moment you enter. Every material was chosen with care, and the layout now works beautifully for everyday life.",
              "authorName": "Mette L.",
              "authorRole": "Homeowner, Frederiksberg",
              "statValue": "4 months",
              "statLabel": "from concept to handover",
              "logoText": "Frederiksberg Residence"
            },
            {
              "quote": "They turned a fragmented apartment into one clear whole. The details are restrained, the light is better, and the home now feels settled for the long term.",
              "authorName": "Jonas R.",
              "authorRole": "Developer, Copenhagen Ø",
              "statValue": "32%",
              "statLabel": "more usable floor area",
              "logoText": "Østerbro Apartment"
            },
            {
              "quote": "What stood out was the precision. The architecture and interiors were resolved together, so nothing feels added on. It is understated, warm, and easy to live in.",
              "authorName": "Sofie K.",
              "authorRole": "Homeowner, Østerbro",
              "statValue": "9",
              "statLabel": "months of daily comfort tested",
              "logoText": "Northlight House"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-grid",
        "props": {
          "heading": "Portfolio FAQs",
          "items": [
            {
              "question": "Do you take on small projects?",
              "answer": "Yes. We often work on focused residential renovations, from a single room to a full home. What matters most is clarity of brief and a thoughtful plan."
            },
            {
              "question": "Can you keep a project confidential?",
              "answer": "Absolutely. We can agree on discretion from the start, including limited portfolio use, no location details, and careful handling of imagery."
            },
            {
              "question": "Do you have permission to photograph completed work?",
              "answer": "Where photography is planned, we seek approval in advance and coordinate timing with you. If a home must remain private, we respect that completely."
            },
            {
              "question": "How do we request similar work?",
              "answer": "Share a project from our portfolio that feels aligned with your home. We’ll review the scope, materials, and level of intervention, then suggest the best next step."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-centered",
        "props": {
          "heading": "Discuss a Similar Project",
          "description": "Have a home or development in mind? We shape calm, sustainable spaces with a clear architectural point of view and careful detail.",
          "primaryLabel": "Start a Conversation",
          "primaryHref": "/contact",
          "secondaryLabel": "View Portfolio",
          "secondaryHref": "/portfolio"
        }
      }
    ],
    "path": "portfolio"
  },
  {
    "title": "Contact",
    "slug": "contact",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-minimal",
        "props": {
          "eyebrow": "Contact",
          "heading": "Start the conversation",
          "subheading": "Planning a renovation or new development in Copenhagen? We’d be glad to talk through the brief, the budget, and what a calmer home could become.",
          "primaryLabel": "Book a consultation",
          "primaryHref": "/contact"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "contact-split",
        "props": {
          "eyebrow": "Contact",
          "heading": "Let’s shape your next home",
          "subheading": "Call, email, or visit our Copenhagen studio. We can discuss a calm renovation, sustainable materials, and the right next steps for your project.",
          "details": [
            {
              "icon": "phone",
              "label": "Call",
              "value": "+45 12 34 56 78"
            },
            {
              "icon": "email",
              "label": "Email",
              "value": "hello@flowerupdesigns. dk"
            },
            {
              "icon": "address",
              "label": "Visit",
              "value": "Flower Up Designs, Copenhagen, Denmark"
            }
          ],
          "hoursLabel": "Studio hours",
          "hoursValue": "By appointment, Monday to Friday",
          "primaryLabel": "Book a consultation",
          "primaryHref": "/contact"
        }
      }
    ],
    "path": "contact"
  },
  {
    "title": "About",
    "slug": "about",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-centered",
        "props": {
          "eyebrow": "About Flower Up",
          "heading": "Minimal homes, quietly made",
          "subheading": "We are a Copenhagen studio shaping residential renovations with restraint, warmth, and precise detail. Architecture and interiors come together in one calm, considered process.",
          "primaryLabel": "Explore our work",
          "primaryHref": "/portfolio"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "content-story",
        "props": {
          "eyebrow": "Studio Story",
          "heading": "Quiet homes, carefully made",
          "subheading": "flower up designs began with a simple idea: renovation should feel calm, precise, and deeply lived-in. We shape homes in Copenhagen through architecture, interiors, and material choices that hold up beautifully over time.",
          "imageAlt": "copenhagen minimalist interior",
          "secondaryImageAlt": "residential renovation details",
          "items": [
            {
              "heading": "A studio built for renovation",
              "text": "We started by focusing on existing homes: rooms with good bones, awkward layouts, and untapped potential. That focus shaped a practice that values restraint, clarity, and lasting improvement over quick visual change."
            },
            {
              "heading": "Architecture and interiors, one process",
              "text": "By designing structure and interior together, we avoid disconnects between plan, joinery, finishes, and furniture. The result is cohesive, from the first wall moved to the final lamp placed."
            },
            {
              "heading": "Material discipline matters",
              "text": "We choose durable, honest materials that age well and support a lower-impact way of building. Each project is edited carefully so the space feels effortless, not empty."
            },
            {
              "heading": "Designed for daily life",
              "text": "Our work is guided by how a home functions: storage, light, circulation, and calm. We collaborate closely with homeowners and developers who want a clear point of view and strong execution."
            }
          ],
          "primaryLabel": "View portfolio",
          "primaryHref": "/portfolio",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(188)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230ea5e9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E",
          "secondaryImageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(76)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ec4899%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f472b6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "team-founder-highlight",
        "props": {
          "eyebrow": "Studio Team",
          "heading": "The people behind the calm",
          "founder": {
            "name": "Maja Linden",
            "role": "Founder and Design Director",
            "bio": "Maja leads flower up designs with a focus on quiet residential transformations, where architecture, interiors, and material choices work as one. Her background in both spatial planning and interior detailing shapes homes that feel restrained, warm, and lived-in.",
            "imageSrc": null,
            "imageAlt": "portrait designer studio"
          },
          "members": [
            {
              "name": "Sofia Berg",
              "role": "Senior Architect",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(74)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230ea5e9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Niels Holm",
              "role": "Materials and Project Lead",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(226)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2364748b%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2394a3b8%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Emma Ravn",
              "role": "Interior Designer",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(209)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2310b981%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2334d399%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "logo-cards",
        "props": {
          "heading": "Press and Partnerships",
          "logos": [
            {
              "name": "Ark Journal",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(215)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238b5cf6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Bo Bedre",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(247)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230ea5e9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Danske Arkitektvirksomheder",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(221)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23f97316%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f59e0b%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Kvadrat",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(124)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23ec4899%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23f472b6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Dinesen",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(134)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238b5cf6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            },
            {
              "name": "Lundhs Real Stone",
              "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(35)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%238b5cf6%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
            }
          ]
        }
      },
      {
        "__component": "shared.timeline",
        "heading": "Milestones",
        "events": [
          {
            "date": "2016",
            "title": "Studio founded in Copenhagen",
            "description": "Launched with a focus on minimalist residential renovations and thoughtful spatial planning.",
            "icon": "circle"
          },
          {
            "date": "2018",
            "title": "First townhouse revival",
            "description": "Transformed a 19th-century home with brighter circulation, restored joinery, and custom oak storage.",
            "icon": "home"
          },
          {
            "date": "2020",
            "title": "Material palette refined",
            "description": "Introduced a tighter mix of lime plaster, FSC timber, natural stone, and recycled finishes.",
            "icon": "leaf"
          },
          {
            "date": "2022",
            "title": "Awarded for quiet interiors",
            "description": "Recognized for interiors that balance restraint, warmth, and everyday durability.",
            "icon": "award"
          },
          {
            "date": "2024",
            "title": "Homes built to last",
            "description": "Expanded into full renovation delivery with detailing designed for longevity and lower environmental impact.",
            "icon": "star"
          }
        ],
        "sectionBackground": "default",
        "dividerTop": "none",
        "dividerBottom": "none",
        "gradientHeading": false
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-spotlight",
        "props": {
          "quote": "They understood our home, and our pace, from the first meeting. The renovation felt calm throughout, even when the decisions were complex.",
          "authorName": "Mette L.",
          "authorRole": "Private homeowner, Frederiksberg",
          "imageSrc": "https://images.unsplash.com/photo-1715318755388-100298581a17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5ODA5OTd8MHwxfHNlYXJjaHwxfHxUZXN0aW1vbmlhbCUyMCVFMiU4MCU5NCUyMFNpbmdsZSUyMHNwb3RsaWdodHxlbnwwfHx8fDE3ODM1ODE1NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-centered",
        "props": {
          "heading": "About FAQs",
          "subheading": "A few clear answers about how we work. If you need more detail, we’re happy to talk through your project.",
          "items": [
            {
              "question": "How large is the studio?",
              "answer": "We are a small, hands-on studio. That keeps communication direct and allows senior designers to stay involved from first sketch to final detailing."
            },
            {
              "question": "Do you handle both architecture and interiors?",
              "answer": "Yes. We bring architecture and interior design together in one studio, so structure, flow, and materials are considered as one calm, coherent whole."
            },
            {
              "question": "What kind of projects do you take on?",
              "answer": "We focus on minimalist residential renovations in Copenhagen and beyond, especially homes that need clearer spaces, better light, and a more refined material palette."
            },
            {
              "question": "How do you work with clients?",
              "answer": "We work closely and methodically, with clear decisions at each stage. You get a thoughtful process, strong execution, and a design partner with a defined point of view."
            },
            {
              "question": "How do you approach sustainability?",
              "answer": "We choose sustainable materials where they genuinely improve the home, along with spatial solutions that reduce waste and make the layout work harder over time."
            },
            {
              "question": "Can you manage coordination during the project?",
              "answer": "Yes. We can lead design and coordination, aligning consultants, details, and site decisions so the project moves with less friction and a more consistent result."
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta4",
        "props": {
          "title": "Meet the Studio",
          "description": "We’d be glad to talk through your home, your brief, and what’s possible. One calm conversation is often the best place to begin.",
          "buttonText": "Book an introductory call",
          "buttonUrl": "/contact",
          "items": [
            "Architecture and interiors, considered together for a cohesive result.",
            "Minimal renovations shaped by light, layout, and daily use.",
            "Sustainable materials chosen for lasting calm and clarity."
          ]
        }
      }
    ],
    "path": "about"
  },
  {
    "title": "Pricing",
    "slug": "pricing",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.custom-block",
        "blockType": "hero-split",
        "props": {
          "eyebrow": "Pricing and scope",
          "heading": "Clear scope, thoughtful pricing",
          "subheading": "We begin with how you live, then define the right level of design support. Fees are transparent, phased, and tailored to the complexity of the renovation.",
          "primaryLabel": "Book an initial call",
          "imageAlt": "minimalist apartment renovation",
          "imageSrc": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22800%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20gradientTransform%3D%22rotate(51)%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230ea5e9%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2322d3ee%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "pricing-tiers",
        "props": {
          "heading": "Service Packages",
          "subheading": "Three ways to begin. From early concept guidance to full renovation oversight, each package is shaped around calm planning, sustainable choices, and a coherent result.",
          "plans": [
            {
              "name": "Concept Direction",
              "price": "From DKK 18,000",
              "period": "Starting package",
              "features": [
                "Spatial review and priorities",
                "Mood, material, and colour direction",
                "Practical advice for layout and flow",
                "Ideal for homeowners needing a clear design point of view"
              ],
              "ctaLabel": "Enquire",
              "ctaUrl": "/contact",
              "featured": false
            },
            {
              "name": "Design Development",
              "price": "From DKK 48,000",
              "period": "Most chosen",
              "features": [
                "Concept and floor plan refinement",
                "Kitchen, bath, and joinery design",
                "Sustainable material palette",
                "Architecture and interior direction in one proposal"
              ],
              "ctaLabel": "View services",
              "ctaUrl": "/services",
              "featured": true
            },
            {
              "name": "Full Renovation Oversight",
              "price": "From DKK 92,000",
              "period": "End-to-end support",
              "features": [
                "Detailed design package for builders",
                "Site coordination and design reviews",
                "Specification of finishes and fixtures",
                "Careful execution from structure to styling"
              ],
              "ctaLabel": "See projects",
              "ctaUrl": "/portfolio",
              "featured": false
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "feature-comparison-table",
        "props": {
          "heading": "What’s Included",
          "columns": [
            {
              "name": "Essential",
              "highlighted": false
            },
            {
              "name": "Signature",
              "highlighted": true
            },
            {
              "name": "Bespoke",
              "highlighted": false
            }
          ],
          "rows": [
            {
              "feature": "Concept direction",
              "values": [
                "A clear spatial concept for a single room or focused upgrade.",
                "A tailored renovation direction with layout and material intent.",
                "A fully developed concept for complex homes or multi-zone projects."
              ]
            },
            {
              "feature": "Measured planning",
              "values": [
                "Basic planning to test fit and flow.",
                "Detailed planning that improves circulation, storage, and daily use.",
                "Comprehensive planning with options for structure, sequencing, and phasing."
              ]
            },
            {
              "feature": "Architecture + interiors",
              "values": [
                "Interior-led guidance for a refined result.",
                "Architecture and interiors developed together from the start.",
                "Full integration of spatial design, finishes, and furnishing intent."
              ]
            },
            {
              "feature": "Material palette",
              "values": [
                "A considered finish palette with sustainable options.",
                "Curated materials chosen for durability, tactility, and low-impact living.",
                "A bespoke material strategy aligned with performance, sourcing, and mood."
              ]
            },
            {
              "feature": "Drawings and documentation",
              "values": [
                "Key drawings needed to move forward confidently.",
                "Clear drawing set for design coordination and contractor pricing.",
                "Detailed documentation to support complex execution and approvals."
              ]
            },
            {
              "feature": "Developer support",
              "values": [
                "Light-touch input for straightforward projects.",
                "Practical guidance through design decisions and handover.",
                "Close coordination for higher-stakes residential developments."
              ]
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "content-centered",
        "props": {
          "eyebrow": "Scope and assumptions",
          "heading": "How pricing stays clear",
          "body": "Every renovation starts with the same principle: the more complex the project, the more time it takes to resolve properly. Larger homes, structural changes, tight access, or listed-building constraints usually require more design, coordination, and site visits. Material choices also shape the fee."
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "faq-contact",
        "props": {
          "heading": "Pricing FAQs",
          "subheading": "Clear answers on how we price and work. Designed to keep the process calm, transparent, and well paced.",
          "items": [
            {
              "question": "Do you work with retainers?",
              "answer": "Yes. Most projects begin with a retainer to secure studio time and early concept work. It gives us room to define the brief, the plan, and the right material direction."
            },
            {
              "question": "How are payments staged?",
              "answer": "Fees are usually divided across clear stages: concept, design development, technical documentation, and site support. We align the schedule to the scope before we begin."
            },
            {
              "question": "Are site visits included?",
              "answer": "Yes, when your project needs them. Site visits are included in our service where they add value, especially during measuring, detailing, and construction checks."
            },
            {
              "question": "Do you handle procurement?",
              "answer": "We can support procurement for selected items and finishes, depending on the project. The level of involvement is agreed in advance so the scope stays precise."
            },
            {
              "question": "Do you coordinate contractors?",
              "answer": "We can coordinate with your contractor and consultants throughout the project. Our role is to keep the design intent clear as details move into build."
            }
          ],
          "contactHeading": "Discuss your project",
          "contactText": "If you are planning a renovation in Copenhagen, we can talk through scope, fees, and the right level of support for your home.",
          "primaryLabel": "Book a call",
          "primaryHref": "/contact"
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "testimonial-stats",
        "props": {
          "heading": "Transparent fees, lasting value",
          "ratingValue": "4. 9/5",
          "ratingNote": "from 30+ client reviews",
          "items": [
            {
              "quote": "The fee structure was clear from the start, and every stage felt carefully considered. The result is a calmer home, better planned and worth every kroner.",
              "authorName": "Mette L.",
              "authorRole": "Private homeowner, Østerbro"
            },
            {
              "quote": "We appreciated the honesty around scope and cost. Flower Up delivered a cohesive renovation where architecture, interiors, and materials all worked together.",
              "authorName": "Jonas R.",
              "authorRole": "Townhouse owner, Frederiksberg"
            },
            {
              "quote": "Nothing felt inflated or vague. The design was precise, the process was steady, and the finished apartment now lives beautifully with less maintenance.",
              "authorName": "Sofie K.",
              "authorRole": "Client, Copenhagen"
            }
          ]
        }
      },
      {
        "__component": "shared.custom-block",
        "blockType": "cta-consultation",
        "props": {
          "heading": "Request a Quote",
          "subheading": "Share a few project details and we’ll respond with a tailored proposal. We shape calm, sustainable renovations with architecture and interiors aligned from the start.",
          "field1Label": "Project type",
          "field1Placeholder": "Apartment, townhouse, villa, or other",
          "field2Label": "Project notes",
          "field2Placeholder": "Location, scope, timeline, and what you want to change",
          "primaryLabel": "Start your request",
          "primaryHref": "/contact"
        }
      }
    ],
    "path": "pricing"
  },
  {
    "title": "Privacy Policy",
    "slug": "privacy-policy",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.rich-text",
        "body": "<h1>Privacy Policy</h1><p><em>This is starter boilerplate, not legal advice — have a qualified professional review it before launch.</em></p><p>flower up respects your privacy. This policy describes what we collect and why.</p><h2>What we collect</h2><p>Information you provide directly (such as a contact form or newsletter signup) and basic usage analytics.</p><h2>How we use it</h2><p>To respond to enquiries, deliver requested services, and improve this site. We do not sell personal data.</p><h2>Cookies</h2><p>This site may use cookies for essential functionality and anonymous analytics.</p><h2>Your rights</h2><p>You may request access to, correction of, or deletion of your personal data at any time via the contact page.</p><p>Last updated: 2026.</p>"
      }
    ],
    "path": "privacy-policy"
  },
  {
    "title": "Terms of Service",
    "slug": "terms-of-service",
    "excerpt": null,
    "layout": [
      {
        "__component": "shared.rich-text",
        "body": "<h1>Terms of Service</h1><p><em>This is starter boilerplate, not legal advice — have a qualified professional review it before launch.</em></p><p>By using this website you agree to these terms.</p><h2>Use of this site</h2><p>Content is provided for general information. Do not misuse the site or attempt to disrupt its operation.</p><h2>Intellectual property</h2><p>All content on this site belongs to flower up unless stated otherwise.</p><h2>Liability</h2><p>The site is provided \"as is\" without warranties; to the extent permitted by law, liability for damages arising from its use is excluded.</p><h2>Changes</h2><p>These terms may be updated from time to time; continued use constitutes acceptance.</p><p>Last updated: 2026.</p>"
      }
    ],
    "path": "terms-of-service"
  }
];

export const SITE_IDENTITY: SiteIdentityData = {
  "navVariant": "logo-left",
  "navLinks": [
    {
      "label": "Home",
      "url": "/home"
    },
    {
      "label": "Services",
      "url": "/services"
    },
    {
      "label": "Portfolio",
      "url": "/portfolio"
    },
    {
      "label": "Contact",
      "url": "/contact"
    },
    {
      "label": "About",
      "url": "/about"
    },
    {
      "label": "Pricing",
      "url": "/pricing"
    }
  ],
  "navCtaButtons": [],
  "footerLinks": [
    {
      "label": "Home",
      "url": "/home"
    },
    {
      "label": "Services",
      "url": "/services"
    },
    {
      "label": "Portfolio",
      "url": "/portfolio"
    },
    {
      "label": "Contact",
      "url": "/contact"
    },
    {
      "label": "About",
      "url": "/about"
    },
    {
      "label": "Pricing",
      "url": "/pricing"
    }
  ],
  "footerText": "flower up",
  "footerVariant": "simple"
};
