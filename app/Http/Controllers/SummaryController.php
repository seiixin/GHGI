<?php

namespace App\Http\Controllers;

use App\Models\EmissionTotal;
use App\Models\Scope;
use Inertia\Inertia;

class SummaryController extends Controller
{
    public function __invoke()
    {
        $latestYear = EmissionTotal::max('year') ?? 2023;

        $scopes = Scope::select('id', 'name', 'code', 'color', 'description')->get();

        $rows = EmissionTotal::selectRaw('scope_id, SUM(total_emission) as total')
            ->where('year', $latestYear)
            ->groupBy('scope_id')
            ->get();

        $totals = [];
        $grandTotal = 0.0;

        foreach ($rows as $row) {
            $totals[$row->scope_id] = (float) $row->total;
            $grandTotal += (float) $row->total;
        }

        $table = $scopes->map(function ($scope) use ($totals, $grandTotal) {
            $value = $totals[$scope->id] ?? 0.0;
            $proportion = $grandTotal > 0 ? round(($value / $grandTotal) * 100, 2) : 0.0;

            return [
                'scope'      => $scope->name,
                'description'=> $scope->description ?? '',
                'total'      => $value,
                'proportion' => $proportion,
            ];
        });

        return Inertia::render('Summary', [
            'latestYear' => $latestYear,
            'table'      => $table,
            'grandTotal' => $grandTotal,
        ]);
    }
}
