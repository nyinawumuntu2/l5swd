const express = require('express');
const router = express.Router();
const db = require('../config/db'); 

// 1. POST / CREATE A NEW SLOT
router.post('/', async (req, res) => {
    // Backend yakira status ku buryo bwa Direct bitajanditse
    const { slot_number, type, status, price_per_hour } = req.body;

    if (!slot_number) {
        return res.status(400).json({ message: 'Ugomba gushyiramo slot_number!' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO parking_slots (slot_number, type, status, price_per_hour) VALUES (?, ?, ?, ?)',
            [slot_number, type || 'Standard', status || 'Available', price_per_hour || 0.00]
        );

        res.status(201).json({
            message: 'Slot nshya yajyanywemo neza!',
            slot_id: result.insertId,
            slot_number
        });
    } catch (error) {
        console.error('Error muri slotRoutes POST /:', error.message);
        res.status(500).json({ message: 'Server Error mu gucreatinga slot', error: error.message });
    }
});

// 2. GET ALL SLOTS
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM parking_slots');
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error muri slotRoutes GET /:', error.message);
        res.status(500).json({ message: 'Internal Server Error muri Slots Route', error: error.message });
    }
});

// 3. GET SINGLE SLOT
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM parking_slots WHERE slot_id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Slot ntabwo ibonetse!' });
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        console.error('Error muri slotRoutes GET /:id:', error.message);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// 4. PUT / UPDATE SLOT STATUS
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; 
    
    try {
        const [result] = await db.query(
            'UPDATE parking_slots SET status = ? WHERE slot_id = ?', 
            [status, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Slot ntabwo ikosorwa kuko idahari!' });
        }
        
        res.status(200).json({ message: 'Slot yahindutse neza!' });
    } catch (error) {
        console.error('Error muri slotRoutes PUT /:id:', error.message);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;