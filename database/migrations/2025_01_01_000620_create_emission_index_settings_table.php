<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emission_index_settings', function (Blueprint $table) {
            $table->id();
            $table->integer('year')->nullable();
            $table->unsignedBigInteger('sector_id')->nullable();
            $table->unsignedBigInteger('scope_id')->nullable();
            $table->double('low_max')->nullable();
            $table->double('medium_max')->nullable();
            $table->string('low_color', 7)->default('#22c55e');   // green
            $table->string('medium_color', 7)->default('#f97316'); // orange
            $table->string('high_color', 7)->default('#ef4444');  // red
            $table->timestamps();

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
        Schema::dropIfExists('emission_index_settings');
    }
};
