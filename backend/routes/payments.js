const router = require('express').Router();
const { processPayment, getPayments, updatePayment, deletePayment } = require('../controllers/paymentController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, processPayment);
router.get('/', verifyToken, getPayments);
router.put('/:id', verifyToken, updatePayment);
router.delete('/:id', verifyToken, deletePayment);

module.exports = router;