# Patient Rail Component

## Purpose
Reusable patient side rail shared by Doctor Station and Patient Documents. Both pages render the same queue and patient profile components so their appearance and queue interactions stay consistent.

## Files
- `Components/Shared/PatientRail.razor` — shared rail composition and parameters.
- `Components/Shared/PatientRail.razor.css` — shared rail layout, using Doctor Station spacing.
- `Components/Shared/PatientDocumentsQueue.razor` — single shared queue markup and interactions.
- `Components/Shared/PatientDocumentsQueue.razor.css` — queue styles transcribed from the final queue rules in `DoctorStation.razor.css`.
- `Components/Shared/PatientProfile.razor` — shared patient profile.
- `Components/Shared/PatientQueueItem.cs` and `PatientProfileModel.cs` — shared data models.

## Parameters
- `Patients`: list of `PatientQueueItem` records displayed in the queue.
- `SelectedPatientId`: currently selected patient ID.
- `Profile`: `PatientProfileModel` for the selected patient.
- `OnPatientSelected`: callback invoked when a queue item is selected.

## Reuse
Import `project2.Components.Shared`, then use:

```razor
<PatientRail Patients="Patients"
             SelectedPatientId="SelectedPatientId"
             Profile="SelectedPatientProfile"
             OnPatientSelected="SelectPatient" />
```

Both Doctor Station and Patient Documents must use this component. Do not recreate the queue markup or queue CSS inside an individual page. The page owns its patient data and selected-patient state; the shared queue owns its collapse, sort, and Fin/Rej UI state.

## Layout parity
- Doctor Station's patient rail column is 210px.
- Queue-to-profile spacing is 9px.
- Queue dimensions, typography, row layout, selection state, footer, and Fin/Rej controls follow the final Doctor Station queue CSS rules.
