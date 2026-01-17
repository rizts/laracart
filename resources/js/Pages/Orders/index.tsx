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

interface OrdersIndexProps extends PageProps {
    orders: Order[];
}

export default function Index({ auth, orders }: OrdersIndexProps) {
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
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    My Orders
                </h2>
            }
        >
            <Head title="My Orders" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {orders.length === 0 ? (
                        <div className="bg-white rounded-lg shadow-md p-8 text-center">
                            <div className="text-6xl mb-4">📦</div>
                            <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
                            <p className="text-gray-600 mb-4">
                                Start shopping to see your orders here!
                            </p>
                            <Link
                                href={route('products.index')}
                                className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                Browse Products
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div
                                    key={order.id}
                                    className="bg-white rounded-lg shadow-md p-6"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-semibold text-lg">
                                                Order #{order.id}
                                            </h3>
                                            <p className="text-gray-600 text-sm">
                                                {formatDate(order.created_at)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-xl text-gray-900">
                                                {formatPrice(order.total_amount)}
                                            </div>
                                            <span
                                                className={`inline-block px-3 py-1 rounded text-sm mt-1 ${getStatusColor(order.status)}`}
                                            >
                                                {order.status.charAt(0).toUpperCase() +
                                                    order.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="border-t pt-4">
                                        <h4 className="font-medium mb-3">Order Items:</h4>
                                        <div className="space-y-2">
                                            {order.order_items.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex justify-between items-center"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                                                            {item.product.image ? (
                                                                <img
                                                                    src={item.product.image}
                                                                    alt={item.product.name}
                                                                    className="w-full h-full object-cover rounded"
                                                                />
                                                            ) : (
                                                                <span className="text-gray-400 text-2xl">
                                                                    📦
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">
                                                                {item.product.name}
                                                            </p>
                                                            <p className="text-gray-600 text-sm">
                                                                {formatPrice(item.price)} × {item.quantity}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="font-medium">
                                                        {formatPrice(item.price * item.quantity)}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t">
                                        <Link
                                            href={route('orders.show', order.id)}
                                            className="text-blue-500 hover:text-blue-700"
                                        >
                                            View Details →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
