<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MapController;
use App\Http\Controllers\SummaryController;
use App\Http\Controllers\QuantificationController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\SurveyController;
use App\Http\Controllers\FormController;
use App\Http\Controllers\GeoLayerController;
use App\Http\Controllers\QuantificationSettingsController;
use App\Http\Controllers\EmissionSettingsController;
use App\Http\Controllers\UserProfileController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| Root → redirect to Breeze login
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return redirect()->route('login');
});

/*
|--------------------------------------------------------------------------
| All protected routes (must be logged in + verified email)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Core GHGI pages (accessible to any authenticated user)
    |--------------------------------------------------------------------------
    */
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // Invokable controllers
    Route::get('/summary', SummaryController::class)
        ->name('summary');

    Route::get('/map', MapController::class)
        ->name('map');

    // Quantification now uses index() method
    Route::get('/quantification', [QuantificationController::class, 'index'])
        ->name('quantification');

    /*
    |--------------------------------------------------------------------------
    | GeoJSON Layers API for Map.jsx
    | - Used by the React GHG Map page to load active layers as GeoJSON
    |--------------------------------------------------------------------------
    */
    Route::get('/api/geo-layers', [GeoLayerController::class, 'activeForMap'])
        ->name('geo-layers.active');

    /*
    |--------------------------------------------------------------------------
    | Profile (logged-in user)
    |--------------------------------------------------------------------------
    */
    Route::get('/profile', [UserProfileController::class, 'index'])
        ->name('profile.show');

    Route::put('/profile', [UserProfileController::class, 'update'])
        ->name('profile.update');

    /*
    |--------------------------------------------------------------------------
    | Admin-only routes (requires users.role = 'admin')
    |--------------------------------------------------------------------------
    */
    Route::middleware('role:admin')->group(function () {

        /*
        |--------------------------------------------------------------------------
        | Staff management (users CRUD)
        |--------------------------------------------------------------------------
        */

        // IMPORTANT: place this BEFORE the staff resource to avoid conflict with /staff/{staff}
        Route::get('/staff/next-id-number', [StaffController::class, 'nextIdNumber'])
            ->name('staff.next-id');

        Route::resource('staff', StaffController::class);

        /*
        |--------------------------------------------------------------------------
        | Dynamic Forms builder (no "show" page for now)
        |--------------------------------------------------------------------------
        */
        Route::resource('forms', FormController::class)->except(['show']);

        /*
        |--------------------------------------------------------------------------
        | GeoJSON Layers settings (admin panel for map layers CRUD)
        |   - index, create, store, edit, update, destroy
        |--------------------------------------------------------------------------
        */
        Route::resource('geo-layers', GeoLayerController::class)->except(['show']);

        /*
        |--------------------------------------------------------------------------
        | Optional: admin view of submitted survey responses
        |--------------------------------------------------------------------------
        */
        Route::get('/admin/surveys', [SurveyController::class, 'index'])
            ->name('survey.index');

        /*
        |--------------------------------------------------------------------------
        | Quantification Settings (admin panel for quantification sheets)
        |--------------------------------------------------------------------------
        */
        Route::get('/quantification-settings', [QuantificationSettingsController::class, 'index'])
            ->name('quantification-settings.index');

        // Groups CRUD
        Route::post('/quantification-settings/groups', [QuantificationSettingsController::class, 'storeGroup'])
            ->name('quantification-settings.groups.store');

        Route::put('/quantification-settings/groups/{group}', [QuantificationSettingsController::class, 'updateGroup'])
            ->name('quantification-settings.groups.update');

        Route::delete('/quantification-settings/groups/{group}', [QuantificationSettingsController::class, 'destroyGroup'])
            ->name('quantification-settings.groups.destroy');

        // Sheets CRUD
        Route::post('/quantification-settings/sheets', [QuantificationSettingsController::class, 'storeSheet'])
            ->name('quantification-settings.sheets.store');

        Route::put('/quantification-settings/sheets/{sheet}', [QuantificationSettingsController::class, 'updateSheet'])
            ->name('quantification-settings.sheets.update');

        Route::delete('/quantification-settings/sheets/{sheet}', [QuantificationSettingsController::class, 'destroySheet'])
            ->name('quantification-settings.sheets.destroy');

        /*
        |--------------------------------------------------------------------------
        | Emission Settings (admin panel for GHG emissions)
        |--------------------------------------------------------------------------
        */
        Route::get('/emission-settings', [EmissionSettingsController::class, 'index'])
            ->name('emission-settings.index');

        Route::post('/emission-settings', [EmissionSettingsController::class, 'store'])
            ->name('emission-settings.store');

        Route::put('/emission-settings/{emission}', [EmissionSettingsController::class, 'update'])
            ->name('emission-settings.update');

        Route::delete('/emission-settings/{emission}', [EmissionSettingsController::class, 'destroy'])
            ->name('emission-settings.destroy');
    });

    /*
    |--------------------------------------------------------------------------
    | Enumerator-only routes (requires users.role = 'enumerator')
    |--------------------------------------------------------------------------
    */
    Route::middleware('role:enumerator')->group(function () {
        Route::get('/survey-form', [SurveyController::class, 'create'])
            ->name('survey.form');

        Route::post('/survey-form', [SurveyController::class, 'store'])
            ->name('survey.store');
    });
});

/*
|--------------------------------------------------------------------------
| Breeze auth routes (login, register, forgot password, etc.)
|--------------------------------------------------------------------------
*/
require __DIR__ . '/auth.php';
