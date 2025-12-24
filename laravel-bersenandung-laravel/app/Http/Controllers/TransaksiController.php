<?php

namespace App\Http\Controllers;

use App\Models\Alat;
use App\Models\Transaksi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransaksiController extends Controller
{
    /**
     * Create new transaksi.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'alatId' => 'required|integer|exists:alat_musik,id',
            'durasi' => 'required|integer|min:1',
            'total_harga' => 'required|integer|min:0',
            'bukti_pembayaran' => 'nullable|string',
            'nama_penyewa' => 'nullable|string|max:255',
            'no_hp' => 'nullable|string|max:20',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 400);
        }

        try {
            $transaksi = Transaksi::create([
                'user_id' => $request->user->id,
                'alat_id' => $request->alatId,
                'durasi' => $request->durasi,
                'total_harga' => $request->total_harga,
                'bukti_pembayaran' => $request->bukti_pembayaran,
                'nama_penyewa' => $request->nama_penyewa,
                'no_hp' => $request->no_hp,
                'status' => 'pending',
            ]);

            return response()->json([
                'message' => 'Transaksi berhasil dibuat',
                'transaksi' => $transaksi
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error creating transaction'
            ], 500);
        }
    }

    /**
     * Get user's transaksi history.
     */
    public function userHistory(Request $request)
    {
        try {
            $userId = $request->user->id;
            $history = Transaksi::where('user_id', $userId)
                ->with('alat')
                ->get();

            return response()->json($history);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error fetching history'
            ], 500);
        }
    }

    /**
     * Get all transaksi (Admin only).
     */
    public function all()
    {
        try {
            $history = Transaksi::with(['alat', 'user:id,name,email'])
                ->get();

            return response()->json($history);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error fetching transactions'
            ], 500);
        }
    }

    /**
     * Update transaksi status (Admin only).
     */
    public function updateStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:pending,lunas,selesai,dibatalkan',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 400);
        }

        try {
            $transaksi = Transaksi::find($id);

            if (!$transaksi) {
                return response()->json([
                    'message' => 'Transaksi not found'
                ], 404);
            }

            $transaksi->update(['status' => $request->status]);

            return response()->json([
                'message' => 'Status updated',
                'transaksi' => $transaksi
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error updating status'
            ], 500);
        }
    }
}
