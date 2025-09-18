import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// __dirname workaround for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve React static files
app.use(express.static(path.join(__dirname, "./dist"))); // or "client/build"

// API example
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello!" });
});

// Workaround catch-all route using regex
app.get(/^\/(?!api).*$/, (req, res) => {
  // send React's index.html
  res.sendFile(path.join(__dirname, "./dist", "index.html"));
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
