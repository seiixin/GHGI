<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationSheet extends Model
{
    use HasFactory;

    protected $table = 'quantification_sheets';

    protected $fillable = [
        'group_id',
        'name',
        'slug',
        'display_order',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Parent group for this sheet.
     */
    public function group()
    {
        return $this->belongsTo(QuantificationSheetGroup::class, 'group_id');
    }
}
