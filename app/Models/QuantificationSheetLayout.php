<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationSheetLayout extends Model
{
    use HasFactory;

    protected $table = 'quantification_sheet_layouts';

    protected $fillable = [
        'sheet_name',
        'category',
        'purpose',
    ];
}
