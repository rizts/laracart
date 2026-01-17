<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminOrderController extends Controller
{
    /**
     * Display all orders (admin)
     */
    public function index()
    {
        $orders = Order::with(['user', 'orderItems.product'])
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Mark order as processed/completed
     */
    public function complete(Order $order)
    {
        if ($order->status === 'delivered') {
            return back()->with('info', 'Order already delivered.');
        }

        $order->update([
            'status' => 'delivered'
        ]);

        return back()->with('success', 'Order marked as delivered.');
    }
}
