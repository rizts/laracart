<?php

use App\Models\Product;

uses(\Tests\TestCase::class);

test('product can be created with valid attributes', function () {
    $product = Product::factory()->create([
        'name' => 'Laptop',
        'description' => 'High-performance laptop',
        'price' => 999.99,
        'stock_quantity' => 10,
    ]);

    expect($product->name)->toBe('Laptop')
        ->and($product->description)->toBe('High-performance laptop')
        ->and($product->price)->toEqual(999.99)
        ->and($product->stock_quantity)->toBe(10);
});

test('isLowStock method returns true when stock is 5 or less but greater than 0', function () {
    $lowStockProduct = Product::factory()->create(['stock_quantity' => 3]);
    $normalStockProduct = Product::factory()->create(['stock_quantity' => 10]);
    $zeroStockProduct = Product::factory()->create(['stock_quantity' => 0]);

    expect($lowStockProduct->isLowStock())->toBeTrue();
    expect($normalStockProduct->isLowStock())->toBeFalse();
    expect($zeroStockProduct->isLowStock())->toBeFalse(); // Out of stock, not low stock
});

test('isOutOfStock method returns true when stock is 0 or less', function () {
    $outOfStockProduct = Product::factory()->create(['stock_quantity' => 0]);
    $inStockProduct = Product::factory()->create(['stock_quantity' => 5]);

    expect($outOfStockProduct->isOutOfStock())->toBeTrue();
    expect($inStockProduct->isOutOfStock())->toBeFalse();
});

test('product can have many cart items', function () {
    $product = Product::factory()->hasCartItems(2)->create();

    expect($product->cartItems)->toHaveCount(2);
});

test('product can have many order items', function () {
    $product = Product::factory()->hasOrderItems(3)->create();

    expect($product->orderItems)->toHaveCount(3);
});

test('price attribute is cast to decimal', function () {
    $product = Product::factory()->create([
        'price' => '123.45',
    ]);

    expect($product->price)->toEqual(123.45);
});

test('stock_quantity attribute is cast to integer', function () {
    $product = Product::factory()->create([
        'stock_quantity' => '5',
    ]);

    expect($product->stock_quantity)->toBe(5);
});