export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProductFormData {
    name: string;
    description: string;
    price: number;
    category: string;
}

export const categories = [
    'Electronics',
    'Clothing',
    'Food',
    'Books',
    'Home',
    'Sports',
    'Other'
] as const;

export type Category = typeof categories[number];
