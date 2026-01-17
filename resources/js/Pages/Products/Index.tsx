import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { PageProps } from '@/types';

interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stock_quantity: number;
    image: string | null;
    created_at: string;
    updated_at: string;
}

interface ProductsIndexProps extends PageProps {
    products: Product[];
}

interface CartFormData {
    product_id: number;
    quantity: number;
}

export default function Index({ auth, products }: ProductsIndexProps) {
    const { data, setData, post, processing, reset } = useForm<CartFormData>({
        product_id: 0,
        quantity: 1,
    });

    const handleAddToCart = (product: Product) => {
        setData({
            product_id: product.id,
            quantity: 1,
        });
        
        post(route('cart.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
        });
    };

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Products
                    </h2>
                    <Link
                        href={route('cart.index')}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    >
                        View Cart
                    </Link>
                </div>
            }
        >
            <Head title="Products" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                <div className="h-48 bg-gray-200 flex items-center justify-center">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-gray-400 text-4xl">📦</span>
                                    )}
                                </div>
                                
                                <div className="p-4">
                                    <h3 className="font-semibold text-lg mb-2 text-gray-800">
                                        {product.name}
                                    </h3>
                                    
                                    {product.description && (
                                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                            {product.description}
                                        </p>
                                    )}
                                    
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-xl font-bold text-gray-900">
                                            {formatPrice(product.price)}
                                        </span>
                                        <span
                                            className={`text-sm px-2 py-1 rounded ${
                                                product.stock_quantity === 0
                                                    ? 'bg-red-100 text-red-800'
                                                    : product.stock_quantity <= 5
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-green-100 text-green-800'
                                            }`}
                                        >
                                            {product.stock_quantity === 0
                                                ? 'Out of Stock'
                                                : `Stock: ${product.stock_quantity}`}
                                        </span>
                                    </div>
                                    
                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        disabled={product.stock_quantity === 0 || processing}
                                        className={`w-full py-2 px-4 rounded font-medium transition-colors ${
                                            product.stock_quantity === 0
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                : 'bg-blue-500 hover:bg-blue-600 text-white'
                                        }`}
                                    >
                                        {processing ? 'Adding...' : 'Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {products.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">No products available.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
