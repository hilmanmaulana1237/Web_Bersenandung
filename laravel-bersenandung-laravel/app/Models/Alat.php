<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Alat extends Model
{
    /**
     * The table associated with the model.
     */
    protected $table = 'alat_musik';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'nama',
        'kategori',
        'stok',
        'harga_per_jam',
        'gambar',
        'deskripsi',
    ];

    /**
     * Get the transaksi for this alat.
     */
    public function transaksi(): HasMany
    {
        return $this->hasMany(Transaksi::class, 'alat_id');
    }
}
