<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmissionTotal extends Model
{
    protected $fillable = ['municipality_id', 'scope_id', 'year', 'total_emission'];

    public function municipality(): BelongsTo
    {
        return $this->belongsTo(Municipality::class);
    }

    public function scope(): BelongsTo
    {
        return $this->belongsTo(Scope::class);
    }
}
