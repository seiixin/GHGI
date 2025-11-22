<?php

namespace App\Services;

use App\Models\EmissionIndex;
use App\Models\EmissionTotal;
use Illuminate\Support\Collection;

class EmissionIndexService
{
    /**
     * Compute index levels (low/medium/high) per municipality for a given year.
     *
     * This uses simple tertiles by default; you can replace with more
     * advanced classification (e.g. natural breaks) later.
     */
    public function recomputeForYear(int $year): void
    {
        // Load totals per municipality (you can refine this query as needed).
        $totals = EmissionTotal::query()
            ->selectRaw('municipality_id, SUM(total_emission) as total')
            ->where('inventory_year', $year)
            ->groupBy('municipality_id')
            ->get();

        if ($totals->isEmpty()) {
            return;
        }

        $values = $totals->pluck('total')->sort()->values();

        $lowMax    = $this->percentile($values, 0.33);
        $mediumMax = $this->percentile($values, 0.66);

        foreach ($totals as $row) {
            $level = 'low';

            if ($row->total > $mediumMax) {
                $level = 'high';
            } elseif ($row->total > $lowMax) {
                $level = 'medium';
            }

            $score = $this->normalize($row->total, $values->first(), $values->last());

            EmissionIndex::updateOrCreate(
                [
                    'municipality_id' => $row->municipality_id,
                    'year'            => $year,
                ],
                [
                    'scope_id'       => null,
                    'sector_id'      => null,
                    'total_emission' => $row->total,
                    'index_level'    => $level,
                    'index_score'    => $score,
                ]
            );
        }
    }

    protected function percentile(Collection $sortedValues, float $p): float
    {
        $count = $sortedValues->count();

        if ($count === 0) {
            return 0.0;
        }

        $index = max(0, min($count - 1, (int) floor($p * ($count - 1))));

        return (float) $sortedValues[$index];
    }

    protected function normalize(float $value, float $min, float $max): float
    {
        if ($max <= $min) {
            return 0.0;
        }

        return ($value - $min) / ($max - $min);
    }
}
