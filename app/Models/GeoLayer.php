<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GeoLayer extends Model
{
    protected $table = 'geo_layers';

    protected $fillable = [
        'name',
        'slug',
        'sector_id',
        'description',
        'geojson',
        'color',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
