<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@ecommerce.test',
            'password' => Hash::make('password'),
            'is_admin' => true,
        ]);

        // Create regular user for testing
        User::create([
            'name' => 'Test User',
            'email' => 'user@ecommerce.test',
            'password' => Hash::make('password'),
            'is_admin' => false,
        ]);

        // Create sample products
        $products = [
            [
                'name' => 'Laptop Gaming ROG',
                'description' => 'High-performance gaming laptop with RTX 4060',
                'price' => 15000000.00,
                'stock_quantity' => 10,
            ],
            [
                'name' => 'iPhone 15 Pro Max',
                'description' => 'Latest iPhone with A17 Pro chip',
                'price' => 20000000.00,
                'stock_quantity' => 3, // Low stock
            ],
            [
                'name' => 'Samsung Galaxy S24 Ultra',
                'description' => 'Premium Android flagship phone',
                'price' => 18000000.00,
                'stock_quantity' => 15,
            ],
            [
                'name' => 'MacBook Pro M3',
                'description' => 'Apple MacBook Pro with M3 chip',
                'price' => 25000000.00,
                'stock_quantity' => 8,
            ],
            [
                'name' => 'iPad Air',
                'description' => 'Lightweight and powerful tablet',
                'price' => 8000000.00,
                'stock_quantity' => 20,
            ],
            [
                'name' => 'Sony WH-1000XM5',
                'description' => 'Premium noise-cancelling headphones',
                'price' => 5000000.00,
                'stock_quantity' => 2, // Low stock
            ],
            [
                'name' => 'Apple Watch Series 9',
                'description' => 'Advanced health and fitness smartwatch',
                'price' => 6000000.00,
                'stock_quantity' => 12,
            ],
            [
                'name' => 'Dell XPS 15',
                'description' => 'Premium Windows laptop for professionals',
                'price' => 22000000.00,
                'stock_quantity' => 5, // Low stock
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}