/* Demo mode. Outside Claude there is no Notion to talk to, so this fills the
   planner with made-up data that lives in memory and resets on refresh.
   Changes in "Make it yours" are kept in this browser.
   Inside Claude, window.claude exists and this file does nothing. */
if (!window.claude) {
  let nextId = 1;
  const url = () => "https://app.notion.com/p/" + (nextId++).toString(16).padStart(32, "0");
  const pad = n => String(n).padStart(2, "0");
  const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return key(d); };
  const at = (n, time) => new Date(`${ago(-n)}T${time}`).toISOString();
  const tick = yes => (yes ? "__YES__" : "__NO__");
  const HABITS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Read Quran", "Tasmi'", "Slept early", "Drank water", "Ate healthy", "Exercised"];

  const days = [];
  for (let i = 0; i < 100; i++) {
    const rest = i % 11 === 6;
    const uworld = rest ? 0 : i === 0 ? 10 : 10 + (i * 5) % 7 * 4;
    const row = {
      Day: ago(i), "date:Date:start": ago(i), "date:Date:is_datetime": 0,
      "UWorld questions": uworld || null,
      "Concept file pages": rest || i === 0 ? null : (i * 7) % 16,
      "OSCE file pages": rest || i === 0 ? null : (i * 3) % 8,
      "Anki cards": rest || i === 0 ? null : (i * 37) % 120,
      url: url(),
    };
    HABITS.forEach((h, n) => { row[h] = tick(!rest && (i * 3 + n * 5) % 6 > 1); });
    days.push(row);
  }

  const todo = (text, area, day, done) => ({ "To-do": text, Area: area, Done: tick(done), "date:Do on:start": ago(-day), "date:Do on:is_datetime": 0, url: url() });
  const event = (text, type, area, day, from, to, place = "", short = "") => ({ Event: text, "Calendar name": short, Type: type, Area: area, Location: place, "date:When:start": at(day, from), "date:When:end": at(day, to), "date:When:is_datetime": 1, url: url() });
  const topic = (text, category, progress, day) => ({ Topic: text, Category: category, Progress: progress, ...(day === undefined ? {} : { "date:Study on:start": ago(-day), "date:Study on:is_datetime": 0 }), url: url() });
  const wish = (text, area, done) => ({ Wish: text, Area: area, "Came true": tick(done), url: url() });

  const due = (text, project, day, short, done) => ({ "What is due": text, Project: project, "Calendar name": short, Status: done ? "Done" : "In progress", "date:Deadline:start": ago(-day), "date:Deadline:is_datetime": 0, ...(done ? { "date:Completed on:start": ago(1), "date:Completed on:is_datetime": 0 } : {}), url: url() });

  const data = {
    PROJECTS: [due("Finish the home page", "Portfolio website", 4, "Home page"), due("Choose the photos", "Portfolio website", -1, "Photos", true), due("Send the first draft", "Short story", 9, "Draft")],
    DAYS: days,
    TODOS: [todo("Review heart failure notes", "Study", 0), todo("Book a dentist appointment", "Personal", 0), todo("Refill water bottle", "Personal", 0, true), todo("Finish the group assignment", "Study", 2), todo("Buy a birthday gift", "Personal", 4)],
    EVENTS: [event("Clinic", "Clinic", "Timetable", 0, "09:00", "12:00", "Building B", "Clinic"), event("Small group teaching", "Teaching", "Timetable", 0, "13:30", "14:30", "Room 4", "SGT"), event("Clinic", "Clinic", "Timetable", 1, "09:00", "12:00", "Building B", "Clinic"), event("Journal club", "Journal club", "Study", 2, "14:00", "15:30", "Hall 1", "JC3"), event("OSCE practice", "OSCE", "Study", 5, "10:00", "12:00", "Skills lab", "OSCE"), event("Dinner with friends", "Social", "Personal", 6, "19:00", "21:00", "", "Dinner"), event("Block exam", "Exam", "Study", 16, "09:00", "12:00", "", "Exam")],
    TOPICS: [topic("Heart failure", "Concept files", "Studying", 1), topic("Asthma and COPD", "Concept files", "Confident"), topic("Cardiovascular exam", "OSCE", "Needs review", 3), topic("Breaking bad news", "OSCE", "To study")],
    WISHES: [wish("Read 12 books", "Books"), wish("Publish a paper", "Research"), wish("Learn to bake bread", "Fun", true), wish("Finish UWorld", "Study"), wish("Sleep before midnight", "Health"), wish("Save a little every month", "Money")],
  };

  const mcp = {
    async callTool(server, tool, input) {
      if (tool === "notion-query-data-sources") {
        return { payload: { results: data[input.data.view_url.slice(7).split("_")[0]], has_more: false } };
      }
      if (tool === "notion-create-pages") return { payload: { pages: input.pages.map(() => ({ url: url() })) } };
      if (tool === "notion-fetch") return { payload: { text: '<data-source-state>\n{"schema":{"Category":{"options":[]},"Calendar name":{"type":"text"}}}\n</data-source-state>' } };
      if (server === "Google Drive") return { payload: { text: "A sample timetable for the demo, with one clinic and one lecture." } };
      return { payload: {} };
    },
  };
  /* There is no Claude here to read what you type, so Tell me adds the same example every time. */
  const sample = {
    demo: "This is the demo, so I added an example instead of reading what you gave me. In Claude, your own words, PDF or link would go in.",
    async limits() { return {}; },
    async json() {
      return [
        { kind: "event", title: "Internal medicine clinic", guess: "IM", date: ago(0), time: "09:00", end: "12:00", area: "Timetable", type: "Clinic", place: "Building B", repeat: { days: [0, 1, 2, 3, 4], until: ago(-21) } },
        { kind: "event", title: "Lecture on heart failure", short: "HF", date: ago(-1), time: "13:00", end: "14:00", area: "Timetable", type: "Class", place: "Hall 2" },
        { kind: "todo", title: "Read one chapter", date: ago(0), area: "Study" },
      ];
    },
  };
  window.claude = { use: async name => ({ mcp, sample }[name] || null) };

  const style = document.createElement("style");
  style.textContent = '#sync,#refresh,#mic,a[href*="app.notion.com"]{display:none!important}.demo{background:#fff;border-radius:20px;padding:12px 18px;font-weight:700}';
  document.head.append(style);
  const note = document.createElement("p");
  note.className = "demo";
  note.textContent = "This is a demo with made-up data. Tap anything you like: what you log resets when you refresh. Use Make it yours to change the colours, habits and more.";
  document.querySelector(".shell").insertBefore(note, document.getElementById("msg"));
}
