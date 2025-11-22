<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('emission_totals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('municipality_id')->constrained()->cascadeOnDelete();
            $table->foreignId('scope_id')->constrained()->cascadeOnDelete();
            $table->smallInteger('year');
            $table->decimal('total_emission', 12, 2);
            $table->timestamps();

            $table->unique(['municipality_id', 'scope_id', 'year'], 'emission_totals_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emission_totals');
    }
};
