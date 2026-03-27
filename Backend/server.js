

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./Config/Db");
const eventroute = require("./Routes/EventsRoute");
const Booking = require("./Routes/BookingRoute");
const Members = require("./Routes/MemberRoute");
const adminroutes = require("./Adminlogin/adminroutes");
const adminActions = require("./Routes/AdminRoute");
const Otps = require("./OTP/otp");
const rates = require("./Routes/rating.js");
const path = require("path");

const app = express();

//  Parse JSON & URL-encoded bodies
app.use(express.json());
async function showTables() {
  try {
    const [tables] = await db.query("SHOW TABLES");
    console.log("Tables in DB:", tables);
  } catch (err) {
    console.error("DB Error:", err);
  }
}

showTables();
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://catering-project-tau.vercel.app",
    "https://catering-service-2.onrender.com",
    "https://catering-project-git-master-subhradips-projects-f5cbf0de.vercel.app",
    "https://catering-project-ahyxwjdey-subhradips-projects-f5cbf0de.vercel.app"
  ],
  credentials: true
}));
//  CORS setup
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//     credentials: true,
//   })
// );
// app.options("/*", (req, res) => {
//   res.sendStatus(200);
// });
// ✅ Serve images
app.use("/images", express.static(path.join(__dirname, "Images")));

// ✅ Logging middleware
app.use((req, res, next) => {
  console.log(`\n[API HIT] ${req.method} ${req.originalUrl}`);
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  next();
});
async function testDB() {
  try {
    const [tables] = await db.query("SHOW TABLES");
    console.log("Tables in DB:", tables.map(t => Object.values(t)[0]));
  } catch (err) {
    console.error("DB Error:", err);
  }
}
testDB();

// Make `db` available to routes
app.locals.db = db;
// ✅ API routes
app.use("/api/admin", adminroutes);
app.use("/api/events", eventroute);
app.use("/api/bookings", Booking);
app.use("/api/members", Members);
app.use("/api/otp", Otps);
app.use("/api/rating", rates);
app.use("/api/admin/manage", adminActions);
app.get("/", (req, res) => {
  res.send("Catering API Running...");
});


// async function testDB() {
//   try {
//     const [dbName] = await db.query("SELECT DATABASE() AS db");
//     console.log("Connected to database:", dbName[0].db);

//     const [tables] = await db.query("SHOW TABLES");
//     console.log("Tables in DB:", tables);
//   } catch (err) {
//     console.error("DB Error:", err);
//   }
// }

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});