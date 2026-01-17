<?php

namespace App\Jobs;

use App\Models\Product;
use App\Models\User;
use App\Mail\LowStockNotification;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class SendLowStockNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public Product $product
    ) {}

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // Get admin user
        $admin = User::where('is_admin', true)->first();

        if ($admin) {
            Mail::to($admin->email)
                ->send(new LowStockNotification($this->product));
        }
    }
}