<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EmissionIndex extends Model
{
    use HasFactory;

    protected $table = 'emission_indices';

    protected $fillable = [
        'municipality_id',
        'sector_id',
        'scope_id',
        'year',
        'total_emission',
        'index_level',
        'index_score',
    ];

    protected $casts = [
        'municipality_id' => 'integer',
        'sector_id'       => 'integer',
        'scope_id'        => 'integer',
        'year'            => 'integer',
        'total_emission'  => 'float',
        'index_score'     => 'float',
    ];

    public function municipality()
    {
        return $this->belongsTo(Municipality::class);
    }

    public function sector()
    {
        return $this->belongsTo(Sector::class);
    }

    public function scope()
    {
        return $this->belongsTo(Scope::class);
    }
}
