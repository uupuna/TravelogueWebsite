const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const router = express.Router();

function signToken(user) {
    return jwt.sign(
        { sub: user._id.toString(), email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '7d'}
    );
}

function normalizeEmail(email) {
    return typeof email === 'string' ? email.trim().toLowerCase() : '';
}

router.post('/register', async (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const password = req.body?.password;

    if (!email.includes('@') || typeof password !== 'string' || password.length < 8) {
        return res.status(400).json({
            error: 'A valid email and a password of at least 8 characters are required.'});
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email is already registered.'});
        }

        const user = new User({ email, username: email });
        await User.register(user, password);

        res.status(201).json({
            token: signToken(user),
            user: { id: user._id, email: user.email }
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Email is already registered.' });
        }
        console.error(err);
        res.status(500).json({ error: 'Could not register. Please try again.' });
    }
});


router.post('/login', async (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const password = req.body?.password;

    if (!email || typeof password !== 'string' || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
    }

    try {
        const authenticate = User.authenticate();
        const { user } = await authenticate(email, password);

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials.'});
        }

        res.json({
            token: signToken(user),
            user: { id: user._id, email: user.email }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Could not log in. Pleasetry again.'});
    }
})
module.exports = router;
