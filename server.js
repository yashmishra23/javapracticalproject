const express = require("express");
const cors = require("cors");
const path = require("path");
const mysql = require("mysql2");

const app = express();

/* ---------- MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* ---------- MYSQL CONNECTION ---------- */
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Yash@2004", // 🔴 CHANGE THIS
    database: "course_db"
});

db.connect(err => {
    if (err) {
        console.error("MySQL connection failed:", err);
        return;
    }
    console.log("Connected to MySQL Database");
});

/* ---------- FRONTEND ---------- */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* ================= COURSE CRUD APIs ================= */

/* CREATE COURSE */
app.post("/courses", (req, res) => {
    const { courseCode, courseName } = req.body;

    const sql = "INSERT INTO courses (courseCode, courseName) VALUES (?, ?)";
    db.query(sql, [courseCode, courseName], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({
            id: result.insertId,
            courseCode,
            courseName
        });
    });
});

/* READ COURSES */
app.get("/courses", (req, res) => {
    const sql = "SELECT * FROM courses";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

/* UPDATE COURSE */
app.put("/courses/:id", (req, res) => {
    const { id } = req.params;
    const { courseCode, courseName } = req.body;

    const sql = "UPDATE courses SET courseCode=?, courseName=? WHERE id=?";
    db.query(sql, [courseCode, courseName, id], err => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Course updated successfully" });
    });
});

/* DELETE COURSE */
app.delete("/courses/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM courses WHERE id=?";
    db.query(sql, [id], err => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Course deleted successfully" });
    });
});

/* ---------- SERVER ---------- */
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
