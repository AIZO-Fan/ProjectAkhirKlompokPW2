<?php

namespace App\Http\Controllers;

use App\Models\Dokter;
use App\Models\Pasien;
use App\Models\Obat;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'dokter' => Dokter::count(),
            'pasien' => Pasien::count(),
            'stok_obat' => Obat::sum('stok'),

            'aktivitas' => Pasien::latest()
                ->take(5)
                ->get()
                ->map(function ($pasien) {
                    return "Pasien {$pasien->nama} terdaftar";
                }),
        ]);
    }
}
