# Doctor Station — Page Override

These rules refine the SOFTCON Doctor Station Master design system for the outpatient examination page.

## Layout
- Keep the global Sidebar and Topbar.
- Use three desktop columns: patient/search (200px), clinical documentation (flexible), quick tools (about 178px).
- Let the patient column stretch to the clinical column height so the patient card can remain sticky while the workspace scrolls.
- On medium screens move quick tools below the main clinical area; on small screens stack columns.
- Keep the patient banner and vital signs readable and visually distinct from editable documentation.

## Clinical documentation
- PI and PE are the first and most prominent pair of editable areas.
- Drug allergy, picture/photo notes, patient note, and doctor order form a second two-column group.
- Diagnosis remains a full-width section below the note fields.
- Textareas use a pale blue editable surface, clear focus ring, readable 14px text, and vertical resizing.
- Keep the prescription section separate from the clinical narrative.
- Never use placeholder text as the only accessible label.

## Patient column and quick tools
- Keep PatientProfile at the left using the approved 200px component width and readable 11px minimum detail text.
- Keep quick tools in a narrow right rail on wide screens with its own scroll area; move it into a responsive grid when width is limited.
- Do not let sticky panels cover fields or trap page scrolling.

## Interaction and accessibility
- Use visible hover and keyboard-focus states without shifting layout.
- Icon-only buttons require an accessible label and tooltip.
- Use semantic regions and accessible names for patient search, clinical notes, vital signs, prescription, and quick tools.
- Do not imply that placeholder controls are connected to real HIS data or actions.
- Maintain contrast and reduced-motion support.


## Mandatory monochrome palette override
- This page must use white, black, and neutral grayscale only. Remove all blue-tinted backgrounds, navy text, green status colors, and red accents.
- Use neutral gray for editable surfaces and selected states, black for emphasis and primary actions, white for the main canvas.
- Maintain readable text sizes and preserve all existing clinical controls and workflows.
