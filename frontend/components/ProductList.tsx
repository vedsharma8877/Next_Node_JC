'use client';

import { Product } from '@/types/product';

interface ProductListProps {
    products: Product[];
    onEdit: (product: Product) => void;
    onDelete: (id: string) => void;
}

export default function ProductList({ products, onEdit, onDelete }: ProductListProps) {
    if (products.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">No products found. Create your first product!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <div
                    key={product._id}
                    className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
                >
                    <div className="p-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-gray-900 truncate">
                                {product.name}
                            </h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {product.category}
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                            {product.description}
                        </p>
                        <p className="mt-4 text-2xl font-bold text-gray-900">
                            ${product.price.toFixed(2)}
                        </p>
                        <div className="mt-4 flex space-x-2">
                            <button
                                onClick={() => onEdit(product)}
                                className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(product._id)}
                                className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
