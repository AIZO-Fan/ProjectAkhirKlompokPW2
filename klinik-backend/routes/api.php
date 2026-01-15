<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DokterController;
use App\Http\Controllers\ObatController;
use App\Http\Controllers\PasienController;
use App\Http\Controllers\DashboardController;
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

    /*
    |----------------------------------------
    | USER INFO
    |----------------------------------------
    */
    Route::get('/whoami', function (Request $request) {
        return response()->json([
            'user' => $request->user(),
        ]);
    });

    Route::post('/logout', [AuthController::class, 'logout']);

    /*
    |----------------------------------------
    | DASHBOARD (SEMUA USER LOGIN)
    |----------------------------------------
    */
    Route::get('/dashboard', [DashboardController::class, 'index']);

    /*
    |----------------------------------------
    | OBAT
    | - READ: petugas & dokter
    | - CRUD: petugas
    |----------------------------------------
    */
    Route::middleware('level:petugas,dokter')->group(function () {
        Route::get('/obats', [ObatController::class, 'index']);
        Route::get('/obats/{obat}', [ObatController::class, 'show']);
    });

    Route::middleware('level:petugas')->group(function () {
        Route::post('/obats', [ObatController::class, 'store']);
        Route::put('/obats/{obat}', [ObatController::class, 'update']);
        Route::delete('/obats/{obat}', [ObatController::class, 'destroy']);
    });

    /*
    |----------------------------------------
    | DOKTER
    | - READ: petugas & dokter (UNTUK FORM PASIEN)
    | - CRUD: petugas
    |----------------------------------------
    */
    Route::middleware('level:petugas,dokter')->group(function () {
        Route::get('/dokters', [DokterController::class, 'index']);
        Route::get('/dokters/{dokter}', [DokterController::class, 'show']);
    });

    Route::middleware('level:petugas')->group(function () {
        Route::post('/dokters', [DokterController::class, 'store']);
        Route::put('/dokters/{dokter}', [DokterController::class, 'update']);
        Route::delete('/dokters/{dokter}', [DokterController::class, 'destroy']);
    });

    /*
    |----------------------------------------
    | PASIEN
    | - petugas & dokter
    |----------------------------------------
    */
    Route::middleware('level:petugas,dokter')->group(function () {
        Route::apiResource('pasiens', PasienController::class);
    });
});
