<?php

use App\Models\Cart;
use App\Models\Product;
use App\Models\User;

test('index returns cart view with cart items and total', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['price' => 10.00]);
    $cartItem = Cart::factory()->create([
        'user_id' => $user->id,
        'product_id' => $product->id,
        'quantity' => 2,
    ]);

    $response = $this->actingAs($user)->get('/cart');

    $response->assertOk();
    $response->assertInertia(function ($page) use ($cartItem) {
        $page->component('Cart/Index');
        $page->has('cartItems', 1);
        $page->where('total', 20.00); // 2 * 10.00
    });
});

test('store adds product to cart', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock_quantity' => 10]);

    $response = $this->actingAs($user)
        ->post('/cart', [
            'product_id' => $product->id,
            'quantity' => 2,
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('cart', [
        'user_id' => $user->id,
        'product_id' => $product->id,
        'quantity' => 2,
    ]);
});

test('store validates required fields', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)
        ->post('/cart', []);

    $response->assertSessionHasErrors(['product_id', 'quantity']);
});

test('store checks stock availability', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock_quantity' => 1]);

    $response = $this->actingAs($user)
        ->post('/cart', [
            'product_id' => $product->id,
            'quantity' => 5, // More than available stock
        ]);

    $response->assertSessionHas('error');
    $this->assertDatabaseMissing('cart', [
        'user_id' => $user->id,
        'product_id' => $product->id,
    ]);
});

test('update modifies cart item quantity', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock_quantity' => 10]);
    $cartItem = Cart::factory()->create([
        'user_id' => $user->id,
        'product_id' => $product->id,
        'quantity' => 2,
    ]);

    $response = $this->actingAs($user)
        ->put("/cart/{$cartItem->id}", [
            'quantity' => 5,
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('cart', [
        'id' => $cartItem->id,
        'quantity' => 5,
    ]);
});

test('destroy removes item from cart', function () {
    $user = User::factory()->create();
    $cartItem = Cart::factory()->create([
        'user_id' => $user->id,
    ]);

    $response = $this->actingAs($user)
        ->delete("/cart/{$cartItem->id}");

    $response->assertRedirect();
    $this->assertDatabaseMissing('cart', [
        'id' => $cartItem->id,
    ]);
});