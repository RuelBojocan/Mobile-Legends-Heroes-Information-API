const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use("/Heroes", express.static("Heroes"));
app.use("/Skins", express.static("Skins"));
app.use(cors());
app.use(express.json());

// Read heroes data from the JSON file
function readData() {
  const rawData = fs.readFileSync("data.json");
  return JSON.parse(rawData).heroes;
}

// ✅ GET all heroes
app.get("/api/heroes", (req, res) => {
  const heroes = readData();
  res.json(heroes);
});

// ✅ GET one hero by name (e.g., /api/heroes/alucard)
app.get("/api/heroes/:name", (req, res) => {
  const heroes = readData();
  const heroName = req.params.name.toLowerCase();
  const hero = heroes[heroName];
  if (!hero) {
    return res.status(404).json({ message: "Hero not found" });
  }
  res.json(hero);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
