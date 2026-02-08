function sendBirthdayReminders() {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const sheet = ss.getSheetByName("people_db");
  const data = sheet.getDataRange().getValues();

  const today = new Date();
  const todayDay = today.getDate();
  const todayMonth = today.getMonth();
  const todayStr = Utilities.formatDate(today, CONFIG.TIMEZONE, "yyyy-MM-dd");

  for (let i = 1; i < data.length; i++) {
    const name = data[i][1];
    const dob = data[i][3]; // column D
    const lastSent = data[i][4]; // column E

    if (!(dob instanceof Date)) continue;

    const dobDay = dob.getDate();
    const dobMonth = dob.getMonth();

    // 🚨 IMPORTANT: handle lastSent as Date OR string OR empty
    let lastSentStr = "";
    if (lastSent instanceof Date) {
      lastSentStr = Utilities.formatDate(
        lastSent,
        CONFIG.TIMEZONE,
        "yyyy-MM-dd",
      );
    } else if (typeof lastSent === "string") {
      lastSentStr = lastSent;
    }

    if (
      dobDay === todayDay &&
      dobMonth === todayMonth &&
      lastSentStr !== todayStr
    ) {
      // 📧 Always notify YOU
      sendBirthdayEmail(name);

      // ✅ UPDATE "last sent" (column E = 5)
      sheet.getRange(i + 1, 5).setValue(todayStr);
    }
  }
}
