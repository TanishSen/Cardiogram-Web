# Cardiogram

Web view of a wearable ECG monitor. It shows one session at a time: heart rate, blood pressure, RR interval and heart rate variability (RMSSD). Built for Grafest Tech-Sprint, where the project was a finalist.

**Live:** https://cardiogram-web.vercel.app

The readings are samples, not real patients. The monitor used to write to a hosted database that no longer exists, so the page now reads [`src/data/sessions.js`](src/data/sessions.js), which keeps the same fields. The heartbeat trace is drawn from the session's average rate. It is not a recording.

## Run it

You need Node 20.19 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173. `/dashboard/2` opens session 2 directly, and the arrows step through the rest.

`npm run lint` and `npm run build` are the checks that run on every pull request.

## Where things are

- `src/pages/Dashboard.jsx` picks the session from the address and lays out the page
- `src/components/` has the heartbeat trace, the pressure gauge and the reading cards
- `src/data/sessions.js` has the sample sessions

Built with React, React Router and Vite. The charts are plain SVG.

This is a student project, not a medical device.
