# Patient Work Pages

## Route structure

| Page | Route | Razor page |
|---|---|---|
| Doctor Station | `/doctor-station` | `DoctorStation.razor` |
| Patient Documents | `/patient-documents` | `PatientDocumentsPage.razor` |
| Chemotherapy | `/chemo` | `ChemoPage.razor` |
| Assessment | `/assessment` | `AssessmentPage.razor` |
| Patient Follow-up | `/follow-up` | `FollowUpPage.razor` |

## Shared components

- `Shared/PatientRail.razor` is the reusable patient queue and profile rail.
- `Shared/PatientWorkPage.razor` is the common shell for Chemotherapy, Assessment, and Patient Follow-up. Each route remains a separate Razor Page; the shared component only avoids duplicating the common sidebar, topbar, navigation, patient rail, and workspace layout.
- `Shared/PatientWorkPage.razor.css` contains styles for the shared page shell.

## Navigation

The page navigation uses normal links to the routes above. It does not switch page content through local tab state inside `DoctorStation.razor`.

## Notes

The three newly separated work pages provide independent routes and share the common patient rail. The Chemotherapy route renders its dedicated `Shared/ChemoWorkspace.razor` component with isolated styles in `Shared/ChemoWorkspace.razor.css`. The chemotherapy workspace preserves the source screenshot's control groups: patient measurements/labs, document and protocol details, order editor, order status columns, medication toolbar/table, and payment totals. Assessment and Follow-up remain separate routes with their own workspace content to be implemented independently.
