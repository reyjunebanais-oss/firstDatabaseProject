
const express = require("express");
const db = require("./database");

const app = express();
const PORT = process.env.DB_PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// HOME ROUTE
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// REGISTER STUDENT
app.post("/students", (req, res) => {

    const { firstname, lastname, age } = req.body;

    if (
        typeof firstname !== "string" ||
        typeof lastname !== "string" ||
        !firstname.trim() ||
        !lastname.trim() ||
        !Number.isInteger(age) ||
        age <= 0
    ) {
        return res.status(400).json({
            message: "Please provide valid student information"
        });
    }

    const sql = `
        INSERT INTO registerUser (firstname, lastname, age)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [firstname.trim(), lastname.trim(), age], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to register student"
            });
        }

        res.status(201).json({
            message: "Student registered successfully!"
        });

    });

});

// START SERVER
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});