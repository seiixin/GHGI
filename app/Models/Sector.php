<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sector extends Model
{
    use HasFactory;

    protected $table = 'sectors';

    protected $fillable = [
        'scope_id',
        'name',
        'code',
        'color',
        'description',
    ];

    /**
     * Parent scope of this sector (Scope 1, 2, or 3).
     */
    public function scope()
    {
        return $this->belongsTo(Scope::class, 'scope_id');
    }

    /**
     * Emission entries associated with this sector.
     */
    public function emissions()
    {
        return $this->hasMany(SectorEmission::class, 'sector_id');
    }
}
