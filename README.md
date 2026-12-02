# BrightPath ATS

A small, fake applicant tracking system. It exists so you can try the
[Cronofy setup plugin](https://github.com/cronofy/claude-plugin) against something that looks
like a real product, without needing a codebase of your own.

Nothing here is a real Cronofy product. It's a stand-in for a customer's application.

## Try it

```bash
git clone https://github.com/cronofy/brightpath-ats
cd brightpath-ats
npm install
```

Then start Claude Code in this folder and say **set up Cronofy**.

Full instructions, including getting a sandbox:
[TESTING.md](https://github.com/cronofy/claude-plugin/blob/main/TESTING.md)

## Run it

```bash
npm start
```

```bash
curl localhost:3000/api/companies/cmp_8841/candidates
```

```bash
curl -X POST localhost:3000/api/candidates/cnd_5501/advance
```

## The model

- **Company** – one of our customers, a hiring company. Has a time zone and locale.
- **User** – someone at that company: `recruiter`, `interviewer` or `hiring_manager`.
- **Candidate** – someone being hired, at a `stage`.
- **Stage** – `phone_screen`, `technical_interview`, `final_panel`. Each has a duration and the
  panel roles it needs.

| Path | What it holds |
|---|---|
| `src/server.js` | Express app and error handling |
| `src/store.js` | In-memory stand-in for the database |
| `src/routes/candidates.js` | Candidate endpoints, including stage advancement |

## The problem to solve

When a candidate advances to a stage that needs an interview,
`POST /api/candidates/:id/advance` returns `scheduling: "manual"`. Today a recruiter takes it from
there and arranges the time over email. Finding a slot across a panel's calendars is the slow part,
and rescheduling is worse.

That gap is at `src/routes/candidates.js:49`. The plugin starts with a booking demo that doesn't
touch this code, then shows you what building it in here would take, and helps with that if you
ask.
