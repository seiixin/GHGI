<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('sector_emissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('municipality_id')->constrained()->cascadeOnDelete();
            $table->foreignId('sector_id')->constrained()->cascadeOnDelete();
            $table->smallInteger('year');
            $table->decimal('emission', 12, 2);
            $table->timestamps();

            $table->unique(['municipality_id', 'sector_id', 'year'], 'sector_emissions_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sector_emissions');
    }
};
