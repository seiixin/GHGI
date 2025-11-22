<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationWorkbook extends Model
{
    use HasFactory;

    protected $table = 'quantification_workbooks';

    protected $fillable = [
        'year',
        'title',
        'coverage',
        'file_path',
        'google_sheet_url',
        'notes',
        'is_active',
    ];

    protected $casts = [
        'year'        => 'integer',
        'is_active'   => 'boolean',
    ];

    public function sheets()
    {
        return $this->hasMany(QuantificationSheet::class, 'workbook_id');
    }
}
