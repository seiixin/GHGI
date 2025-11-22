<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class QuantificationImportController extends Controller
{
    /**
     * Trigger aggregation from survey_responses into quantification tables.
     */
    public function run(Request $request)
    {
        // TODO: dispatch job / call service to aggregate responses
    }

    /**
     * Optional: preview mapping coverage before running full import.
     */
    public function preview(Request $request)
    {
        // TODO: implement preview logic
    }
}
