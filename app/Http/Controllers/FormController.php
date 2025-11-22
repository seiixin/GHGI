<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class FormController extends Controller
{
    /**
     * List existing dynamic forms (builder entries).
     */
    public function index(): Response
    {
        if (! Schema::hasTable('forms')) {
            return Inertia::render('Forms/Index', [
                'forms' => [],
                'note'  => 'Table "forms" does not exist yet. Create the migration first.',
            ]);
        }

        $forms = DB::table('forms')
            ->leftJoin('municipalities', 'forms.municipality_id', '=', 'municipalities.id')
            ->select('forms.*', 'municipalities.name as municipality_name')
            ->orderByDesc('forms.created_at')
            ->get()
            ->map(function ($form) {
                $form->schema = $form->schema
                    ? json_decode($form->schema, true)
                    : [];

                return $form;
            });

        return Inertia::render('Forms/Index', [
            'forms' => $forms,
        ]);
    }

    /**
     * Show the create form builder page.
     */
    public function create(): Response
    {
        $municipalities = Schema::hasTable('municipalities')
            ? DB::table('municipalities')
                ->select('id', 'name')
                ->orderBy('name')
                ->get()
            : collect();

        return Inertia::render('Forms/Create', [
            'municipalities' => $municipalities,
        ]);
    }

    /**
     * Store a new form definition.
     *
     * Expected table:
     *   forms: id, title, municipality_id, barangay, schema (json), is_active, created_at, updated_at
     */
    public function store(Request $request)
    {
        if (! Schema::hasTable('forms')) {
            return back()->with(
                'error',
                'Table "forms" does not exist yet. Please run the migration first.'
            );
        }

        $data = $request->validate([
            'title'           => ['required', 'string', 'max:255'],
            'municipality_id' => ['nullable', 'integer'],
            'barangay'        => ['nullable', 'string', 'max:255'],
            'schema'          => ['required', 'array'], // dynamic fields from React builder
            'is_active'       => ['sometimes', 'boolean'],
        ]);

        DB::table('forms')->insert([
            'title'           => $data['title'],
            'municipality_id' => $data['municipality_id'] ?? null,
            'barangay'        => $data['barangay'] ?? null,
            'schema'          => json_encode($data['schema']),
            'is_active'       => $data['is_active'] ?? true,
            'created_at'      => now(),
            'updated_at'      => now(),
        ]);

        return redirect()
            ->route('forms.index')
            ->with('success', 'Form created successfully.');
    }

    /**
     * Show the edit page for an existing form definition.
     */
    public function edit(int $id): Response
    {
        if (! Schema::hasTable('forms')) {
            abort(404);
        }

        $form = DB::table('forms')->where('id', $id)->first();

        if (! $form) {
            abort(404);
        }

        $municipalities = Schema::hasTable('municipalities')
            ? DB::table('municipalities')
                ->select('id', 'name')
                ->orderBy('name')
                ->get()
            : collect();

        $form->schema = $form->schema
            ? json_decode($form->schema, true)
            : [];

        return Inertia::render('Forms/Edit', [
            'form'           => $form,
            'municipalities' => $municipalities,
        ]);
    }

    /**
     * Update an existing form definition.
     */
    public function update(Request $request, int $id)
    {
        if (! Schema::hasTable('forms')) {
            return back()->with(
                'error',
                'Table "forms" does not exist yet. Please run the migration first.'
            );
        }

        $data = $request->validate([
            'title'           => ['required', 'string', 'max:255'],
            'municipality_id' => ['nullable', 'integer'],
            'barangay'        => ['nullable', 'string', 'max:255'],
            'schema'          => ['required', 'array'],
            'is_active'       => ['sometimes', 'boolean'],
        ]);

        $updated = DB::table('forms')
            ->where('id', $id)
            ->update([
                'title'           => $data['title'],
                'municipality_id' => $data['municipality_id'] ?? null,
                'barangay'        => $data['barangay'] ?? null,
                'schema'          => json_encode($data['schema']),
                'is_active'       => $data['is_active'] ?? true,
                'updated_at'      => now(),
            ]);

        if (! $updated) {
            return back()->with('error', 'Form not found or not updated.');
        }

        return redirect()
            ->route('forms.index')
            ->with('success', 'Form updated successfully.');
    }

    /**
     * Remove a form definition.
     */
    public function destroy(int $id)
    {
        if (! Schema::hasTable('forms')) {
            return back()->with('error', 'Table "forms" does not exist yet.');
        }

        DB::table('forms')->where('id', $id)->delete();

        return redirect()
            ->route('forms.index')
            ->with('success', 'Form removed successfully.');
    }
}
