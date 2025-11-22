<?php

namespace App\Http\Controllers;

use App\Models\Municipality;
use App\Models\Sector;
use App\Models\SectorEmission;
use Inertia\Inertia;

class MapController extends Controller
{
    public function __invoke()
    {
        $latestYear = SectorEmission::max('year') ?? 2023;

        $municipalities = Municipality::select('id', 'name', 'slug')->get();
        $sectors = Sector::select('id', 'name', 'code', 'color')->get();

        $emissions = SectorEmission::selectRaw('municipality_id, year, SUM(emission) as total')
            ->where('year', $latestYear)
            ->groupBy('municipality_id', 'year')
            ->get()
            ->map(fn ($row) => [
                'municipality_id' => $row->municipality_id,
                'year'            => (int) $row->year,
                'total'           => (float) $row->total,
            ]);

        return Inertia::render('Map', [
            'latestYear'     => $latestYear,
            'municipalities' => $municipalities,
            'sectors'        => $sectors,
            'emissions'      => $emissions,
        ]);
    }
}
