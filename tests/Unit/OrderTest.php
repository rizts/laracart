<?php

use App\Models\Order;
use App\Models\User;

uses(\Tests\TestCase::class);

test('order can be created with valid attributes', function () {
    $user = User::factory()->create();

    $order = Order::factory()->create([
        'user_id' => $user->id,
        'total_amount' => 150.75,
        'status' => 'pending',
    ]);

    expect($order->user_id)->toBe($user->id)
        ->and($order->total_amount)->toEqual(150.75)
        ->and($order->status)->toBe('pending');
});

test('order belongs to a user', function () {
    $user = User::factory()->create();
    $order = Order::factory()->for($user)->create();

    expect($order->user->id)->toBe($user->id);
});

test('order can have many order items', function () {
    $order = Order::factory()->hasOrderItems(4)->create();

    expect($order->orderItems)->toHaveCount(4);
});

test('total_amount attribute is cast to decimal', function () {
    $order = Order::factory()->create([
        'total_amount' => '123.45',
    ]);

    expect($order->total_amount)->toEqual(123.45);
});

test('today scope filters orders created today', function () {
    $todayOrder = Order::factory()->create(['created_at' => now()]);
    $yesterdayOrder = Order::factory()->create(['created_at' => now()->subDay()]);

    $todayOrders = Order::today()->get();

    expect($todayOrders->pluck('id'))->toContain($todayOrder->id);
    expect($todayOrders->pluck('id'))->not->toContain($yesterdayOrder->id);
});

test('completed scope filters completed orders', function () {
    $completedOrder = Order::factory()->create(['status' => 'completed']);
    $pendingOrder = Order::factory()->create(['status' => 'pending']);

    $completedOrders = Order::completed()->get();

    expect($completedOrders->pluck('id'))->toContain($completedOrder->id);
    expect($completedOrders->pluck('id'))->not->toContain($pendingOrder->id);
});