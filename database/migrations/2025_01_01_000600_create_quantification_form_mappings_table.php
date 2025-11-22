<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quantification_form_mappings', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('form_id')->nullable();
            $table->string('sheet_name');
            $table->string('target_column_label');
            $table->string('source_field');
            $table->string('aggregation_type')->default('sum'); // sum, avg, count, copy
            $table->string('group_by')->nullable(); // e.g. municipality, barangay, year
            $table->string('constant_value')->nullable();
            $table->timestamps();

            $table->foreign('form_id')
                ->references('id')
                ->on('forms')
                ->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quantification_form_mappings');
    }
};
