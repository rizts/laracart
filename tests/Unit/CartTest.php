<?php

use App\Models\Cart;
use App\Models\User;
use App\Models\Product;

uses(\Tests\TestCase::class);

test('cart item can be created with valid attributes', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create();

    $cartItem = Cart::factory()->create([
        'user_id' => $user->id,
        'product_id' => $product->id,
        'quantity' => 2,
    ]);

    expect($cartItem->user_id)->toBe($user->id)
        ->and($cartItem->product_id)->toBe($product->id)
        ->and($cartItem->quantity)->toBe(2);
});

test('cart item belongs to a user', function () {
    $user = User::factory()->create();
    $cartItem = Cart::factory()->for($user)->create();

    expect($cartItem->user->id)->toBe($user->id);
});

test('cart item belongs to a product', function () {
    $product = Product::factory()->create();
    $cartItem = Cart::factory()->for($product)->create();

    expect($cartItem->product->id)->toBe($product->id);
});

test('subtotal attribute calculates correctly', function () {
    $product = Product::factory()->create(['price' => 10.50]);
    $cartItem = Cart::factory()->create([
        'product_id' => $product->id,
        'quantity' => 3,
    ]);

    expect($cartItem->subtotal)->toBe(31.50); // 10.50 * 3
});

test('quantity attribute is cast to integer', function () {
    $cartItem = Cart::factory()->create([
        'quantity' => '5',
    ]);

    expect($cartItem->quantity)->toBe(5);
});