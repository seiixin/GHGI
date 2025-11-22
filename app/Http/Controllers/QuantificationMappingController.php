<?php

namespace App\Http\Controllers;

use App\Models\QuantificationFormMapping;
use Illuminate\Http\Request;

class QuantificationMappingController extends Controller
{
    /**
     * Display mappings between forms and quantification sheets.
     */
    public function index()
    {
        // TODO: implement mapping list
    }

    /**
     * Show the form for creating a new mapping row.
     */
    public function create()
    {
        // TODO: implement create mapping UI
    }

    /**
     * Store a newly created mapping in storage.
     */
    public function store(Request $request)
    {
        // TODO: validate and persist mapping
    }

    /**
     * Show the form for editing the specified mapping.
     */
    public function edit(QuantificationFormMapping $mapping)
    {
        // TODO: implement edit mapping UI
    }

    /**
     * Update the specified mapping in storage.
     */
    public function update(Request $request, QuantificationFormMapping $mapping)
    {
        // TODO: validate and update mapping
    }

    /**
     * Remove the specified mapping from storage.
     */
    public function destroy(QuantificationFormMapping $mapping)
    {
        // TODO: delete mapping row
    }
}
