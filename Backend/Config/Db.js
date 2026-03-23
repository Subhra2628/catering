// const mysql = require("mysql2");

// create connection
// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "1234",
//   database: "catering_db"
// });
// db.connect((err) => {
//   if (err) {
//     console.log("Database connection failed:", err);
//   } else {
//     console.log("MySQL Connected");
//   }
// });

// module.exports = db.promise();

const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "catering_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Use the promise wrapper
module.exports = pool.promise();