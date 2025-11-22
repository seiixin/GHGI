<?php

use App\Http\Controllers\GeoLayerController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Geo Layers Routes
|--------------------------------------------------------------------------
|
| 1) Admin CRUD pages (role:admin).
| 2) JSON endpoint for the map (/api/geo-layers).
|
*/

Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::resource('geo-layers', GeoLayerController::class)->except(['show']);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/api/geo-layers', [GeoLayerController::class, 'activeForMap'])
        ->name('geo-layers.active');
});
