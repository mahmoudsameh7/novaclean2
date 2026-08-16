const jsonServer = require("json-server");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults({
  static: __dirname,
  logger: true,
  noCors: false
});

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Friendly root and accidental trailing-slash redirects.
server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

server.get(/^\/(.+\.html)\/$/, (req, res) => {
  res.redirect(301, "/" + req.params[0]);
});

// JSON Server API.
server.use("/api", router);

const PORT = 5500;
server.listen(PORT, "127.0.0.1", () => {
  console.log("");
  console.log("NovaClean is running:");
  console.log(`Customer website: http://127.0.0.1:${PORT}/`);
  console.log(`Admin dashboard:  http://127.0.0.1:${PORT}/admin.html`);
  console.log(`JSON API:         http://127.0.0.1:${PORT}/api`);
  console.log("");
});
