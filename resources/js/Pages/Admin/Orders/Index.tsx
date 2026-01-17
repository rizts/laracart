import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { PageProps, Order } from '@/types';

interface Props extends PageProps {
    orders: Order[];
}

export default function Index({ auth, orders }: Props) {
    const markCompleted = (orderId: number) => {
        if (!confirm('Mark this order as delivered?')) return;

        router.patch(route('admin.orders.complete', orderId));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="text-xl font-semibold">Admin - Orders</h2>}>
            <Head title="Admin Orders" />

            <div className="py-12 max-w-7xl mx-auto">
                <div className="bg-white shadow rounded">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b">
                                <th className="p-3">ID</th>
                                <th className="p-3">User</th>
                                <th className="p-3">Total</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Date</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id} className="border-b">
                                    <td className="p-3">#{order.id}</td>
                                    <td className="p-3">{order.user?.name}</td>
                                    <td className="p-3">{order.total_amount}</td>
                                    <td className="p-3">
                                        <span className={order.status === 'delivered' ? 'text-green-600' : 'text-orange-600'}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-3">{new Date(order.created_at).toLocaleString()}</td>
                                    <td className="p-3">
                                        {order.status !== 'delivered' && (
                                            <button
                                                onClick={() => markCompleted(order.id)}
                                                className="bg-green-500 text-white px-3 py-1 rounded"
                                            >
                                                Mark Delivered
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
