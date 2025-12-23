const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

/* GET all students */
app.get("/api/students", (req, res) => {
  const sql = "SELECT * FROM students";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

/* ADD student */
app.post("/api/students", (req, res) => {
  const { name, email, mobile } = req.body;
  const sql = "INSERT INTO students (name, email, mobile) VALUES (?, ?, ?)";
  db.query(sql, [name, email, mobile], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Student added successfully" });
  });
});

/* DELETE student */
app.delete("/api/students/:id", (req, res) => {
  const sql = "DELETE FROM students WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Student deleted successfully" });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
