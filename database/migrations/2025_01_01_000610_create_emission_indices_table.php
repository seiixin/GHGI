<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emission_indices', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('municipality_id');
            $table->unsignedBigInteger('sector_id')->nullable();
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->integer('year');
            $table->decimal('total_emission', 18, 4)->default(0);
            $table->string('index_level')->default('low'); // low, medium, high
            $table->float('index_score')->default(0);      // 0..1 normalized
            $table->timestamps();

            $table->foreign('municipality_id')
                ->references('id')
                ->on('municipalities')
                ->onDelete('cascade');

            $table->foreign('sector_id')
                ->references('id')
                ->on('sectors')
                ->onDelete('set null');

            $table->foreign('scope_id')
                ->references('id')
                ->on('scopes')
                ->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emission_indices');
    }
};
