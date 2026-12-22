/**
 * cPanel / Phusion Passenger Startup Entrypoint for Next.js
 * Set "Application startup file" in cPanel -> Setup Node.js App to: server.js
 */
require("dotenv/config");
const http = require("node:http");
const next = require("next");

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 3000);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      handle(req, res).catch((err) => {
        console.error("[server] Unhandled request error:", err);
        res.statusCode = 500;
        res.end("Internal Server Error");
      });
    });

    server.listen(port, hostname, () => {
      console.log(
        `[mmd-server] PT Morris Megha Digital running on http://${hostname}:${port} (NODE_ENV=${process.env.NODE_ENV || "development"})`
      );
    });
  })
  .catch((err) => {
    console.error("[mmd-server] Failed to start Next.js:", err);
    process.exit(1);
  });

