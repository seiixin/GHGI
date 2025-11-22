<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationSheetRow extends Model
{
    use HasFactory;

    protected $table = 'quantification_sheet_rows';

    protected $fillable = [
        'sheet_id',
        'inventory_year',
        'lgu_name',
        'row_index',
        'notes',
    ];

    protected $casts = [
        'inventory_year' => 'integer',
        'row_index'      => 'integer',
    ];

    public function sheet()
    {
        return $this->belongsTo(QuantificationSheet::class, 'sheet_id');
    }

    public function cells()
    {
        return $this->hasMany(QuantificationSheetCell::class, 'row_id');
    }
}
