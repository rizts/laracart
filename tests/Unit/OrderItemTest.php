<?php

use App\Models\OrderItem;
use App\Models\Order;
use App\Models\Product;

uses(\Tests\TestCase::class);

test('order item can be created with valid attributes', function () {
    $order = Order::factory()->create();
    $product = Product::factory()->create();

    $orderItem = OrderItem::factory()->create([
        'order_id' => $order->id,
        'product_id' => $product->id,
        'quantity' => 2,
        'price' => 25.99,
    ]);

    expect($orderItem->order_id)->toBe($order->id)
        ->and($orderItem->product_id)->toBe($product->id)
        ->and($orderItem->quantity)->toBe(2)
        ->and($orderItem->price)->toEqual(25.99);
});

test('order item belongs to an order', function () {
    $order = Order::factory()->create();
    $orderItem = OrderItem::factory()->for($order)->create();

    expect($orderItem->order->id)->toBe($order->id);
});

test('order item belongs to a product', function () {
    $product = Product::factory()->create();
    $orderItem = OrderItem::factory()->for($product)->create();

    expect($orderItem->product->id)->toBe($product->id);
});

test('subtotal attribute calculates correctly', function () {
    $orderItem = OrderItem::factory()->create([
        'quantity' => 3,
        'price' => 15.50,
    ]);

    expect($orderItem->subtotal)->toBe(46.50); // 15.50 * 3
});

test('quantity attribute is cast to integer', function () {
    $orderItem = OrderItem::factory()->create([
        'quantity' => '4',
    ]);

    expect($orderItem->quantity)->toBe(4);
});

test('price attribute is cast to decimal', function () {
    $orderItem = OrderItem::factory()->create([
        'price' => '99.99',
    ]);

    expect($orderItem->price)->toEqual(99.99);
});