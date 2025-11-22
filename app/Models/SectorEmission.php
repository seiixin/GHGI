<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SectorEmission extends Model
{
    use HasFactory;

    protected $table = 'sector_emissions';

    protected $fillable = [
        'municipality_id',
        'sector_id',
        'year',
        'emission',
    ];

    protected $casts = [
        'year' => 'integer',
        'emission' => 'decimal:2',
    ];

    public function municipality()
    {
        return $this->belongsTo(Municipality::class, 'municipality_id');
    }

    public function sector()
    {
        return $this->belongsTo(Sector::class, 'sector_id');
    }
}
