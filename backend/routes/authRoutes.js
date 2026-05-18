const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); // TWAYINJIJEMO HANO!
const protect = require('../middleware/authMiddleware');

// ==========================================
// 1. LOGIN API (Ibika umutekano ugereranya password zahashinzwe)
// ==========================================
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // 1. Shaka umukoresha ukoresheje username gusa (ntukoreshe password mu mbonerahamwe ya SQL)
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        
        if (rows.length === 0) {
            return res.status(400).json({ message: 'Username cyangwa Password sizo!' });
        }

        const user = rows[0];

        // 2. Gereranya password yanditswe n'iyo muri database yafunzwe (Hashed password)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Username cyangwa Password sizo!' });
        }

        // 3. Niba bihuye, hita ukora Token ya JWT
        const token = jwt.sign(
            { user_id: user.user_id, username: user.username }, 
            process.env.JWT_SECRET || 'SECRET_KEY_123', 
            { expiresIn: '8h' }
        );

        return res.json({ 
            token, 
            user: { user_id: user.user_id, username: user.username } 
        });

    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
});

// ==========================================
// 2. CREATE USER / SIGNUP API (Ifunga password mbere yo kuyibika)
// ==========================================
router.post('/users/create', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        // 1. Reba niba uyu username atari asanzwe muri database
        const [existingUser] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existingUser.length > 0) {
            return res.status(400).json({ error: 'Uyu mukoresha (Username) asanzwe abaho!' });
        }

        // 2. GUFUNGA PASSWORD (Bcrypt Hashing)
        // Shira imbaraga z'isifura (Salt rounds) ku rugero rwa 10
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Injiza umuntu mushya muri database ukoresheje ya password yafunzwe (hashedPassword)
        await db.query(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)', 
            [username, email, hashedPassword]
        );
        
        res.json({ message: 'User yakozwe neza!' });
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    }
});

// ==========================================
// 3. GET USERS (Iyi yo igomba kugumaho 'protect')
// ==========================================
router.get('/users', protect, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT user_id, username, email FROM users');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;