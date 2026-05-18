const express = require('express');
const router = express.Router();
const db = require('../config/db'); 

// =========================================================================
// 1. POST / CREATE - Kwinjiza Amakuru ya Parking (Check-In)
// =========================================================================
router.post('/', async (req, res) => {
    const { slot_id, car_id, start_time, status } = req.body;

    if (!slot_id || !car_id) {
        return res.status(400).json({ message: 'Ugomba gushyiramo slot_id na car_id!' });
    }

    try {
        // Gukoresha isaha ihura neza na MySQL DATETIME format (YYYY-MM-DD HH:MM:SS)
        const formattedStartTime = start_time ? new Date(start_time) : new Date();

        const [result] = await db.query(
            'INSERT INTO parking_records (slot_id, car_id, start_time, end_time, total_amount, status) VALUES (?, ?, ?, NULL, 0.00, ?)',
            [
                slot_id, 
                car_id, 
                formattedStartTime, 
                status || 'Active'
            ]
        );

        res.status(201).json({
            message: 'Record nshya yajyanywemo neza!',
            record_id: result.insertId
        });
    } catch (error) {
        // Ibi bizahita bikwereka ikosa nyakuri muri Terminal ya Backend!
        console.error('🔥 CRASH MURI recordRoutes POST /:', error);
        res.status(500).json({ message: 'Internal Server Error mu gucreatinga record', error: error.message });
    }
});

// =========================================================================
// 2. GET / READ ALL - Gufata Amarekordi Yose
// =========================================================================
router.get('/', async (req, res) => {
    try {
        // Query yoroshye cyane yo gufata amakuru
        const [rows] = await db.query('SELECT * FROM parking_records');
        res.status(200).json(rows);
    } catch (error) {
        // Reba hano muri Terminal hahita haza ikosa rya Database (urugero: Unknown column cyangwa Table doesn't exist)
        console.error('🔥 CRASH MURI recordRoutes GET /:', error);
        res.status(500).json({ message: 'Internal Server Error mu gufata amarekordi', error: error.message });
    }
});

// =========================================================================
// 3. GET / READ SINGLE - Gufata Record Imwe gusa ukoresheje ID
// =========================================================================
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM parking_records WHERE record_id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Iyi record ntabwo ibonetse!' });
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        console.error('🔥 CRASH MURI recordRoutes GET /:id:', error);
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
});

// =========================================================================
// 4. PUT / UPDATE - Guhindura Amakuru ya Record (Check-Out)
// =========================================================================
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { total_amount, status } = req.body;

    try {
        const [result] = await db.query(
            'UPDATE parking_records SET end_time = ?, total_amount = ?, status = ? WHERE record_id = ?',
            [new Date(), total_amount || 2000, status || 'Completed', id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Nta record nka yanditse yahindutse!' });
        }

        res.status(200).json({ message: 'Record yahindutse neza burundu!' });
    } catch (error) {
        console.error('🔥 CRASH MURI recordRoutes PUT /:id:', error);
        res.status(500).json({ message: 'Internal Server Error mu gukosora record', error: error.message });
    }
});

// =========================================================================
// 5. DELETE - Gusiba Record muri Sisitemu
// =========================================================================
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM parking_records WHERE record_id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Nta record nka yanditse ihari yo gusibwa!' });
        }

        res.status(200).json({ message: 'Record yasibwe neza!' });
    } catch (error) {
        console.error('🔥 CRASH MURI recordRoutes DELETE /:id:', error);
        res.status(500).json({ message: 'Internal Server Error mu gusiba record', error: error.message });
    }
});

module.exports = router;