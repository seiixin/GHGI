<?php

namespace App\Http\Controllers;

use App\Models\QuantificationWorkbook;
use App\Models\QuantificationSheet;
use Illuminate\Http\Request;

class QuantificationWorkbookController extends Controller
{
    /**
     * Display a listing of workbooks (by year).
     */
    public function index()
    {
        // TODO: implement list of workbooks with status
    }

    /**
     * Display the specified workbook and its sheets.
     */
    public function show(QuantificationWorkbook $workbook)
    {
        // TODO: implement workbook overview
    }

    /**
     * Return rows + cells for a specific sheet (JSON API).
     */
    public function sheetData(QuantificationWorkbook $workbook, QuantificationSheet $sheet)
    {
        // TODO: implement data fetch for a specific sheet
    }
}
