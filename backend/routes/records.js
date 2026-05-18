const router = require('express').Router();
const { startParking, getRecords, updateRecord, deleteRecord, getReport } = require('../controllers/recordController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, startParking);
router.get('/', verifyToken, getRecords);
router.get('/report', verifyToken, getReport);
router.put('/:id', verifyToken, updateRecord);
router.delete('/:id', verifyToken, deleteRecord);

module.exports = router;