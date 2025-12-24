<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transaksi extends Model
{
    /**
     * The table associated with the model.
     */
    protected $table = 'transaksi';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'user_id',
        'alat_id',
        'durasi',
        'total_harga',
        'bukti_pembayaran',
        'status',
        'nama_penyewa',
        'no_hp',
    ];

    /**
     * Get the user that owns this transaksi.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the alat for this transaksi.
     */
    public function alat(): BelongsTo
    {
        return $this->belongsTo(Alat::class, 'alat_id');
    }
}
