<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\GeoLayer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GeoLayerController extends Controller
{
    /**
     * Display a listing of the geo layers (admin view).
     */
    public function index(): Response
    {
        $layers = GeoLayer::orderBy('name')
            ->get([
                'id',
                'name',
                'slug',
                'color',
                'is_active',
                'updated_at',
            ]);

        return Inertia::render('GeoLayers/Index', [
            'layers' => $layers,
        ]);
    }

    /**
     * Show the form for creating a new geo layer.
     */
    public function create(): Response
    {
        return Inertia::render('GeoLayers/Create');
    }

    /**
     * Store a newly created geo layer in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name'        => ['required', 'string', 'max:255'],
            'slug'        => ['required', 'string', 'max:255', 'unique:geo_layers,slug'],
            'description' => ['nullable', 'string'],
            'sector_id'   => ['nullable', 'integer'],
            'color'       => ['nullable', 'string', 'max:20'],
            'geojson'     => ['required', 'string'], // raw GeoJSON (FeatureCollection)
            'is_active'   => ['sometimes', 'boolean'],
        ]);

        $data['is_active'] = $request->boolean('is_active', true);

        GeoLayer::create($data);

        return redirect()
            ->route('geo-layers.index')
            ->with('success', 'Geo layer created successfully.');
    }

    /**
     * Show the form for editing the specified geo layer.
     */
    public function edit(GeoLayer $geoLayer): Response
    {
        return Inertia::render('GeoLayers/Edit', [
            'layer' => $geoLayer,
        ]);
    }

    /**
     * Update the specified geo layer in storage.
     */
    public function update(Request $request, GeoLayer $geoLayer): RedirectResponse
    {
        $data = $request->validate([
            'name'        => ['required', 'string', 'max:255'],
            'slug'        => ['required', 'string', 'max:255', 'unique:geo_layers,slug,' . $geoLayer->id],
            'description' => ['nullable', 'string'],
            'sector_id'   => ['nullable', 'integer'],
            'color'       => ['nullable', 'string', 'max:20'],
            'geojson'     => ['required', 'string'],
            'is_active'   => ['sometimes', 'boolean'],
        ]);

        $data['is_active'] = $request->boolean('is_active', true);

        $geoLayer->update($data);

        return redirect()
            ->route('geo-layers.index')
            ->with('success', 'Geo layer updated successfully.');
    }

    /**
     * Remove the specified geo layer from storage.
     */
    public function destroy(GeoLayer $geoLayer): RedirectResponse
    {
        $geoLayer->delete();

        return redirect()
            ->route('geo-layers.index')
            ->with('success', 'Geo layer deleted successfully.');
    }

    /**
     * Return all active geo layers for use in the map (JSON only, no Inertia).
     */
    public function activeForMap(): JsonResponse
    {
        $layers = GeoLayer::where('is_active', true)
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'slug',
                'color',
                'geojson',
            ]);

        return response()->json([
            'layers' => $layers,
        ]);
    }
}
