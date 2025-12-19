<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CheckLevel
{
    public function handle(Request $request, Closure $next, ...$levels)
    {
        $user = $request->user();

        // user belum login
        if (!$user) {
            return response()->json([
                'message' => 'Unauthorized'
            ], 401);
        }

        // level tidak sesuai
        if (!in_array($user->level, $levels)) {
            return response()->json([
                'message' => 'Forbidden: akses ditolak'
            ], 403);
        }

        // ✅ WAJIB ADA
        return $next($request);
    }
}
