<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationSheetCell extends Model
{
    use HasFactory;

    protected $table = 'quantification_sheet_cells';

    protected $fillable = [
        'row_id',
        'column_order',
        'column_label',
        'value_string',
        'value_numeric',
    ];

    protected $casts = [
        'column_order' => 'integer',
        'value_numeric' => 'float',
    ];

    public function row()
    {
        return $this->belongsTo(QuantificationSheetRow::class, 'row_id');
    }
}
