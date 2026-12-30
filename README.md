# 2027 Self Development

A floral planner with a cat whose mood depends on how much you studied today. It starts set up for a medical student, and you can change it to fit your own life. It is one HTML file that runs in Claude and saves everything to Notion.

![Today page with the cat, study log and to-dos](screenshots/today.jpg)

## Make it yours

Press **Make it yours** in the planner to change the colours, your cat, your daily goal, what you count, your habits, your topic lists, the tabs, the year and the first day of the week. You don't need to touch any code.

![The Make it yours panel next to the lavender theme](screenshots/make-it-yours.jpg)

## What it does

- **Mishmish the cat** is sad at 0 points, happy when you reach your goal and over the moon at double. She earns a bow, a flower, a stethoscope and a crown over the year.
- **Study log** counts anything with a number. It starts with UWorld questions, concept file pages, OSCE file pages and Anki cards.
- **Heat map** shows the whole year of studying, like the one in Anki.
- **Study candle** melts over the time you set, with optional Pomodoro breaks.
- **Sky** shows a star for every day of the year. Each one lights up when you study or look after yourself, and your wishes for the year float above them.
- **A calendar that stays tidy.** Events show under a short name you choose, such as JC3, in a colour for each kind. Tap one to read the full details. To-dos stay on their own list, because they move.
- **Project deadlines** for your own projects. Tick one when it's done: it turns grey, then leaves the planner a week later.
- **Journal** on the Sky page, for the days that feel heavy. Write or speak, then keep the page to yourself or talk it through with Claude, which listens and encourages you. It stays in the planner's private storage, not in Notion. Claude is an AI and doesn't replace a therapist, so a button for reaching a real person is always there.
- **Habits**, starting with prayers, sleep, water and exercise.
- **Tell me** adds things for you. Press the microphone and say "Clinic every Sunday, 9 to 12, until March", and it goes on the right days. Add "call it IM on the calendar" to pick its short name. It also takes to-dos, study topics, wishes and what you studied. You can type instead, and undo everything with one tap.
- **Schedules from a PDF or a link** are read and added to your calendar. If a schedule covers several groups, it asks which one is yours.
- **My day** lists your classes, clinics or shifts by time. Tap one to see where it is and the details.
- **Keeps working when Notion doesn't answer.** Whatever you add or change is kept on your device and sent to Notion later, when it answers or when you press Refresh. A small label shows what is still waiting.
- **Evening reminder** sends one gentle phone notification when the cat is still hungry.

![The calendar with a colour for each kind of thing](screenshots/calendar.jpg)

![Tell me showing what it added to the calendar](screenshots/tell-me.jpg)

![The sky of 2027, with one flower for each month](screenshots/sky.jpg)

![The journal with moods and a page to write on](screenshots/journal.jpg)

![Study page with the candle timer and heat map](screenshots/study.jpg)

## Try it

Download the files and open `index.html` in a browser. It starts in demo mode with made-up data. What you log resets when you refresh, and Tell me adds the same example each time because Claude isn't there to read your words. Your Make it yours settings do stay in your browser.

## Use it yourself

Follow [SETUP.md](SETUP.md) to connect your own Notion, then [evening-reminder.md](evening-reminder.md) to turn on the reminder.

## How it is built

Plain HTML, CSS and JavaScript, with no framework and no build step. The cat, candle and flowers are drawn in SVG. The page reads and writes Notion through Claude's Notion connector, and reads PDFs in the browser with [PDF.js](https://mozilla.github.io/pdf.js/). Made with Claude.

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `demo.js` | Sample data for trying it outside Claude |
| `SETUP.md` | How to connect your own Notion |
| `evening-reminder.md` | The daily reminder |
