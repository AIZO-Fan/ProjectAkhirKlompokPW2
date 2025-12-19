<?php
namespace App\Http\Controllers;

use App\Models\Pasien;
use Illuminate\Http\Request;

class PasienController extends Controller
{
    public function index()
    {
        return Pasien::with('dokter')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'no_rm'               => 'required|unique:pasiens',
            'nama'                => 'required|string',
            'nik'                 => 'required|string|max:16',
            'tanggal_lahir'       => 'required|date',
            'jenis_kelamin'       => 'required|in:L,P',
            'dokter_id'           => 'required|exists:dokters,id',
            'penyakit'            => 'nullable|string',
            'tanggal_pemeriksaan' => 'required|date',
            'gol_darah'           => 'nullable|in:A,B,AB,O',
            'jaminan'             => 'nullable|in:UMUM,BPJS,ASURANSI',
            'alamat'              => 'required|string',
        ]);

        return Pasien::create($data)->load('dokter');
    }

    public function show(Pasien $pasien)
    {
        return $pasien->load('dokter');
    }

    public function update(Request $request, Pasien $pasien)
    {
        $data = $request->validate([
            'no_rm'               => 'sometimes|unique:pasiens,no_rm,' . $pasien->id,
            'nama'                => 'sometimes|string',
            'nik'                 => 'sometimes|string|max:16',
            'tanggal_lahir'       => 'sometimes|date',
            'jenis_kelamin'       => 'sometimes|in:L,P',
            'dokter_id'           => 'sometimes|exists:dokters,id',
            'penyakit'            => 'nullable|string',
            'tanggal_pemeriksaan' => 'sometimes|date',
            'gol_darah'           => 'nullable|in:A,B,AB,O',
            'jaminan'             => 'nullable|in:UMUM,BPJS,ASURANSI',
            'alamat'              => 'sometimes|string',
        ]);

        $pasien->update($data);
        return $pasien->load('dokter');
    }

    public function destroy(Pasien $pasien)
    {
        $pasien->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
