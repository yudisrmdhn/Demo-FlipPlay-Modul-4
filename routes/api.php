<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\CollectionController;

// CRUD Media
Route::apiResource('media', MediaController::class)
    ->parameters(['media' => 'media']);

// Koleksi Media User
Route::get('/users/{user}/collection', [CollectionController::class, 'index']);

Route::post('/users/{user}/collection', [CollectionController::class, 'attach']);

Route::delete('/users/{user}/collection/{media}', [CollectionController::class, 'detach']);
