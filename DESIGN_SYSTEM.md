# ResumeCraft — Design System

**Status:** Implementation baseline derived from the approved Stitch design direction in the project brief.  
**Note:** If exported Stitch screens or exact design tokens are later added to the repository, reconcile this document against those artifacts before changing the system.

## 1. Design principles

- Minimal, professional, premium SaaS aesthetic.
- White and near-white surfaces with dark, readable typography.
- Indigo is the primary interaction accent, not a decorative background.
- Clear hierarchy, restrained borders, and subtle shadows.
- Consistent spacing and reusable components.
- Realistic resume document previews; avoid decorative mock illustrations.
- Functional clarity takes priority over visual novelty.

## 2. Color tokens

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#FFFFFF` | Main page background |
| `--color-surface` | `#FFFFFF` | Cards, panels, dialogs |
| `--color-surface-muted` | `#F8FAFC` | Secondary page/panel background |
| `--color-text` | `#111827` | Primary text |
| `--color-text-muted` | `#64748B` | Supporting text |
| `--color-primary` | `#4F46E5` | Primary buttons, links, active states |
| `--color-primary-hover` | `#4338CA` | Hover/pressed primary state |
| `--color-border` | `#E5E7EB` | Dividers, input and card borders |
| `--color-success` | `#16A34A` | Successful save/download |
| `--color-error` | `#DC2626` | Errors and destructive feedback |
| `--color-warning` | `#D97706` | Warnings and unsaved changes |

Use semantic tokens in components rather than introducing one-off colors. Verify text/background contrast for every state; do not assume a palette pairing is accessible without checking it.

## 3. Typography

- Typeface: **Inter**, with a system sans-serif fallback.
- Page title: 28–32px, semibold.
- Section title: 18–20px, semibold.
- Body: 14–16px, regular.
- Form labels: 13–14px, medium.
- Helper/caption text: 12–13px.
- Use a restrained type scale and consistent line heights.
- Resume document typography may differ slightly by template but must remain readable and consistent within each template.

## 4. Spacing and layout

Use an 8px base spacing rhythm. Suggested Tailwind spacing values:

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4px | Icon/text micro-gap |
| `space-2` | 8px | Compact control gap |
| `space-3` | 12px | Input internal spacing |
| `space-4` | 16px | Standard component gap |
| `space-6` | 24px | Section spacing |
| `space-8` | 32px | Major content separation |
| `space-12` | 48px | Large section separation |
| `space-16` | 64px | Landing-page section spacing |

- Content should use a readable maximum width.
- Dashboard uses a sidebar on wide screens and collapses navigation on smaller screens.
- Resume editor uses a two-panel layout on desktop: form approximately 45%, preview approximately 55%.
- Keep the A4 page visually distinct from the surrounding editor surface.

## 5. Shape, borders, and shadows

- Standard controls: 8px radius.
- Cards and panels: 8–12px radius.
- Dialogs: 12px radius.
- Borders: 1px solid semantic border color.
- Shadows: subtle and used primarily for document elevation, menus, and dialogs.
- Avoid heavy shadows, pill-shaped everything, and oversized cards.

## 6. Iconography

- Use Lucide icons consistently.
- Prefer 16px icons for inline controls and 18–20px for navigation/actions.
- Pair ambiguous icons with text labels or accessible names.
- Do not use emoji as interface icons.
- Keep stroke weight consistent.

## 7. Core components

### Buttons
- Primary: indigo fill, white text.
- Secondary: white surface, border, dark text.
- Ghost: transparent, hover surface.
- Destructive: red semantic styling.
- Include hover, focus-visible, disabled, and loading states.
- Use clear action labels such as “Save resume” and “Download PDF”.

### Inputs
- Persistent visible labels.
- Clear focus ring.
- Helper text where needed.
- Inline validation and error text.
- Disabled state must remain legible.
- Use suitable input types for email, phone, URL, and dates.

### Navigation
- Desktop sidebar with active route indication.
- Mobile compact header/navigation.
- Keep account/logout access discoverable.
- Do not allow navigation to obscure form or preview content.

### Resume cards
- Display title, updated date, and template label.
- Use a small real document thumbnail or simplified document preview.
- Actions: Edit, Preview, Download, Delete.
- Avoid placing every action in a visually prominent button.

### Editor sections
- Group form fields by resume section.
- Use clear section headings and optional accordion behaviour.
- Repeated content uses explicit “Add education”, “Add project”, etc. actions.
- Provide empty-section guidance without forcing users to enter irrelevant data.

### A4 preview
- White document surface with A4 portrait proportions.
- Readable text and consistent section hierarchy.
- Empty sections omitted.
- Preview content must match the data used for PDF generation.
- Provide fit-to-width/zoom only if it can be implemented reliably.

### Feedback components
- Toasts for confirmed save/delete/download outcomes.
- Inline messages for field validation.
- Dialog for destructive delete confirmation.
- Skeletons for dashboard loading.
- Empty states with one clear next action.

## 8. Responsive behaviour

### Desktop
- Full sidebar.
- Dashboard grid.
- Split editor with form and A4 preview visible together.
- Export controls beside or above the document.

### Tablet
- Collapsible sidebar.
- Reduce grid columns.
- Allow editor panes to resize or stack if necessary.
- Preserve readable preview width.

### Mobile
- Single-column dashboard.
- Compact navigation.
- Full-width form controls.
- Editor switches between **Edit** and **Preview** modes.
- Do not force a narrow two-column editor.
- A4 preview may be scaled to fit width or horizontally scrollable; keep controls accessible.
- Touch targets should be comfortably usable (aim for at least 44×44 CSS pixels).

## 9. Accessibility rules

- Use semantic landmarks, headings, forms, buttons, and links.
- Every input must have a programmatically associated label.
- All workflows must be keyboard operable.
- Maintain a visible `:focus-visible` indicator.
- Do not communicate status through color alone.
- Provide accessible names for icon-only buttons.
- Dialogs must manage focus, expose an accessible title, and support Escape where appropriate.
- Respect reduced-motion preferences; avoid unnecessary animation.
- Ensure text contrast meets WCAG 2.1 AA where practical (4.5:1 for normal text, 3:1 for large text and essential UI graphics).
- Announce asynchronous save/download status to assistive technology.

## 10. Design QA checklist

- [ ] All screens use the same color and type tokens.
- [ ] Buttons and inputs have consistent states.
- [ ] Sidebar/navigation adapts correctly.
- [ ] Editor switches to a usable mobile mode.
- [ ] A4 preview is readable.
- [ ] Empty, loading, error, and success states are designed.
- [ ] Delete confirmation is clear and accessible.
- [ ] Keyboard focus is visible.
- [ ] No unapproved gradients, illustrations, or one-off styling patterns.
