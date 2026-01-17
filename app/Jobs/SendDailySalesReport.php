<?php

namespace App\Jobs;

use App\Models\Order;
use App\Models\User;
use App\Mail\DailySalesReport;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class SendDailySalesReport implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // Get today's completed orders with items
        $orders = Order::today()
            ->completed()
            ->with('orderItems.product', 'user')
            ->get();

        // Calculate statistics
        $totalSales = $orders->sum('total_amount');
        $totalOrders = $orders->count();
        
        // Get product sales summary
        $productsSold = [];
        foreach ($orders as $order) {
            foreach ($order->orderItems as $item) {
                $productId = $item->product_id;
                if (!isset($productsSold[$productId])) {
                    $productsSold[$productId] = [
                        'product' => $item->product,
                        'quantity' => 0,
                        'revenue' => 0,
                    ];
                }
                $productsSold[$productId]['quantity'] += $item->quantity;
                $productsSold[$productId]['revenue'] += $item->subtotal;
            }
        }

        // Get admin user
        $admin = User::where('is_admin', true)->first();

        if ($admin) {
            Mail::to($admin->email)
                ->send(new DailySalesReport($orders, $totalSales, $totalOrders, $productsSold));
        }
    }
}