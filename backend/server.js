import express from "express";
import cors from "cors";
import db from "./db.js";
import plotsRouter from "./plots.js";
import homeRouter from "./home.js";

const app = express();
app.use(cors());
app.use(express.json());

// Normalize plot number function
function normalizePlotNumber(input) {
  if (!input) return null;
  // Remove hyphens and spaces, convert to uppercase
  let normalized = input.toUpperCase().replace(/[-\s]/g, '');

  // Match letters and numbers
  const match = normalized.match(/^([A-Z]+)(\d+)$/);
  if (!match) return null;

  let [_, letters, numbers] = match;

  // Pad number to 2 digits
  numbers = numbers.padStart(2, '0');

  return letters + numbers;
}

// ✅ Mount plots router
app.use("/api/plots", plotsRouter);
app.use("/api/home", homeRouter);  

// 🔍 Single plot search route with normalization
app.get("/api/plots/:plotNo", async (req, res) => {
  try {
    const plotNoRaw = req.params.plotNo;
    const plotNo = normalizePlotNumber(plotNoRaw);

    if (!plotNo) {
      return res.status(400).json({ error: "Invalid plot number format" });
    }

    const tables = [
      "deluxplots",
      "economyplots",
      "eliteplots",
      "farm_houseplots",
      "overseasplots",
      "standardplots"
    ];

    let results = [];

    for (const table of tables) {
      const [rows] = await db.query(
        `SELECT * FROM ${table} WHERE REPLACE(UPPER(plot), '-', '') = ? LIMIT 1`,
        [plotNo]
      );

      if (rows.length > 0) {
        results.push({ table, data: rows[0] });
      }
    }

    if (results.length > 0) {
      res.json(results);
    } else {
      res.status(404).json({ message: "Plot not found" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});