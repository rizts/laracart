<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

uses(\Tests\TestCase::class);

test('user can be created with valid attributes', function () {
    $user = User::factory()->create([
        'name' => 'John Doe',
        'email' => 'john' . uniqid() . '@example.com',
        'is_admin' => false,
    ]);

    expect($user->name)->toBe('John Doe')
        ->and($user->email)->toBe($user->email)
        ->and($user->is_admin)->toBe(false);
});

test('user password is hashed when stored', function () {
    $password = 'secret_password';

    $user = User::factory()->create([
        'password' => $password,
    ]);

    expect(Hash::check($password, $user->password))->toBeTrue();
});

test('user can have many cart items', function () {
    $user = User::factory()->hasCartItems(3)->create();

    expect($user->cartItems)->toHaveCount(3);
});

test('user can have many orders', function () {
    $user = User::factory()->hasOrders(2)->create();

    expect($user->orders)->toHaveCount(2);
});

test('isAdmin method returns correct boolean value', function () {
    $adminUser = User::factory()->create(['is_admin' => true]);
    $regularUser = User::factory()->create(['is_admin' => false]);

    expect($adminUser->isAdmin())->toBeTrue();
    expect($regularUser->isAdmin())->toBeFalse();
});

test('password attribute is hidden from serialization', function () {
    $user = User::factory()->create([
        'password' => 'secret',
    ]);

    $array = $user->toArray();

    expect($array)->not->toHaveKey('password');
});