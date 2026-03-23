const express = require("express");
const router = express.Router();
const db = require("../Config/Db");
const jwt = require("jsonwebtoken");

console.log("AdminRoute loaded");

// router.post("/login", (req, res) => {
//   try {
//     console.log("[LOGIN HIT]", req.body);

//     const { name, password } = req.body;
//     console.log("Name:", name, "Password:", password);

//     if (!name || !password) {
//        console.log("Missing fields");
//       return res.status(400).json({ message: "All fields required" });
//     }

//     const sql = "SELECT * FROM super_admin WHERE name = ? AND password = ?";

//     db.query(sql, [name, password], (err, result) => {
//       console.log("DB query callback fired");
//       if (err) {
//         console.log("[DB ERROR]", err);
//         return res.status(500).json({ message: "DB error", err });
//       }
//  console.log("DB result:", result);
//       if (result.length > 0) {
//         const admin = result[0];

//         // Create JWT token
//         const token = jwt.sign(
//           { id: admin.id, name: admin.name },
//           "secretkey",
//           { expiresIn: "1h" }
//         );
//  console.log("Login success, sending token");
//         // ✅ Always return JSON here
//         return res.json({ message: "Login successful", token });
//       } else {
//         // Invalid credentials
//           console.log("Invalid credentials");
//         return res.status(401).json({ message: "Invalid credentials" });
//       }
//     });
//   } catch (err) {
//     console.log("[LOGIN ERROR]", err);
//     return res.status(500).json({ message: "Server error", err });
//   }
// });
router.post("/login", async (req, res) => {
  try {
    console.log("[LOGIN HIT]", req.body);

    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const sql = "SELECT * FROM super_admin WHERE name = ? AND password = ?";

    //  use await
    const [result] = await db.query(sql, [name, password]);

    console.log("DB result:", result);

    if (result.length > 0) {
      const admin = result[0];

      const token = jwt.sign(
        { id: admin.id, name: admin.name },
        "secretkey",
        { expiresIn: "1h" }
      );

      return res.json({ message: "Login successful", token });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }

  } catch (err) {
    console.log("[LOGIN ERROR]", err);
    return res.status(500).json({ message: "Server error" });
  }
});
// Test route
router.get("/test", (req, res) => {
  res.send("Admin route working");
});

module.exports = router;