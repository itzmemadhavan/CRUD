const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "root123",
    database: process.env.DB_NAME || "crud",
});

// Test connection
(async () => {
    try {
        const connection = await db.getConnection();

        console.log("DB connected successfully...");

        connection.release();
    } catch (error) {
        console.error("MySQL connection failed:", error);
    }
})();

module.exports = db;