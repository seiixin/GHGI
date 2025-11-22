<?php

namespace App\Http\Controllers;

use App\Models\Municipality;
use App\Models\Sector;
use App\Models\SectorEmission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;

class EmissionSettingsController extends Controller
{
    /**
     * Display the Emission Settings admin panel.
     *
     * Shows a list of sector-level emissions per municipality and year.
     */
    public function index(Request $request)
    {
        $municipalityId = $request->query('municipality_id');
        $year = $request->query('year');

        $municipalities = Municipality::orderBy('name')->get(['id', 'name']);
        $sectors = Sector::with('scope')->orderBy('name')->get();

        $emissionsQuery = SectorEmission::with(['municipality', 'sector.scope'])
            ->orderBy('year')
            ->orderBy('municipality_id')
            ->orderBy('sector_id');

        if ($municipalityId) {
            $emissionsQuery->where('municipality_id', $municipalityId);
        }

        if ($year) {
            $emissionsQuery->where('year', $year);
        }

        $emissions = $emissionsQuery->get()->map(function (SectorEmission $e) {
            return [
                'id' => $e->id,
                'municipality_id' => $e->municipality_id,
                'municipality_name' => optional($e->municipality)->name,
                'sector_id' => $e->sector_id,
                'sector_name' => optional($e->sector)->name,
                'scope_code' => optional(optional($e->sector)->scope)->code,
                'year' => $e->year,
                'emission' => $e->emission,
            ];
        });

        return Inertia::render('EmissionSettings/Index', [
            'auth' => [
                'user' => $request->user(),
            ],
            'municipalities' => $municipalities,
            'sectors' => $sectors->map(function (Sector $s) {
                return [
                    'id' => $s->id,
                    'name' => $s->name,
                    'code' => $s->code,
                    'scope_id' => $s->scope_id,
                    'scope_code' => optional($s->scope)->code,
                ];
            }),
            'emissions' => $emissions,
            'filters' => [
                'municipality_id' => $municipalityId,
                'year' => $year,
            ],
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Store a new sector emission entry.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'municipality_id' => ['required', 'exists:municipalities,id'],
            'sector_id' => ['required', 'exists:sectors,id'],
            'year' => ['required', 'integer', 'min:1990', 'max:2100'],
            'emission' => ['required', 'numeric', 'min:0'],
        ]);

        SectorEmission::create($data);

        return Redirect::back()->with('success', 'Emission record created.');
    }

    /**
     * Update an existing sector emission entry.
     */
    public function update(Request $request, SectorEmission $emission)
    {
        $data = $request->validate([
            'municipality_id' => ['required', 'exists:municipalities,id'],
            'sector_id' => ['required', 'exists:sectors,id'],
            'year' => ['required', 'integer', 'min:1990', 'max:2100'],
            'emission' => ['required', 'numeric', 'min:0'],
        ]);

        $emission->update($data);

        return Redirect::back()->with('success', 'Emission record updated.');
    }

    /**
     * Delete a sector emission entry.
     */
    public function destroy(SectorEmission $emission)
    {
        $emission->delete();

        return Redirect::back()->with('success', 'Emission record deleted.');
    }
}
