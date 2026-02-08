function formatDate(dateObj) {
  return Utilities.formatDate(dateObj, CONFIG.TIMEZONE, "dd-MM");
}

function generateNextId(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return "P001";

  const lastId = sheet.getRange(lastRow, 1).getValue();
  const num = parseInt(lastId.replace("P", ""), 10) + 1;
  return "P" + num.toString().padStart(3, "0");
}
