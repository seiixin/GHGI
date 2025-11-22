<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationSheetColumn extends Model
{
    use HasFactory;

    protected $table = 'quantification_sheet_columns';

    protected $fillable = [
        'sheet_name',
        'column_order',
        'column_label',
        'data_type',
        'unit',
        'description',
    ];

    protected $casts = [
        'column_order' => 'integer',
    ];
}
