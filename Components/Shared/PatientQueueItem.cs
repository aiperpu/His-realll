namespace project2.Components.Shared;

public sealed record PatientQueueItem(
    string Id,
    string QueueNo,
    string Name,
    string HN,
    string CN,
    string Gender,
    string VisitTime,
    TimeSpan RegistrationTime,
    string Status);
