<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class SurveyController extends Controller
{
    /**
     * Enumerator survey form view.
     *
     * Suggested routes in routes/web.php:
     *
     * Route::middleware(['auth', 'verified', 'role:enumerator'])
     *     ->get('/survey-form', [SurveyController::class, 'create'])
     *     ->name('survey.form');
     *
     * Route::middleware(['auth', 'verified', 'role:enumerator'])
     *     ->post('/survey-form', [SurveyController::class, 'store'])
     *     ->name('survey.store');
     */
    public function create(Request $request): Response
    {
        // Preload municipalities for dropdown (if table exists).
        $municipalities = Schema::hasTable('municipalities')
            ? DB::table('municipalities')
                ->select('id', 'name')
                ->orderBy('name')
                ->get()
            : collect();

        return Inertia::render('Survey/Form', [
            'municipalities' => $municipalities,
        ]);
    }

    /**
     * Persist survey response as JSON.
     *
     * Expected table (create via migration):
     *   survey_responses: id, user_id, municipality_id, barangay, payload (json), created_at, updated_at
     */
    public function store(Request $request)
    {
        if (! Schema::hasTable('survey_responses')) {
            return back()->with('error', 'Table "survey_responses" does not exist yet. Please run the migration first.');
        }

        $data = $request->validate([
            'municipality_id' => ['required', 'integer'],
            'barangay'        => ['nullable', 'string', 'max:255'],
            'payload'         => ['required', 'array'],
        ]);

        $user = $request->user();

        DB::table('survey_responses')->insert([
            'user_id'         => $user?->id,
            'municipality_id' => $data['municipality_id'],
            'barangay'        => $data['barangay'] ?? null,
            'payload'         => json_encode($data['payload']),
            'created_at'      => now(),
            'updated_at'      => now(),
        ]);

        return redirect()
            ->route('survey.form')
            ->with('success', 'Survey submitted successfully.');
    }

    /**
     * Optional admin listing of submitted surveys.
     *
     * Suggested route:
     * Route::middleware(['auth', 'verified', 'role:admin'])
     *     ->get('/admin/surveys', [SurveyController::class, 'index'])
     *     ->name('survey.index');
     */
    public function index(Request $request): Response
    {
        if (! Schema::hasTable('survey_responses')) {
            return Inertia::render('Survey/Index', [
                'surveys' => [],
                'note'    => 'Table "survey_responses" does not exist yet. Create the migration to see data here.',
            ]);
        }

        $surveys = DB::table('survey_responses')
            ->orderByDesc('created_at')
            ->limit(100)
            ->get();

        return Inertia::render('Survey/Index', [
            'surveys' => $surveys,
        ]);
    }
}
