// =========================================================================
// FILE: backend/routes/parkingRoutes.js (IKOSOYE KANDI YUZUYE)
// =========================================================================

const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

// =========================================================================
// 1. GET ALL RECORDS (Kuzana amarekordi yose)
//    URL kuri Frontend: GET http://localhost:5000/api/parking/records
// =========================================================================
router.get('/records', protect, async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT record_id, car_id, slot_id, start_time, end_time, total_amount, status 
            FROM parking_records 
            ORDER BY start_time DESC
        `);
        res.json(rows);
    } catch (err) {
        console.error("🔥 IKOSA MURI GET RECORDS:", err.message);
        res.status(500).json({ error: "Internal Server Error", details: err.message });
    }
});

// =========================================================================
// 2. POST NEW RECORD (Kwinjiza imodoka nshya)
//    URL kuri Frontend: POST http://localhost:5000/api/parking/records
// =========================================================================
router.post('/records', protect, async (req, res) => {
    try {
        const { car_id, slot_id } = req.body;
        const startTime = new Date();

        const [result] = await db.query(
            'INSERT INTO parking_records (car_id, slot_id, start_time, status) VALUES (?, ?, ?, "Active")',
            [car_id, slot_id, startTime]
        );

        await db.query('UPDATE parking_slots SET status = "Occupied" WHERE slot_id = ?', [slot_id]);

        res.status(201).json({ 
            message: 'Record nshya yajyanywemo neza!', 
            recordId: result.insertId 
        });
    } catch (err) {
        console.error("🔥 IKOSA MURI POST RECORD:", err.message);
        res.status(500).json({ error: "Internal Server Error", details: err.message });
    }
});

// =========================================================================
// 3. PUT - CHECKOUT RECORD & SAVE PAYMENT (Ikosoye)
//    URL kuri Frontend: PUT http://localhost:5000/api/parking/records/:id
// =========================================================================
router.put('/records/:id', protect, async (req, res) => {
    try {
        const recordId = req.params.id;
        // Frontend izaba yoherereje amfaranga n'uburyo bwo kwishura
        const { total_amount, payment_method } = req.body; 
        const endTime = new Date();

        // 1. Shaka slot_id y'iyi record mbanze tuyimenye
        const [record] = await db.query('SELECT slot_id FROM parking_records WHERE record_id = ?', [recordId]);
        if (record.length === 0) {
            return res.status(404).json({ error: "Nta record nk'iyo yabonetse muri sisitemu!" });
        }
        const slotId = record[0].slot_id;

        // 2. Update parking record ikaba "Completed"
        await db.query(
            'UPDATE parking_records SET end_time = ?, total_amount = ?, status = "Completed" WHERE record_id = ?',
            [endTime, total_amount || 0.00, recordId]
        );

        // 3. Kwinjiza mu table ya payments (Inkingi zawe nyakuri)
        await db.query(
            'INSERT INTO payments (record_id, amount_paid, payment_time, payment_method) VALUES (?, ?, ?, ?)',
            [recordId, total_amount || 0.00, endTime, payment_method || 'Cash']
        );

        // 4. Bohoza ya parking slot isubire kugaragara nka "Available"
        await db.query('UPDATE parking_slots SET status = "Available" WHERE slot_id = ?', [slotId]);

        res.json({ message: 'Checkout n\'ikwishura byagenze neza cyane, imodoka isohotse!' });
    } catch (err) {
        console.error("🔥 IKOSA MURI PUT CHECKOUT & PAYMENT:", err.message);
        res.status(500).json({ error: "Internal Server Error", details: err.message });
    }
});
// =========================================================================
// 4. DELETE - REMOVE RECORD (Gusiba record burundu)
//    URL kuri Frontend: DELETE http://localhost:5000/api/parking/records/:id
// =========================================================================
router.delete('/records/:id', protect, async (req, res) => {
    try {
        const recordId = req.params.id;

        // 1. Shaka slot_id ngo turebe niba twakwiriye no kubohoza umwanya niba yari ihafite
        const [record] = await db.query('SELECT slot_id, status FROM parking_records WHERE record_id = ?', [recordId]);
        if (record.length === 0) {
            return res.status(404).json({ error: "Nta record nk'iyo ihari yo gusibwa!" });
        }

        const { slot_id, status } = record[0];

        // 2. Niba ugiye gusiba record y'imodoka yari ikiri muri parking ("Active"), banza ubohoze uwo mwanya
        if (status === 'Active') {
            await db.query('UPDATE parking_slots SET status = "Available" WHERE slot_id = ?', [slot_id]);
        }

        // 3. Siba record muri database
        await db.query('DELETE FROM parking_records WHERE record_id = ?', [recordId]);

        res.json({ message: 'Record yasibwe neza cyane!' });
    } catch (err) {
        console.error("🔥 IKOSA MURI DELETE RECORD:", err.message);
        res.status(500).json({ error: "Internal Server Error", details: err.message });
    }
});

module.exports = router;