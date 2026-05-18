// =========================================================================
// FILE: backend/routes/reportRoutes.js
// =========================================================================
const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

// -------------------------------------------------------------------------
// GET ALL REPORT DATA (Ihuza payments, parking_records, cars, na slots)
// URL: GET http://localhost:5000/api/reports/data
// -------------------------------------------------------------------------
router.get('/data', protect, async (req, res) => {
    try {
        const query = `
            SELECT 
                p.payment_id,
                p.amount_paid,
                p.payment_method,
                p.payment_time,
                r.record_id,
                r.start_time,
                r.end_time,
                r.car_id,
                r.slot_id
            FROM payments p
            LEFT JOIN parking_records r ON p.record_id = r.record_id
            ORDER BY p.payment_time DESC
        `;

        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        console.error("🔥 IKOSA MURI REPORT DATA QUERY:", err.message);
        res.status(500).json({ 
            error: "Gufata amakuru ya raporo byapfuye muri Database.", 
            details: err.message 
        });
    }
});

module.exports = router;