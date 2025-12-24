<?php

namespace App\Http\Controllers;

use App\Models\Alat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AlatController extends Controller
{
    /**
     * Get all alat.
     */
    public function index()
    {
        try {
            $alat = Alat::all();
            return response()->json($alat);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error fetching alat'
            ], 500);
        }
    }

    /**
     * Get single alat by ID.
     */
    public function show($id)
    {
        try {
            $alat = Alat::find($id);

            if (!$alat) {
                return response()->json([
                    'message' => 'Alat not found'
                ], 404);
            }

            return response()->json($alat);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error fetching alat'
            ], 500);
        }
    }

    /**
     * Create new alat (Admin only).
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nama' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'stok' => 'required|integer|min:0',
            'harga_per_jam' => 'required|integer|min:0',
            'deskripsi' => 'nullable|string',
            'gambar' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first()
            ], 400);
        }

        try {
            $alat = Alat::create([
                'nama' => $request->nama,
                'kategori' => $request->kategori,
                'stok' => $request->stok,
                'harga_per_jam' => $request->harga_per_jam,
                'deskripsi' => $request->deskripsi,
                'gambar' => $request->gambar,
            ]);

            return response()->json($alat, 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error creating alat'
            ], 500);
        }
    }

    /**
     * Update alat by ID (Admin only).
     */
    public function update(Request $request, $id)
    {
        try {
            $alat = Alat::find($id);

            if (!$alat) {
                return response()->json([
                    'message' => 'Alat not found'
                ], 404);
            }

            $alat->update($request->all());

            return response()->json([
                'message' => 'Alat updated',
                'alat' => $alat
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error updating alat'
            ], 500);
        }
    }

    /**
     * Delete alat by ID (Admin only).
     */
    public function destroy($id)
    {
        try {
            $alat = Alat::find($id);

            if (!$alat) {
                return response()->json([
                    'message' => 'Alat not found'
                ], 404);
            }

            $alat->delete();

            return response()->json([
                'message' => 'Alat deleted'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error deleting alat'
            ], 500);
        }
    }
}
