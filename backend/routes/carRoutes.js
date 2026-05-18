const express = require('express');
const router = express.Router();
const db = require('../config/db');
const protect = require('../middleware/authMiddleware');

// ==========================================
// 1. READ ALL CARS (Get entire registry)
// ==========================================
router.get('/', protect, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM cars ORDER BY car_id DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 2. READ SINGLE CAR BY ID (Optional but useful)
// ==========================================
router.get('/:id', protect, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM cars WHERE car_id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Car not found!' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 3. CREATE A NEW CAR
// ==========================================
router.post('/create', protect, async (req, res) => {
    const { plate_number, model, owner_name, owner_contact } = req.body;
    try {
        await db.query(
            'INSERT INTO cars (plate_number, model, owner_name, owner_contact) VALUES (?, ?, ?, ?)', 
            [plate_number, model, owner_name, owner_contact]
        );
        res.json({ message: 'Car registered successfully!' });
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
});

// ==========================================
// 4. UPDATE CAR DETAILS BY ID
// ==========================================
router.put('/update/:id', protect, async (req, res) => {
    const { plate_number, model, owner_name, owner_contact } = req.body;
    try {
        const [result] = await db.query(
            'UPDATE cars SET plate_number = ?, model = ?, owner_name = ?, owner_contact = ? WHERE car_id = ?', 
            [plate_number, model, owner_name, owner_contact, req.params.id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Car not found or no changes made!' });
        }
        
        res.json({ message: 'Car details updated successfully!' });
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
});

// ==========================================
// 5. DELETE A CAR BY ID
// ==========================================
router.delete('/delete/:id', protect, async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM cars WHERE car_id = ?', [req.params.id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Car not found!' });
        }
        
        res.json({ message: 'Car deleted successfully!' });
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
});

module.exports = router;