function createBirthdayCalendarEvent(name, dob) {
  if (!(dob instanceof Date)) {
    throw new Error("DOB must be a Date object");
  }

  const calendar = CalendarApp.getCalendarById("primary");
  const currentYear = new Date().getFullYear();

  // Start time (NOT all-day)
  const startTime = new Date(
    currentYear,
    dob.getMonth(),
    dob.getDate(),
    10,
    0,
    0,
  );

  const endTime = new Date(
    currentYear,
    dob.getMonth(),
    dob.getDate(),
    11,
    0,
    0,
  );

  // Create recurrence rule FIRST
  const recurrence = CalendarApp.newRecurrence()
    .addYearlyRule()
    .until(new Date(currentYear + 50, 11, 31));

  // Create event WITH recurrence
  const event = calendar.createEventSeries(
    `${name}'s Birthday 🎂`,
    startTime,
    endTime,
    recurrence,
    {
      description: `Don't forget to wish ${name}!`,
    },
  );

  // Add reminders
  event.removeAllReminders();
  event.addPopupReminder(60); // 1 hour before
  event.addPopupReminder(0); // at start
}
