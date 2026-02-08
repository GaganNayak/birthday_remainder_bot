# 🎂 Birthday Reminder Automation (Google Apps Script)

A personal automation project built with **Google Apps Script** that helps you remember birthdays without manual tracking.
The system uses **Google Forms, Google Sheets, Gmail, and Google Calendar** to send reminders and create calendar events automatically.

---

## ✨ Features

- 📋 Add people via **Google Form**
- 🗂 Store birthday data in **Google Sheets**
- 📧 Receive **email reminders** on birthdays (sent to you)
- 📅 Automatically create **calendar events** for birthdays
- 🔁 Birthday logic ignores year (day + month based)
- 🧠 Prevents duplicate reminders using a `last sent` column
- 🆔 Auto-generated unique IDs for each person
- 🕒 Fully automated via time-based triggers

---

## 🧱 Project Architecture

```
Google Form
   ↓ (on submit)
Form Responses Sheet
   ↓
people_db (Main Database Sheet)
   ↓
Apps Script
   ├─ Daily Trigger → Email Reminder
   └─ Form Trigger → Calendar Event Creation
```

---

## 📁 File Structure

```
├── config.gs
├── utils.gs
├── formHandler.gs
├── calendarService.gs
├── gmailService.gs
├── main.gs
```

---

## 📄 File Responsibilities

### `config.gs`

Central configuration for the project.

- Stores Spreadsheet ID
- Stores your notification email
- Controls timezone and calendar selection

---

### `utils.gs`

Helper utilities used across the project.

**Responsibilities:**

- Generate auto-incremented IDs (`P001`, `P002`, ...)
- Shared helper logic

---

### `formHandler.gs`

Handles **Google Form submissions**.

**Triggered by:**
`On form submit (From spreadsheet)`

**What it does:**

- Reads form data (Name, optional Email, DOB)
- Generates a unique ID
- Appends a row to `people_db`
- Creates a birthday calendar event

---

### `calendarService.gs`

Responsible for **Google Calendar integration**.

**What it does:**

- Creates a birthday event in your calendar
- Uses a timed event for reliability
- Adds popup reminders

⚠️ Due to Google Apps Script limitations, annual recurrence via Calendar API is unreliable. The project is designed to work correctly even without native recurrence.

---

### `gmailService.gs`

Handles **email notifications**.

**Behavior:**

- Always sends birthday reminders to **your email**
- Ignores email addresses entered in the sheet (kept for future use)

---

### `main.gs`

Core logic for **daily birthday checks**.

**Triggered by:**
`Time-driven trigger (once per day)`

**What it does:**

- Loops through `people_db`
- Matches birthdays using **day + month only**
- Sends an email reminder
- Updates `last sent` to prevent duplicate emails

---

## 📊 Spreadsheet Structure (`people_db`)

| Column | Name      | Description                   |
| ------ | --------- | ----------------------------- |
| A      | id        | Auto-generated unique ID      |
| B      | name      | Person’s name                 |
| C      | email     | Optional (not used currently) |
| D      | date      | Date of birth                 |
| E      | last sent | Last reminder date            |

---

## ⚙️ Setup Instructions

### 1️⃣ Create Google Sheet

- Create a sheet with tab name `people_db`
- Add headers exactly as shown above

---

### 2️⃣ Create Google Form

Form fields (order matters):

1. Name (Short answer)
2. Email (optional)
3. Date of Birth (Date)

Link the form to the spreadsheet.

---

### 3️⃣ Add Apps Script

- Open the sheet → Extensions → Apps Script
- Add all `.gs` files
- Update `config.gs` with your values

---

### 4️⃣ Authorize Script

Run `sendBirthdayReminders()` once manually to grant permissions:

- Gmail
- Calendar
- Sheets

---

### 5️⃣ Create Triggers

#### 🔁 Daily Trigger

- Function: `sendBirthdayReminders`
- Type: Time-driven
- Frequency: Once per day (e.g., 8 AM)

#### 📝 Form Trigger

- Function: `onFormSubmit`
- Event source: From spreadsheet
- Event type: On form submit

---

## 🧠 Design Decisions

- Email reminders are **always sent to you**
- Year in DOB is ignored for birthday matching
- Calendar events are created once per person
- `last sent` prevents duplicate emails
- WhatsApp support intentionally deferred

---

## 🚀 Future Enhancements

- WhatsApp reminders (Cloud API)
- One-week-before birthday alerts
- Auto-create next year’s calendar events
- Notes / relationship tags
- Anniversary reminders
- Birthday dashboard

---

## 👤 Author

**Gagan**
Personal automation project built for reliability, simplicity, and real-life use.
