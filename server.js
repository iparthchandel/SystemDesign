// server.js

const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MySQL connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // add your MySQL password
  database: "delta" // change to your DB name
});

// Test DB connection
connection.connect((err) => {
  if (err) {
    console.error("❌ Error connecting to MySQL:", err.message);
  } else {
    console.log("✅ Connected to MySQL database.");
  }
});

// Home route
app.get("/", (req, res) => {
  res.render("home"); // Renders views/home.ejs
});

// Example: Fetch all users
app.get("/users", (req, res) => {
  const q = "SELECT * FROM user";
  connection.query(q, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database query error");
    }
    res.render("users", { users: results }); // Renders views/users.ejs
  });
});

// Example: Edit user
app.get("/user/:id/edit", (req, res) => {
  const { id } = req.params;
  const q = `SELECT * FROM user WHERE id = ?`;
  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database query error");
    }
    if (result.length === 0) {
      return res.status(404).send("User not found");
    }
    res.render("edit", { user: result[0] }); // Renders views/edit.ejs
  });
});

// Start server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
