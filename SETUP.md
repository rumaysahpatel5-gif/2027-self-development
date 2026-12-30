# Set up your own copy

You need a Claude account that can create artifacts and a Notion account connected to Claude.

## 1. Create the databases

Ask Claude: "Create these six databases in my Notion", and paste this:

```sql
-- Daily tracker (one row per day)
CREATE TABLE ("Day" TITLE, "Date" DATE,
  "Fajr" CHECKBOX, "Dhuhr" CHECKBOX, "Asr" CHECKBOX, "Maghrib" CHECKBOX, "Isha" CHECKBOX,
  "Read Quran" CHECKBOX, "Tasmi'" CHECKBOX, "Slept early" CHECKBOX, "Drank water" CHECKBOX,
  "Ate healthy" CHECKBOX, "Exercised" CHECKBOX,
  "UWorld questions" NUMBER, "Concept file pages" NUMBER, "OSCE file pages" NUMBER,
  "Anki cards" NUMBER, "Candle minutes" NUMBER)

-- To-do list
CREATE TABLE ("To-do" TITLE, "Done" CHECKBOX, "Do on" DATE,
  "Area" SELECT('Study':blue, 'Personal':orange), "Notes" RICH_TEXT)

-- Calendar
CREATE TABLE ("Event" TITLE, "When" DATE,
  "Area" SELECT('Timetable':green, 'Study':blue, 'Personal':orange),
  "Type" SELECT('Class':blue, 'Clinic':green, 'Ward round':blue, 'OR':red, 'On call':purple,
    'Shift':brown, 'Teaching':yellow, 'Exam':red, 'OSCE':purple, 'TBL':blue, 'Journal club':green, 'Presentation':yellow,
    'Meeting':pink, 'Appointment':orange, 'Social':green, 'Other':gray),
  "Location" RICH_TEXT, "Details" RICH_TEXT, "Calendar name" RICH_TEXT)

-- Study topics
CREATE TABLE ("Topic" TITLE, "Category" SELECT('Concept files':blue, 'OSCE':purple),
  "Progress" STATUS('To study':gray:to_do, 'Studying':yellow:in_progress,
    'Needs review':orange:in_progress, 'Confident':green:complete),
  "Study on" DATE)

-- Wishes
CREATE TABLE ("Wish" TITLE, "Area" SELECT('Study':pink, 'Research':purple, 'Faith':green,
    'Health':orange, 'Books':brown, 'Money':yellow, 'Growth':blue, 'Fun':red),
  "Came true" CHECKBOX, "Came true on" DATE, "First step" RICH_TEXT)

-- Project deadlines
CREATE TABLE ("What is due" TITLE, "Project" RICH_TEXT, "Deadline" DATE,
  "Status" STATUS('Not started':red:to_do, 'In progress':yellow:in_progress, 'Done':green:complete),
  "Details" RICH_TEXT, "Calendar name" RICH_TEXT, "Completed on" DATE)
```

## 2. Create one view for each

Ask Claude: "In each database, create a table view called Planner app." Sort the daily tracker's view by Date, newest first. The app reads up to 800 rows from each view, so don't add filters that hide things you want to see.

## 3. Add your IDs

Ask Claude for the data source ID and the "Planner app" view ID of each database. Near the top of the script in `index.html`, replace the placeholders in `DS` (data sources) and `VIEW` (views).

These IDs are not passwords, but keep your filled-in copy private.

## 4. Open it in Claude

Give Claude your `index.html` and ask it to make an artifact that can use:

- the Notion connector: `notion-query-data-sources`, `notion-create-pages`, `notion-update-page`, `notion-fetch`, `notion-update-data-source` and `notion-delete-pages` (for Undo and Remove)
- saved data, for your settings, the candle timer and your journal. Ask for the path `settings` to be readable and writable by the owner only, so nobody else can read your journal if you ever share the planner
- Claude with images, for Tell me, reading PDFs and replies in the journal
- the Google Drive connector with `read_file_content`, if you want to add Google Docs, Sheets or Drive links (optional)
- dictation, for the microphone

You don't need `demo.js` there. The microphone listens in Chrome and in the Claude desktop app. On a phone, use the microphone on your keyboard. The planner makes each day's row the first time you log something.

## 5. Make it yours

Press **Make it yours** at the top of the planner. You can change:

- the colours: rose, lavender, sage, ocean or peach
- your cat's name and fur
- how many points to aim for each day
- what you count, such as chapters, pages or practice minutes, and how many make 1 point
- your daily habits
- your topic lists, such as one for each course
- which tabs show, the year, and the day your week starts

When you add a habit, a counter or a topic list, the planner adds the matching column or option to your Notion. Removing one never deletes what you already saved. If you change the year, new days are added as you use them.

## The journal

It works without any setup. The help shown for hard moments points to [findahelpline.com](https://findahelpline.com), which lists free helplines by country. To show your own country's numbers, change `HELP` in `index.html`.

## For people who like code

The starting settings are in `DEFAULTS` near the top of the script in `index.html`. `THEMES` holds the colours, `GIFTS` the cat's treats and `IDEAS` the wish suggestions.
