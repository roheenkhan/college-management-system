const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Test API
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Get all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

// Add a student
app.post("/students", (req, res) => {
  const { name, department_id, email, contact, admission_year } = req.body;
  const sql = "INSERT INTO students (name, department_id, email, contact, admission_year) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, department_id, email, contact, admission_year], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ message: "Student added successfully!", id: result.insertId });
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
