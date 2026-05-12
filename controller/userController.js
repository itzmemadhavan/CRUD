const db = require("../db");

const getAllUsers = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = "" } = req.query;

        const pageNum = Number(page);
        const limitNum = Number(limit);
        const offset = (pageNum - 1) * limitNum;

        let params = [];
        let query = "SELECT * FROM users";
        let countQuery = "SELECT COUNT(*) as total FROM users";

        // SEARCH FIX
        if (search) {
            query += " WHERE name LIKE ? OR email LIKE ?";
            countQuery += " WHERE name LIKE ? OR email LIKE ?";
            params.push(`%${search}%`, `%${search}%`);
        }

        query += " LIMIT ? OFFSET ?";
        params.push(limitNum, offset);

        const [users] = await db.query(query, params);
        const [count] = await db.query(countQuery, search ? [`%${search}%`, `%${search}%`] : []);

        res.json({
            users,
            totalPages: Math.ceil(count[0].total / limitNum)
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getAllUsers };