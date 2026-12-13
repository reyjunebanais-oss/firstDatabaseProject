require("dotenv").config();

const mysql = require("mysql2");

// Create database connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),

    ssl: {
       minVersion: "TLSv1.2"
    },

    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
});

// Export database connection
module.exports = db;