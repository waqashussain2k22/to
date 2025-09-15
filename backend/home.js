// backend/home.js
import express from "express";
import db from "./db.js";

const router = express.Router();

router.get("/counts", async (req, res) => {
  try {
    const tables = [
      "applecation",
      "deluxplots",
      "economyplots",
      "eliteplots",
      "farm_houseplots",
      "overseasplots",
      "standardplots"
    ];

    let counts = {};

    for (const table of tables) {
      const [rows] = await db.query(`SELECT COUNT(*) as count FROM ${table}`);
      counts[table] = rows[0].count;
    }

    res.json(counts);
  } catch (err) {
    console.error("Error fetching counts:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
