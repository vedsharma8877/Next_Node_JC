import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    category: string;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true,
            maxlength: [100, 'Product name cannot exceed 100 characters']
        },
        description: {
            type: String,
            required: [true, 'Product description is required'],
            trim: true,
            maxlength: [500, 'Description cannot exceed 500 characters']
        },
        price: {
            type: Number,
            required: [true, 'Product price is required'],
            min: [0, 'Price cannot be negative']
        },
        category: {
            type: String,
            required: [true, 'Product category is required'],
            trim: true,
            enum: {
                values: ['Electronics', 'Clothing', 'Food', 'Books', 'Home', 'Sports', 'Other'],
                message: 'Category must be one of: Electronics, Clothing, Food, Books, Home, Sports, Other'
            }
        }
    },
    {
        timestamps: true
    }
);

// Add indexes for better query performance
ProductSchema.index({ name: 1 });
ProductSchema.index({ category: 1 });

export default mongoose.model<IProduct>('Product', ProductSchema);
