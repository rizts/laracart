<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Order;

class OrderFactory extends Factory
{
    protected $model = Order::class;

    public function definition(): array
    {
        return [
            'user_id' => \App\Models\User::factory(),
            'total_amount' => fake()->randomFloat(2, 10, 10000),
            'status' => fake()->randomElement(['pending', 'completed', 'cancelled']),
        ];
    }
}