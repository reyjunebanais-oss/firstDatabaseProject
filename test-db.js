const db = require("./database");

db.getConnection((err, connection) => {
    if (err) {
        console.log("Database connection failed:");
        console.log(err.message);
        return;
    }

    console.log("Connected to TiDB Cloud!");

    connection.release();
    db.end();
});