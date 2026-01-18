import express, { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { authLimiter } from '../middleware/rateLimiter';

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', authLimiter, async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, password } = req.body;

        // Validation
        if (!username || !password) {
            res.status(400).json({
                success: false,
                message: 'Please provide both username and password'
            });
            return;
        }

        if (password.length < 6) {
            res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters'
            });
            return;
        }

        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            res.status(400).json({
                success: false,
                message: 'Username already exists'
            });
            return;
        }

        // Create new user
        const user = await User.create({ username, password });

        // Generate JWT token
        const jwtSecret = process.env.JWT_SECRET || 'your_super_secret_jwt_key';
        const jwtExpire = process.env.JWT_EXPIRE || '7d';

        const token = jwt.sign(
            { id: user._id.toString(), username: user.username },
            jwtSecret,
            { expiresIn: jwtExpire } as jwt.SignOptions
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (error: any) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration',
            error: error.message
        });
    }
});

// @route   POST /api/auth/login
// @desc    Login user and return JWT token
// @access  Public
router.post('/login', authLimiter, async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, password } = req.body;

        // Validation
        if (!username || !password) {
            res.status(400).json({
                success: false,
                message: 'Please provide both username and password'
            });
            return;
        }

        // Find user and include password field
        const user = await User.findOne({ username }).select('+password');
        if (!user) {
            res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
            return;
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
            return;
        }

        // Generate JWT token
        const jwtSecret = process.env.JWT_SECRET || 'your_super_secret_jwt_key';
        const jwtExpire = process.env.JWT_EXPIRE || '7d';

        const token = jwt.sign(
            { id: user._id.toString(), username: user.username },
            jwtSecret,
            { expiresIn: jwtExpire } as jwt.SignOptions
        );

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (error: any) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login',
            error: error.message
        });
    }
});

export default router;
