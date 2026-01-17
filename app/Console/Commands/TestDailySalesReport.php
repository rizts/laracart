<?php

namespace App\Console\Commands;

use App\Jobs\SendDailySalesReport;
use Illuminate\Console\Command;

class TestDailySalesReport extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:daily-report';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test daily sales report by sending email immediately';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Dispatching daily sales report...');

        SendDailySalesReport::dispatch();

        $this->info('Daily sales report dispatched to queue!');
        $this->info('Check storage/logs/laravel.log for email logs.');
        $this->info('Make sure queue worker is running: php artisan queue:work');
    }
}
