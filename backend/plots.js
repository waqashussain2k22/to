import express from "express";
import db from "./db.js"; // mysql2 connection

const router = express.Router();

const tables = [
  "deluxplots",
  "economyplots",
  "eliteplots",
  "farm_houseplots",
  "overseasplots",
  "standardplots"
];

// ✅ Normalize plot number
function normalizePlotNumber(input) {
  if (!input) return null;
  let normalized = input.toUpperCase().replace(/[-\s]/g, '');
  const match = normalized.match(/^([A-Z]+)(\d+)$/);
  if (!match) return null;

  let [_, letters, numbers] = match;
  numbers = numbers.padStart(2, '0');
  return letters + numbers;
}

// 🔍 Search endpoint
router.get("/search/:plotNo", async (req, res) => {
  try {
    const plotNoRaw = req.params.plotNo;
    const plotNo = normalizePlotNumber(plotNoRaw);

    if (!plotNo) {
      return res.status(400).json({ error: "Invalid plot number format" });
    }

    let results = [];

    for (const table of tables) {
      const [rows] = await db.query(
        `SELECT serial_no, id, size, plot, sqft, value, location, account_no, file_no, block_name, status 
         FROM ${table} 
         WHERE REPLACE(UPPER(plot), '-', '') = ? 
         LIMIT 1`,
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
// ✅ Update plot status
router.put("/update-status", async (req, res) => {
  try {
    const { table, serial_no, status } = req.body;

    if (!table || !serial_no || !status) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const [result] = await db.query(
      `UPDATE ${table} SET status = ? WHERE serial_no = ?`,
      [status, serial_no]
    );

    if (result.affectedRows > 0) {
      res.json({ success: true, message: "Status updated successfully" });
    } else {
      res.status(404).json({ error: "Plot not found" });
    }
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Database error" });
  }
});


export default router;
