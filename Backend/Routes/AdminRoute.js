const express = require("express");
const router = express.Router();
const db = require("../Config/Db"); // mysql2/promise
const verifyadmin = require("../Middleware/admin");

// Get all bookings
router.get("/bookings", verifyadmin, async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM bookings");
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

// Get all events
router.get("/events", verifyadmin, async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM events");
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

// Delete booking by ID
router.delete("/bookings/:id", verifyadmin, async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM bookings WHERE id = ?", [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Booking not found" });

    res.json({ message: "Booking deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

// Get all ratings
router.get("/ratings", verifyadmin, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM ratings");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "DB error", error: err.message });
  }
});

module.exports = router;