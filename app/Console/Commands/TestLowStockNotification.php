<?php

namespace App\Console\Commands;

use App\Models\Product;
use App\Jobs\SendLowStockNotification;
use Illuminate\Console\Command;

class TestLowStockNotification extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:low-stock';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test low stock notification by sending email for all low stock products';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Checking for low stock products...');

        $lowStockProducts = Product::where('stock_quantity', '>', 0)
            ->where('stock_quantity', '<=', 5)
            ->get();

        if ($lowStockProducts->isEmpty()) {
            $this->warn('No low stock products found.');
            return;
        }

        $this->info("Found {$lowStockProducts->count()} low stock products.");

        foreach ($lowStockProducts as $product) {
            $this->line("Dispatching notification for: {$product->name} (Stock: {$product->stock_quantity})");
            SendLowStockNotification::dispatch($product);
        }

        $this->info('Low stock notifications dispatched to queue!');
        $this->info('Check storage/logs/laravel.log for email logs.');
    }
}
