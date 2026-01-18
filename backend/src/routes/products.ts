import express, { Response } from 'express';
import Product from '../models/Product';
import { authenticate, AuthRequest } from '../middleware/auth';
import { apiLimiter, createLimiter } from '../middleware/rateLimiter';

const router = express.Router();

// @route   POST /api/products
// @desc    Create a new product
// @access  Private
router.post('/', authenticate, createLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, description, price, category } = req.body;

        // Validation
        if (!name || !description || price === undefined || !category) {
            res.status(400).json({
                success: false,
                message: 'Please provide all required fields: name, description, price, and category'
            });
            return;
        }

        // Create product
        const product = await Product.create({
            name,
            description,
            price,
            category
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error: any) {
        console.error('Create product error:', error);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: messages
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: 'Server error while creating product',
            error: error.message
        });
    }
});

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get('/', apiLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { category, search, page = 1, limit = 10 } = req.query;

        // Build query
        const query: any = {};

        if (category) {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Pagination
        const pageNum = parseInt(page as string, 10);
        const limitNum = parseInt(limit as string, 10);
        const skip = (pageNum - 1) * limitNum;

        // Execute query
        const products = await Product.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum);

        const total = await Product.countDocuments(query);

        res.status(200).json({
            success: true,
            count: products.length,
            total,
            page: pageNum,
            pages: Math.ceil(total / limitNum),
            data: products
        });
    } catch (error: any) {
        console.error('Get products error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching products',
            error: error.message
        });
    }
});

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get('/:id', apiLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404).json({
                success: false,
                message: 'Product not found'
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error: any) {
        console.error('Get product error:', error);

        // Handle invalid ObjectId
        if (error.kind === 'ObjectId') {
            res.status(404).json({
                success: false,
                message: 'Product not found'
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: 'Server error while fetching product',
            error: error.message
        });
    }
});

// @route   PUT /api/products/:id
// @desc    Update product by ID
// @access  Private
router.put('/:id', authenticate, createLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { name, description, price, category } = req.body;

        // Build update object
        const updateData: any = {};
        if (name) updateData.name = name;
        if (description) updateData.description = description;
        if (price !== undefined) updateData.price = price;
        if (category) updateData.category = category;

        // Update product
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true, // Return updated document
                runValidators: true // Run model validators
            }
        );

        if (!product) {
            res.status(404).json({
                success: false,
                message: 'Product not found'
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });
    } catch (error: any) {
        console.error('Update product error:', error);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            res.status(400).json({
                success: false,
                message: 'Validation error',
                errors: messages
            });
            return;
        }

        // Handle invalid ObjectId
        if (error.kind === 'ObjectId') {
            res.status(404).json({
                success: false,
                message: 'Product not found'
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: 'Server error while updating product',
            error: error.message
        });
    }
});

// @route   DELETE /api/products/:id
// @desc    Delete product by ID
// @access  Private
router.delete('/:id', authenticate, createLimiter, async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            res.status(404).json({
                success: false,
                message: 'Product not found'
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
            data: product
        });
    } catch (error: any) {
        console.error('Delete product error:', error);

        // Handle invalid ObjectId
        if (error.kind === 'ObjectId') {
            res.status(404).json({
                success: false,
                message: 'Product not found'
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: 'Server error while deleting product',
            error: error.message
        });
    }
});

export default router;
