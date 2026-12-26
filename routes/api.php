
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\CollectionController;

// ==========================================
// PUBLIC ROUTES
// ==========================================

// Authentication
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

// Public Media
Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{media}', [MediaController::class, 'show']);


// ==========================================
// PROTECTED ROUTES
// ==========================================

Route::middleware('auth:api')->group(function () {

    // Authentication
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // User Collection
    Route::get('/my/collection', [CollectionController::class, 'index']);
    Route::post('/my/collection', [CollectionController::class, 'attach']);
    Route::delete('/my/collection/{media}', [CollectionController::class, 'detach']);


    // ======================================
    // CREATOR STUDIO
    // Khusus role creator
    // ======================================

    Route::middleware('role:creator')->prefix('creator')->group(function () {

        // Create Media
        Route::post('/media', [MediaController::class, 'store']);

        // Update Media
        Route::put('/media/{media}', [MediaController::class, 'update']);
        Route::patch('/media/{media}', [MediaController::class, 'update']);

        // Delete Media
        Route::delete('/media/{media}', [MediaController::class, 'destroy']);

    });

});
