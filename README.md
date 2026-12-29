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
- **Calendar, to-dos and habits**, starting with prayers, sleep, water and exercise.
- **Tell me your day** turns a typed or spoken brain dump into events, to-dos, study topics and wishes.
- **Evening reminder** sends one gentle phone notification when the cat is still hungry.

![The sky of 2027, with one flower for each month](screenshots/sky.jpg)

![Study page with the candle timer and heat map](screenshots/study.jpg)

## Try it

Download the files and open `index.html` in a browser. It starts in demo mode with made-up data. What you log resets when you refresh, but your Make it yours settings stay in your browser.

## Use it yourself

Follow [SETUP.md](SETUP.md) to connect your own Notion, then [evening-reminder.md](evening-reminder.md) to turn on the reminder.

## How it is built

Plain HTML, CSS and JavaScript, with no framework and no build step. The cat, candle and flowers are drawn in SVG. The page reads and writes Notion through Claude's Notion connector. Made with Claude.

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `demo.js` | Sample data for trying it outside Claude |
| `SETUP.md` | How to connect your own Notion |
| `evening-reminder.md` | The daily reminder |
