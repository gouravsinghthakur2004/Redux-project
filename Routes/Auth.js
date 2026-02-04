const express = require('express')
const router = express.Router()
const User = require('../Model/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const JWT_SECRET = 'your-secret-key-change-this-in-production'

// POST /signup - Register new user
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body

        // Validation
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required' })
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' })
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists with this email' })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create new user
        const user = new User({
            name,
            email,
            password: hashedPassword
        })

        await user.save()

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: { id: user._id, name: user.name, email: user.email }
        })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
})

// POST /signin - Login user
router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body

        // Validation
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' })
        }

        // Find user
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' })
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' })
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: { id: user._id, name: user.name, email: user.email }
        })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
})

module.exports = router
