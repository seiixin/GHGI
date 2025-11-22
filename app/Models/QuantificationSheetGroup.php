<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationSheetGroup extends Model
{
    use HasFactory;

    protected $table = 'quantification_sheet_groups';

    protected $fillable = [
        'name',
        'slug',
        'display_order',
    ];

    /**
     * Sheets / tabs that belong to this group (e.g., Input & Activity, Results, Supporting).
     */
    public function sheets()
    {
        return $this->hasMany(QuantificationSheet::class, 'group_id');
    }
}
