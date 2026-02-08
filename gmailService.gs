function sendBirthdayEmail(name) {
  const recipient = CONFIG.NOTIFY_EMAIL; // ALWAYS your email

  const subject = `Birthday Reminder: ${name}`;
  const body = `
Hello Gagan

Today is ${name}'s birthday
Don’t forget to wish them.

— Birthday Reminder Bot
`;

  GmailApp.sendEmail(recipient, subject, body);
}
