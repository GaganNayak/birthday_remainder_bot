function onFormSubmit(e) {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const sheet = ss.getSheetByName("YOUR_SHEET_NAME");

  if (!sheet) {
    throw new Error("people_db sheet not found");
  }

  // Form Responses order:
  // [Timestamp, Name, Email (optional), Date of Birth]
  const name = e.values[1];
  const email = e.values[2] || ""; // kept for future use
  const dob = new Date(e.values[3]);

  if (!name || !(dob instanceof Date)) {
    throw new Error("Invalid form data");
  }

  const id = generateNextId(sheet);

  // Append to people_db
  sheet.appendRow([
    id,
    name,
    email,
    dob,
    "", // last sent
  ]);

  // 🔁 Create yearly recurring calendar event
  createBirthdayCalendarEvent(name, dob);
}
