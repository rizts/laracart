<?php

use App\Models\Order;
use App\Models\Cart;
use App\Models\Product;
use App\Models\User;

test('index returns orders view with user orders', function () {
    $user = User::factory()->create();
    $order = Order::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->get('/orders');

    $response->assertOk();
    $response->assertInertia(function ($page) use ($order) {
        $page->component('Orders/Index');
        $page->has('orders', 1);
        $page->where('orders.0.id', $order->id);
    });
});

test('show returns order view with specific order', function () {
    $user = User::factory()->create();
    $order = Order::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->get("/orders/{$order->id}");

    $response->assertOk();
    $response->assertInertia(function ($page) use ($order) {
        $page->component('Orders/Show');
        $page->where('order.id', $order->id);
    });
});

test('checkout creates order from cart items', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create([
        'price' => 10.00,
        'stock_quantity' => 5,
    ]);
    Cart::factory()->create([
        'user_id' => $user->id,
        'product_id' => $product->id,
        'quantity' => 2,
    ]);

    $response = $this->actingAs($user)->post('/checkout');

    $response->assertRedirect();
    $this->assertDatabaseHas('orders', [
        'user_id' => $user->id,
        'total_amount' => 20.00,
    ]);
    $this->assertDatabaseMissing('cart', [
        'user_id' => $user->id,
    ]);
});

test('checkout validates cart is not empty', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/checkout');

    $response->assertSessionHas('error', 'Your cart is empty.');
});