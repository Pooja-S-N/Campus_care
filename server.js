const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static('./')); 

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'system', // Change this to your MySQL password
    database: 'campus_care_db'
});

db.connect(err => {
    if (err) console.error("Database Error:", err.message);
    else console.log("Connected to MySQL!");
});

app.post('/add-ticket', (req, res) => {
    const { title, description, category, student_email, priority, status } = req.body;

    // Logic: Auto-insert user if they don't exist (ensures Foreign Key doesn't fail)
    const userSql = "INSERT IGNORE INTO users (name, email) VALUES (?, ?)";
    const tempName = student_email.split('@')[0];

    db.query(userSql, [tempName, student_email], (userErr) => {
        if (userErr) return res.status(500).send("User sync failed");

        const ticketSql = "INSERT INTO tickets (title, description, category, student_email, priority, status) VALUES (?, ?, ?, ?, ?, ?)";
        db.query(ticketSql, [title, description, category, student_email, priority, status], (err) => {
            if (err) return res.status(500).send(err.message);
            res.status(200).send("Ticket Saved Successfully");
        });
    });
});

app.listen(3000, () => console.log("Server at http://localhost:3000"));