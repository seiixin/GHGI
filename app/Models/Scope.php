<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Scope extends Model
{
    use HasFactory;

    protected $table = 'scopes';

    protected $fillable = [
        'name',
        'code',
        'color',
        'description',
    ];

    /**
     * Sectors that belong to this scope.
     */
    public function sectors()
    {
        return $this->hasMany(Sector::class, 'scope_id');
    }
}
