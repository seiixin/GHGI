<?php

namespace App\Http\Controllers;

use App\Models\EmissionTotal;
use App\Models\Municipality;
use App\Models\Scope;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $latestYear = EmissionTotal::max('year') ?? 2023;

        $totalsByScope = EmissionTotal::selectRaw('scope_id, SUM(total_emission) as total')
            ->where('year', $latestYear)
            ->groupBy('scope_id')
            ->get()
            ->map(fn ($row) => [
                'scope_id' => $row->scope_id,
                'total'    => (float) $row->total,
            ]);

        $scopes = Scope::select('id', 'name', 'code', 'color')->get();

        $totalMunicipalities = Municipality::count();

        return Inertia::render('Dashboard', [
            'latestYear'          => $latestYear,
            'scopes'              => $scopes,
            'totalsByScope'       => $totalsByScope,
            'totalMunicipalities' => $totalMunicipalities,
        ]);
    }
}
