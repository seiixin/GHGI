<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\QuantificationSheetGroup;
use App\Models\QuantificationSheet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class QuantificationController extends Controller
{
    /**
     * Display the list of quantification sheet groups and sheets,
     * plus contextual metadata and sample row data for the selected sheet.
     */
    public function index(Request $request)
    {
        $sheetParam = $request->query('sheet');

        // 1) Load groups + active sheets (for the left-hand list)
        $groups = QuantificationSheetGroup::with([
                'sheets' => function ($q) {
                    $q->where('is_active', true)
                      ->orderBy('display_order');
                },
            ])
            ->orderBy('display_order')
            ->get();

        $sections = $groups->map(function ($group) {
            return [
                'title' => $group->name,
                'items' => $group->sheets->pluck('name')->toArray(),
            ];
        });

        // 2) Resolve the selected sheet (by name or slug)
        $activeSheet = null;
        $sheetMeta   = null;
        $sampleRows  = [];

        if ($sheetParam) {
            $sheetModel = QuantificationSheet::with('group')
                ->where('name', $sheetParam)
                ->orWhere('slug', $sheetParam)
                ->first();

            if ($sheetModel) {
                $activeSheet = [
                    'id'         => $sheetModel->id,
                    'name'       => $sheetModel->name,
                    'slug'       => $sheetModel->slug,
                    'group_name' => optional($sheetModel->group)->name,
                ];

                // 3) Load contextual metadata & column layout from DB
                //    These tables are populated by quantification_sheet_meta.sql
                $layout = DB::table('quantification_sheet_layouts')
                    ->where('sheet_name', $sheetModel->name)
                    ->first();

                $columns = DB::table('quantification_sheet_columns')
                    ->where('sheet_name', $sheetModel->name)
                    ->orderBy('column_order')
                    ->pluck('column_label')
                    ->toArray();

                if ($layout || !empty($columns)) {
                    $sheetMeta = [
                        'category' => $layout->category ?? ($activeSheet['group_name'] ?? 'Worksheet'),
                        'purpose'  => $layout->purpose ?? null,
                        'columns'  => $columns,
                    ];
                }

                // 4) Load sample row data for this sheet from generic tables
                if (!empty($columns)) {
                    $rows = DB::table('quantification_sheet_rows')
                        ->where('sheet_id', $sheetModel->id)
                        ->orderBy('inventory_year')
                        ->orderBy('lgu_name')
                        ->orderBy('row_index')
                        ->limit(5)
                        ->get();

                    foreach ($rows as $row) {
                        $cells = DB::table('quantification_sheet_cells')
                            ->where('row_id', $row->id)
                            ->orderBy('column_order')
                            ->get();

                        $byLabel = [];
                        foreach ($cells as $cell) {
                            // Prefer string; fallback to numeric if present
                            if (!is_null($cell->value_string) && $cell->value_string !== '') {
                                $byLabel[$cell->column_label] = $cell->value_string;
                            } elseif (!is_null($cell->value_numeric)) {
                                $byLabel[$cell->column_label] = (string) $cell->value_numeric;
                            }
                        }

                        $values = [];
                        foreach ($columns as $label) {
                            $values[] = $byLabel[$label] ?? '';
                        }

                        $sampleRows[] = [
                            'id'             => $row->id,
                            'inventory_year' => $row->inventory_year,
                            'lgu_name'       => $row->lgu_name,
                            'values'         => $values,
                        ];
                    }
                }
            }
        }

        return Inertia::render('Quantification', [
            'auth' => [
                'user' => $request->user(),
            ],
            'sections'            => $sections,
            'activeSheet'         => $activeSheet,
            'selectedSheetParam'  => $sheetParam,
            'sheetMeta'           => $sheetMeta,
            'sheetRows'           => $sampleRows,
        ]);
    }
}
