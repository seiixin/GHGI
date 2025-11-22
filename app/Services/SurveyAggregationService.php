<?php

namespace App\Services;

use App\Models\SurveyResponse;
use App\Models\QuantificationWorkbook;
use App\Models\QuantificationSheet;
use App\Models\QuantificationSheetRow;
use App\Models\QuantificationSheetCell;
use App\Models\QuantificationFormMapping;
use Illuminate\Support\Facades\DB;

class SurveyAggregationService
{
    /**
     * Aggregate all survey responses for a given inventory year
     * into quantification sheet rows and cells.
     *
     * NOTE: This is intentionally left as a high-level skeleton.
     * You can refine the logic based on the final mapping rules.
     */
    public function aggregateForYear(int $year): void
    {
        // TODO: filter responses for the given year (e.g., by response payload or metadata)
        // and call aggregateResponse(...) for each.
    }

    /**
     * Aggregate a single survey response into the quantification tables.
     */
    public function aggregateResponse(SurveyResponse $response): void
    {
        // TODO:
        // 1. Load mapping rows for this response->form_id from quantification_form_mappings.
        // 2. For each mapping, find or create QuantificationSheetRow for the target sheet
        //    (matching inventory_year + LGU + barangay + other keys).
        // 3. Insert/update QuantificationSheetCell records with numeric values.
    }

    /**
     * Utility to find or create a row for a given sheet + keys.
     */
    protected function findOrCreateRow(QuantificationSheet $sheet, array $keys): QuantificationSheetRow
    {
        // TODO: implement a "find or create" helper based on year + LGU + barangay etc.
        return new QuantificationSheetRow();
    }
}
