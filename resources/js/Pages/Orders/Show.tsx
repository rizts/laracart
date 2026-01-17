import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';

interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stock_quantity: number;
    image: string | null;
}

interface OrderItem {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
    product: Product;
    created_at: string;
    updated_at: string;
}

interface Order {
    id: number;
    user_id: number;
    total_amount: number;
    status: 'pending' | 'completed' | 'cancelled';
    order_items: OrderItem[];
    created_at: string;
    updated_at: string;
}

interface OrderShowProps extends PageProps {
    order: Order;
}

export default function Show({ auth, order }: OrderShowProps) {
    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const formatDate = (date: string): string => {
        return new Date(date).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getStatusColor = (status: Order['status']): string => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Order Details
                    </h2>
                    <Link
                        href={route('orders.index')}
                        className="text-blue-500 hover:text-blue-700"
                    >
                        ← Back to Orders
                    </Link>
                </div>
            }
        >
            <Head title={`Order #${order.id}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="bg-gray-50 p-6 border-b">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                        Order #{order.id}
                                    </h3>
                                    <p className="text-gray-600">
                                        Placed on {formatDate(order.created_at)}
                                    </p>
                                </div>
                                <span
                                    className={`px-4 py-2 rounded font-medium ${getStatusColor(order.status)}`}
                                >
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <h4 className="font-semibold text-lg mb-4">Order Items</h4>
                            <div className="space-y-4">
                                {order.order_items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                                    >
                                        <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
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
                                            <h5 className="font-semibold text-lg">
                                                {item.product.name}
                                            </h5>
                                            <p className="text-gray-600">
                                                {formatPrice(item.price)} × {item.quantity}
                                            </p>
                                            {item.product.description && (
                                                <p className="text-gray-500 text-sm mt-1">
                                                    {item.product.description}
                                                </p>
                                            )}
                                        </div>

                                        <div className="text-right">
                                            <div className="font-bold text-lg">
                                                {formatPrice(item.price * item.quantity)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 pt-6 border-t">
                                <div className="flex justify-between text-lg mb-2">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-medium">
                                        {formatPrice(order.total_amount)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total</span>
                                    <span>{formatPrice(order.total_amount)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-6 border-t">
                            <div className="flex gap-4">
                                <Link
                                    href={route('products.index')}
                                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded text-center transition-colors"
                                >
                                    Continue Shopping
                                </Link>
                                <Link
                                    href={route('orders.index')}
                                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded text-center transition-colors"
                                >
                                    View All Orders
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
