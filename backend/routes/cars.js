const router = require('express').Router();
const { registerCar, getCars, updateCar, deleteCar } = require('../controllers/carController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, registerCar);
router.get('/', verifyToken, getCars);
router.put('/:id', verifyToken, updateCar);
router.delete('/:id', verifyToken, deleteCar);

module.exports = router;