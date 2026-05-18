const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

// -------------------------------------------------------------------------
// 1. GET ALL PAYMENTS
//    URL: GET http://localhost:5000/api/payments
// -------------------------------------------------------------------------
router.get('/', protect, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM payments ORDER BY payment_time DESC');
        res.json(rows);
    } catch (err) {
        console.error("🔥 IKOSA MURI GET PAYMENTS:", err.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// -------------------------------------------------------------------------
// 2. GET REPORT SUMMARY (Iyi ni yo React iri kwaka ikabura - 404)
//    URL: GET http://localhost:5000/api/payments/report/summary
// -------------------------------------------------------------------------
router.get('/report/summary', protect, async (req, res) => {
    try {
        const [totalRevenue] = await db.query('SELECT SUM(amount_paid) AS total_earned FROM payments');
        const [totalCount] = await db.query('SELECT COUNT(payment_id) AS total_sales FROM payments');
        const [todayRevenue] = await db.query('SELECT SUM(amount_paid) AS today_earned FROM payments WHERE DATE(payment_time) = CURDATE()');

        res.json({
            total_earned: totalRevenue[0].total_earned || 0,
            total_sales: totalCount[0].total_sales || 0,
            today_earned: todayRevenue[0].today_earned || 0
        });
    } catch (err) {
        console.error("🔥 IKOSA MURI GET SUMMARY REPORT:", err.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;