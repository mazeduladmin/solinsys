/**
 * Production entry point for shared hosting (Spaceship / cPanel "Setup Node.js
 * App", which runs the app with Passenger and expects a startup file).
 *
 * Passenger hands the app a port through `PORT`; everything else behaves like
 * `next start`. Keep this file plain CommonJS — it is NOT compiled by Next.
 *
 * Local use: `npm start` (production) or `npm run dev` (next dev).
 */

// Default to production so a bare `node server.js` never launches the dev
// server. Must be set before `next` is required.
if (!process.env.NODE_ENV) process.env.NODE_ENV = "production";

const { createServer } = require("http");
const next = require("next");

const dev = process.env.NODE_ENV === "development";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, () => {
      console.log(
        `> Ready on http://localhost:${port} (${dev ? "development" : "production"})`,
      );
    });
  })
  .catch((err) => {
    console.error("Failed to start Next.js:", err);
    process.exit(1);
  });
