<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DokterController;
use App\Http\Controllers\ObatController;
use App\Http\Controllers\PasienController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| AUTH (PUBLIC)
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| AUTHENTICATED USER
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/whoami', function (Request $request) {
        return response()->json([
            'user' => $request->user(),
        ]);
    });

    Route::post('/logout', [AuthController::class, 'logout']);

    /*
    |----------------------------------------
    | DOKTER & PETUGAS → BISA LIHAT OBAT
    |----------------------------------------
    */
    Route::middleware('level:petugas,dokter')->group(function () {
        Route::get('/obats', [ObatController::class, 'index']);
        Route::get('/obats/{obat}', [ObatController::class, 'show']);
    });

    /*
    |----------------------------------------
    | PETUGAS SAJA → CRUD
    |----------------------------------------
    */
    Route::middleware('level:petugas')->group(function () {
        Route::post('/obats', [ObatController::class, 'store']);
        Route::put('/obats/{obat}', [ObatController::class, 'update']);
        Route::delete('/obats/{obat}', [ObatController::class, 'destroy']);

        Route::apiResource('dokters', DokterController::class);
    });

    /*
    |----------------------------------------
    | PASIEN
    |----------------------------------------
    */
    Route::middleware('level:petugas,dokter')->group(function () {
        Route::apiResource('pasiens', PasienController::class);
    });
});
