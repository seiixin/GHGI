<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuantificationFormMapping extends Model
{
    use HasFactory;

    protected $table = 'quantification_form_mappings';

    protected $fillable = [
        'form_id',
        'sheet_name',
        'target_column_label',
        'source_field',
        'aggregation_type',
        'group_by',
        'constant_value',
    ];

    protected $casts = [
        'form_id' => 'integer',
    ];

    public function form()
    {
        return $this->belongsTo(Form::class);
    }
}
