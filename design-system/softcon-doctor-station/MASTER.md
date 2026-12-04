# SOFTCON Doctor Station — Design System Master

> Project-specific rules for the hospital HIS desktop web application.
> These constraints intentionally override generic search suggestions that do not fit a clinical workstation.

## Product and layout
- Product: Hospital Information System (HIS), Doctor Station; operational clinical software, not a marketing or consumer wellness site.
- Primary environment: desktop and high-resolution wide monitors; responsive fallback for smaller screens.
- Priorities: fast clinical workflows, clear patient identity, low cognitive load, readable forms, predictable navigation, and minimal unnecessary clicks.
- Use a compact but comfortable information density. Never shrink text to fit; reorganize or allow scrolling instead.
- Keep the patient profile on the left as specified in PATIENT_PROFILE_SPEC.md. Keep the global sidebar and page Topbar consistent.
- Use separate Blazor components, CSS isolation files, and page files. Follow PROJECT-STRUCTURE.md.
- Do not redesign unrelated areas when making a focused change.

## Visual direction
- Style: clean, professional, calm enterprise healthcare UI. Flat surfaces with subtle borders and restrained shadows.
- Do not use neumorphism, glassmorphism, marketing hero sections, testimonials, oversized cards, or decorative gradients.
- Base surfaces: white and very light cool grey-blue. Use pale blue for important input areas and required-entry fields.
- Primary palette: blue/navy. Use a restrained lighter blue for selected states and focus. Green is reserved for positive/active clinical status. Red is reserved for required indicators and errors.
- Keep color usage consistent; do not add arbitrary category colors.
- Maintain strong text contrast and clear hierarchy. Primary text dark charcoal/navy; secondary text readable, not faint.
- Required fields must show a prominent red asterisk. Required text areas use a light-blue surface.
- Use the existing project font stack unless a deliberate, verified Thai-compatible replacement is selected. Do not introduce an English-only font that harms Thai readability.

## Components and interaction
- Use Lucide icons consistently throughout the interface. No emoji icons.
- Icon-only actions need accessible names and fast, visible hover tooltips that appear above overlays.
- All interactive elements must work: hover, click, keyboard focus, selection, and navigation. Do not render inert controls as if functional.
- Selected menu items use dark text and clear bold emphasis; level-two navigation has no redundant icon where the user specified otherwise.
- Provide visible keyboard focus, semantic labels, clear disabled states, and useful inline validation.
- Hover/pressed states must not shift layout. Use restrained transitions (about 150–200ms) and respect prefers-reduced-motion.
- Keep popovers and overlays above surrounding content; ensure they do not block intended controls or scrolling.
- Avoid hidden content, clipped labels, horizontal overflow, and sticky elements that obscure fields.

## Forms and clinical data
- Prefer compact aligned form layouts with readable labels and sufficiently large input text.
- Do not use large panels for read-only values. Keep editable fields visually distinct.
- Preserve multi-entry support where specified (e.g. vital signs and patient rights).
- Never invent patient data or imply mock data is real. Missing values display a clear dash or empty state.
- Print actions must clearly identify what will be printed and retain the requested section-level behavior.
- Keep patient identity and visit information distinct and easy to scan.

## Responsive and quality checks
- Validate desktop widths including 1440px and wider, plus 1024px, 768px, and 375px.
- At narrow widths, reflow columns instead of compressing text or creating horizontal scroll.
- Ensure sticky patient information, sidebar, Topbar, and scroll regions coexist without trapping scrolling.
- Check text contrast (4.5:1 for normal text), focus visibility, accessible names, and reduced-motion behavior.
- Build the Blazor project after changes and resolve errors before reporting completion.

## Project structure and safety
- Pages belong in Components/Pages; reusable components in Components/Shared; layout in Components/Layout.
- Keep component styles in their matching .razor.css files. Global app.css is for global tokens and base styles only.
- Update PROJECT-STRUCTURE.md when architecture changes.
- Do not modify project1 while working on project2.
- Read an existing page-specific design-system override before editing that page; page overrides may refine but must not contradict clinical safety, readability, or the project structure.


## Mandatory theme override (2026-12-04)
- The entire application uses white, black, and neutral grayscale only.
- Do not use blue, navy, cyan, green, red, purple, or any other hue in any page, component, status, focus, hover, selected state, required marker, or icon.
- Primary surfaces are white; secondary/editable surfaces may use neutral gray; text is black or accessible neutral gray; borders are neutral gray.
- Primary buttons are black with white text. Secondary buttons are white with black text and gray borders.
- Preserve readable typography and all existing workflows while applying this monochrome palette.
