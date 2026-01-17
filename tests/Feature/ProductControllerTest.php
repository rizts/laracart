<?php

use App\Models\Product;
use App\Models\User;

test('index returns products view with products', function () {
    $user = User::factory()->create();
    $products = Product::factory(3)->create();

    $response = $this->actingAs($user)->get('/products');

    $response->assertOk();
    $response->assertInertia(function ($page) use ($products) {
        $page->component('Products/Index');
        $page->has('products', 3);
    });
});

test('show returns product view with product', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create();

    $response = $this->actingAs($user)->get("/products/{$product->id}");

    $response->assertOk();
    $response->assertInertia(function ($page) use ($product) {
        $page->component('Products/Show');
        $page->where('product.id', $product->id);
    });
});