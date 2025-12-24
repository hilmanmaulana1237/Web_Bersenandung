<?php

use App\Http\Controllers\AlatController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TransaksiController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group.
|
*/

// === AUTH ROUTES (Public) ===
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// === ALAT ROUTES ===
// Public routes
Route::get('/alat', [AlatController::class, 'index']);
Route::get('/alat/{id}', [AlatController::class, 'show']);

// Protected routes (Admin only)
Route::middleware('jwt')->group(function () {
    Route::post('/alat', [AlatController::class, 'store']);
    Route::put('/alat/{id}', [AlatController::class, 'update']);
    Route::delete('/alat/{id}', [AlatController::class, 'destroy']);
});

// === TRANSAKSI ROUTES (All Protected) ===
Route::middleware('jwt')->group(function () {
    Route::post('/transaksi', [TransaksiController::class, 'store']);
    Route::get('/transaksi/history', [TransaksiController::class, 'userHistory']);
    Route::get('/transaksi/all', [TransaksiController::class, 'all']);
    Route::put('/transaksi/{id}/status', [TransaksiController::class, 'updateStatus']);
});
