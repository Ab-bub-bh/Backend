import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (CSS, JS, images) from current folder
app.use(express.static(__dirname));

// /hotel → hotel.html
app.get("/hotel", (req, res) => {
  res.sendFile(path.join(__dirname, "hotel.html"));
});

// /hotel/ → hotel.html
app.get("/hotel/", (req, res) => {
  res.sendFile(path.join(__dirname, "hotel.html"));
});

// Root → hotel.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "hotel.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});