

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
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://catering-service-2.onrender.com" // your frontend on Render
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

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});