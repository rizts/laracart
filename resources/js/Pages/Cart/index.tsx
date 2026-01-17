import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';

interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stock_quantity: number;
    image: string | null;
}

interface CartItem {
    id: number;
    user_id: number;
    product_id: number;
    quantity: number;
    product: Product;
    created_at: string;
    updated_at: string;
}

interface CartIndexProps extends PageProps {
    cartItems: CartItem[];
    total: number;
}

export default function Index({ auth, cartItems, total }: CartIndexProps) {
    const { delete: destroy, processing } = useForm({});

    const handleUpdateQuantity = (cartItem: CartItem, quantity: number): void => {
        if (quantity < 1) return;
        
        router.patch(
            route('cart.update', cartItem.id),
            { quantity },
            { preserveScroll: true }
        );
    };

    const handleRemoveItem = (cartItem: CartItem): void => {
        if (confirm('Are you sure you want to remove this item?')) {
            destroy(route('cart.destroy', cartItem.id), {
                preserveScroll: true,
            });
        }
    };

    const handleCheckout = (): void => {
        router.post(route('checkout'));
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
                        Shopping Cart
                    </h2>
                    <Link
                        href={route('products.index')}
                        className="text-blue-500 hover:text-blue-700"
                    >
                        Continue Shopping
                    </Link>
                </div>
            }
        >
            <Head title="Shopping Cart" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {cartItems.length === 0 ? (
                        <div className="bg-white rounded-lg shadow-md p-8 text-center">
                            <div className="text-6xl mb-4">🛒</div>
                            <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                            <p className="text-gray-600 mb-4">
                                Add some products to get started!
                            </p>
                            <Link
                                href={route('products.index')}
                                className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                Browse Products
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-4">
                                {cartItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4"
                                    >
                                        <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                                            {item.product.image ? (
                                                <img
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover rounded"
                                                />
                                            ) : (
                                                <span className="text-gray-400 text-3xl">📦</span>
                                            )}
                                        </div>

                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-lg mb-1">
                                                {item.product.name}
                                            </h3>
                                            <p className="text-gray-600 text-sm mb-2">
                                                {formatPrice(item.product.price)} per unit
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        handleUpdateQuantity(item, item.quantity - 1)
                                                    }
                                                    disabled={item.quantity <= 1}
                                                    className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50"
                                                >
                                                    -
                                                </button>
                                                <span className="w-12 text-center font-medium">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        handleUpdateQuantity(item, item.quantity + 1)
                                                    }
                                                    disabled={
                                                        item.quantity >= item.product.stock_quantity
                                                    }
                                                    className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50"
                                                >
                                                    +
                                                </button>
                                                <span className="text-sm text-gray-500 ml-2">
                                                    (Max: {item.product.stock_quantity})
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className="font-bold text-lg mb-2">
                                                {formatPrice(item.quantity * item.product.price)}
                                            </div>
                                            <button
                                                onClick={() => handleRemoveItem(item)}
                                                disabled={processing}
                                                className="text-red-500 hover:text-red-700 text-sm"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                                    <h3 className="font-semibold text-xl mb-4">Order Summary</h3>
                                    
                                    <div className="space-y-2 mb-4">
                                        <div className="flex justify-between">
                                            <span>Items ({cartItems.length})</span>
                                            <span>{formatPrice(total)}</span>
                                        </div>
                                    </div>

                                    <div className="border-t pt-4 mb-4">
                                        <div className="flex justify-between font-bold text-lg">
                                            <span>Total</span>
                                            <span>{formatPrice(total)}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleCheckout}
                                        disabled={processing}
                                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded transition-colors"
                                    >
                                        {processing ? 'Processing...' : 'Proceed to Checkout'}
                                    </button>

                                    <Link
                                        href={route('products.index')}
                                        className="block text-center text-blue-500 hover:text-blue-700 mt-4"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
