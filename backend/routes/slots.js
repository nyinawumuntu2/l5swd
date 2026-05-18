const router = require('express').Router();
const { createSlot, getSlots, updateSlot, deleteSlot } = require('../controllers/slotController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.post('/', verifyToken, createSlot);
router.get('/', verifyToken, getSlots);
router.put('/:id', verifyToken, updateSlot);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteSlot); // Admin gusa ni we usiba

module.exports = router;