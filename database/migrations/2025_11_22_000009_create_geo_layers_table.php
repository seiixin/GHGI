<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // PARA HINDI NA MAG-CREATE KUNG MERON NA SA DB (galing sa .sql dump)
        if (! Schema::hasTable('geo_layers')) {
            Schema::create('geo_layers', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('slug')->unique();
                $table->unsignedBigInteger('sector_id')->nullable();
                $table->text('description')->nullable();
                $table->longText('geojson'); // raw GeoJSON (FeatureCollection)
                $table->string('color', 20)->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();

                // optional foreign key kung gusto mong strict relationship
                // $table->foreign('sector_id')
                //     ->references('id')
                //     ->on('sectors')
                //     ->onDelete('set null');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('geo_layers');
    }
};
