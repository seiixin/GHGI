import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';

// Color configuration per logical layer / sector (fallback kung walang color sa DB)
const LAYER_COLORS = {
    'Survey Area': { fill: '#bbf7d0', outline: '#16a34a' },

    Agriculture: { fill: '#facc15', outline: '#f59e0b' },

    'Stationary Combustion – Residential': { fill: '#fed7aa', outline: '#f97316' },
    'Stationary Combustion - Residential': { fill: '#fed7aa', outline: '#f97316' },

    'Stationary Combustion – Commercial': { fill: '#fdba74', outline: '#ea580c' },
    'Stationary Combustion - Commercial': { fill: '#fdba74', outline: '#ea580c' },

    'Mobile Combustion – Transport': { fill: '#a5b4fc', outline: '#4f46e5' },
    'Mobile Combustion - Transport': { fill: '#a5b4fc', outline: '#4f46e5' },

    'Electricity – Residential': { fill: '#6ee7b7', outline: '#10b981' },
    'Electricity - Residential': { fill: '#6ee7b7', outline: '#10b981' },

    'Electricity – Commercial': { fill: '#67e8f9', outline: '#06b6d4' },
    'Electricity - Commercial': { fill: '#67e8f9', outline: '#06b6d4' },

    'Waste & Wastewater': { fill: '#f9a8d4', outline: '#ec4899' },

    Waste: { fill: '#a3a3a3', outline: '#737373' },
    Forestry: { fill: '#bbf7d0', outline: '#16a34a' },
    Energy: { fill: '#f87171', outline: '#ef4444' },
};

// helper: get color config, with fallback
function getLayerColors(name) {
    if (LAYER_COLORS[name]) return LAYER_COLORS[name];

    const lower = name.toLowerCase();

    // fallback based on keywords
    if (lower.includes('waste')) return LAYER_COLORS['Waste & Wastewater'];
    if (lower.includes('agri')) return LAYER_COLORS['Agriculture'];
    if (lower.includes('electricity')) return LAYER_COLORS['Electricity – Residential'];
    if (lower.includes('transport')) return LAYER_COLORS['Mobile Combustion – Transport'];

    return { fill: '#e5e7eb', outline: '#9ca3af' };
}

// compute Leaflet style per layer
function computeStyle(name, isPrimary, overrideColor) {
    const base = getLayerColors(name);
    const fillBase = overrideColor || base.fill;
    const outlineBase = overrideColor || base.outline;

    let color = outlineBase || '#111827';
    let fillColor = fillBase || '#e5e7eb';
    let weight = isPrimary ? 3 : 1.5;
    let fillOpacity = isPrimary ? 0.35 : 0.15;

    if (name === 'Survey Area') {
        color = '#111827';
        fillColor = fillBase || '#bbf7d0';
        weight = 2;
        fillOpacity = 0.15;
    }

    return {
        color,
        weight,
        fillColor,
        fillOpacity,
    };
}

// create / update Leaflet layers based on active layer slugs + current layer
function updateLayers(map, layersData, activeLayerSlugs, currentLayerSlug, layerGroupsRef, boundsSetRef) {
    const groups = layerGroupsRef.current || {};
    layerGroupsRef.current = groups;

    // remove layers that are no longer active
    Object.keys(groups).forEach((slug) => {
        if (!activeLayerSlugs.includes(slug)) {
            map.removeLayer(groups[slug]);
            delete groups[slug];
        }
    });

    // add or restyle active layers
    activeLayerSlugs.forEach((slug) => {
        const layerMeta = layersData.find((l) => l.slug === slug);
        if (!layerMeta) return;

        const isPrimary =
            (currentLayerSlug && slug === currentLayerSlug) ||
            (!currentLayerSlug &&
                layerMeta.name !== 'Survey Area' &&
                layerMeta.slug !== 'survey-area');

        const style = computeStyle(layerMeta.name, isPrimary, layerMeta.color || null);

        let leafletLayer = groups[slug];

        if (leafletLayer) {
            leafletLayer.setStyle(style);
        } else {
            try {
                const parsed = JSON.parse(layerMeta.geojson);
                leafletLayer = L.geoJSON(parsed, { style });
                leafletLayer.addTo(map);
                groups[slug] = leafletLayer;
            } catch (e) {
                console.error('Invalid GeoJSON for layer', layerMeta.slug, e);
            }
        }
    });

    // fit bounds once, first time we have at least one layer
    if (!boundsSetRef.current && Object.keys(groups).length > 0) {
        const firstKey = Object.keys(groups)[0];
        const layer = groups[firstKey];
        try {
            map.fitBounds(layer.getBounds());
            boundsSetRef.current = true;
        } catch (e) {
            // ignore
        }
    }
}

export default function Map({ auth, latestYear, municipalities, emissions = [] }) {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);

    const layersDataRef = useRef([]);      // raw list of layers (from API)
    const layerGroupsRef = useRef({});     // { slug: L.geoJSON }
    const boundsSetRef = useRef(false);    // to avoid refitting every time

    const [layersData, setLayersData] = useState([]);        // for React UI
    const [activeLayers, setActiveLayers] = useState([]);    // array of slugs
    const [currentLayerSlug, setCurrentLayerSlug] = useState(null);

    const [selectedYear, setSelectedYear] = useState(latestYear);
    const [selectedMunicipality, setSelectedMunicipality] = useState('');

    // init map + fetch geo layers from backend
    useEffect(() => {
        if (mapInstanceRef.current) return;

        const map = L.map(mapRef.current).setView([14.18, 121.33], 10);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
        }).addTo(map);

        mapInstanceRef.current = map;

        // Fetch active geo layers from Laravel (/api/geo-layers)
        fetch('/api/geo-layers')
            .then((res) => res.json())
            .then(({ layers }) => {
                if (!Array.isArray(layers)) return;

                layersDataRef.current = layers;
                setLayersData(layers);

                const defaultActive = layers.map((l) => l.slug);
                setActiveLayers(defaultActive);

                const firstNonSurvey =
                    layers.find(
                        (l) =>
                            l.name !== 'Survey Area' &&
                            l.slug !== 'survey-area'
                    ) || layers[0];

                if (firstNonSurvey) {
                    setCurrentLayerSlug(firstNonSurvey.slug);
                }
            })
            .catch((err) => {
                console.error('Failed to load GeoJSON layers from /api/geo-layers', err);
            });
    }, []);

    // whenever layersData / activeLayers / currentLayerSlug changes, restyle layers
    useEffect(() => {
        const map = mapInstanceRef.current;
        if (!map || layersData.length === 0) return;

        updateLayers(
            map,
            layersData,
            activeLayers,
            currentLayerSlug,
            layerGroupsRef,
            boundsSetRef
        );
    }, [layersData, activeLayers, currentLayerSlug]);

    // toggle layer visibility by slug
    const handleToggleLayer = (slug) => {
        setActiveLayers((prev) => {
            if (prev.includes(slug)) {
                const next = prev.filter((s) => s !== slug);
                if (slug === currentLayerSlug) {
                    const remaining = next.filter(
                        (s) =>
                            layersData.find((l) => l.slug === s)?.name !== 'Survey Area'
                    );
                    setCurrentLayerSlug(remaining[0] || null);
                }
                return next;
            } else {
                const next = [...prev, slug];
                const layerMeta = layersData.find((l) => l.slug === slug);
                if (layerMeta && layerMeta.name !== 'Survey Area') {
                    setCurrentLayerSlug(slug);
                }
                return next;
            }
        });
    };

    const renderLayerColorDot = (layer, className = '') => {
        const base = getLayerColors(layer.name);
        const color = layer.color || base.fill || '#e5e7eb';
        return (
            <span
                className={`inline-block h-3 w-3 rounded-sm border border-slate-300 ${className}`}
                style={{ backgroundColor: color }}
            />
        );
    };

    // emissions summary
    const selectedMuni =
        selectedMunicipality !== ''
            ? municipalities.find((m) => m.slug === selectedMunicipality)
            : null;

    const selectedEmission =
        selectedMuni &&
        emissions.find(
            (e) => e.municipality_id === selectedMuni.id && e.year === Number(selectedYear)
        );

    const formattedTotal =
        selectedEmission && selectedEmission.total != null
            ? selectedEmission.total.toLocaleString(undefined, { maximumFractionDigits: 0 })
            : '0';

    const currentLayer =
        layersData.find((l) => l.slug === currentLayerSlug) ||
        layersData.find(
            (l) =>
                activeLayers.includes(l.slug) &&
                l.name !== 'Survey Area'
        ) ||
        layersData[0] ||
        null;

    const sectorTitle = currentLayer ? currentLayer.name : 'Agriculture';

    const yearOptions = (() => {
        const years = [];
        const base = Number(latestYear) || new Date().getFullYear();
        for (let offset = 4; offset >= 0; offset--) {
            const y = base - (4 - offset);
            if (y > 0) years.push(y);
        }
        return years;
    })();

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-slate-800">Community-Level GHG Map</h2>}
        >
            <Head title="GHG Map" />

            <div className="py-6">
                <div className="mx-auto max-w-6xl space-y-4 sm:px-6 lg:px-8">
                    <p className="text-sm text-slate-600">
                        Use the year, municipality, and layer controls to explore survey coverage and
                        sector-specific greenhouse gas emissions for Laguna.
                    </p>

                    {/* filters */}
                    <div className="mt-2 flex flex-wrap items-end gap-6 text-sm">
                        <div>
                            <label className="text-xs font-semibold text-slate-600">
                                Select Year:
                            </label>
                            <select
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(Number(e.target.value))}
                                className="mt-1 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                            >
                                {yearOptions.map((year) => (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-slate-600">
                                Select Municipality:
                            </label>
                            <select
                                value={selectedMunicipality}
                                onChange={(e) => setSelectedMunicipality(e.target.value)}
                                className="mt-1 min-w-[220px] rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                            >
                                <option value="">All Municipalities</option>
                                {municipalities.map((m) => (
                                    <option key={m.id} value={m.slug}>
                                        {m.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* layout */}
                    <div className="mt-4 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)_260px]">
                        {/* LEFT: Layers */}
                        <aside className="space-y-4 text-sm">
                            {/* Add Layers = info lang muna */}
                            <div className="overflow-hidden rounded-xl border border-slate-300 bg-gradient-to-b from-slate-50 to-slate-100 shadow-sm">
                                <div className="bg-black px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">
                                    Add Layers
                                </div>
                                <div className="px-3 py-3 text-xs text-slate-600">
                                    All layers from the GeoJSON admin are listed below. Use the
                                    checkboxes to toggle visibility.
                                </div>
                            </div>

                            {/* Layers list */}
                            <div className="overflow-hidden rounded-xl border border-slate-300 bg-gradient-to-b from-slate-50 to-slate-100 shadow-sm">
                                <div className="bg-black px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">
                                    Layers
                                </div>
                                <div className="px-3 py-2 text-sm text-slate-800">
                                    {layersData.length === 0 && (
                                        <p className="py-4 text-center text-xs text-slate-500">
                                            No active GeoJSON layers. Create some in the admin panel.
                                        </p>
                                    )}

                                    <ul className="space-y-2">
                                        {layersData.map((layer) => {
                                            const slug = layer.slug;
                                            const checked = activeLayers.includes(slug);

                                            return (
                                                <li key={slug} className="space-y-1">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleToggleLayer(slug)}
                                                                className="inline-flex h-4 w-4 items-center justify-center rounded border border-slate-400 text-[10px] leading-none text-slate-600 hover:bg-slate-100"
                                                            >
                                                                {checked ? '×' : '+'}
                                                            </button>
                                                            <input
                                                                type="checkbox"
                                                                checked={checked}
                                                                onChange={() => handleToggleLayer(slug)}
                                                                className="h-3 w-3 rounded border-slate-400 text-emerald-600 focus:ring-emerald-500"
                                                            />
                                                            {renderLayerColorDot(layer)}
                                                            <span
                                                                className={
                                                                    slug === currentLayerSlug
                                                                        ? 'font-semibold'
                                                                        : 'font-medium'
                                                                }
                                                            >
                                                                {layer.name}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {(layer.name === 'Survey Area' ||
                                                        layer.slug === 'survey-area') && (
                                                        <div className="ml-7 space-y-1 text-xs text-slate-600">
                                                            <div className="flex items-center gap-2">
                                                                <span className="inline-block h-3 w-3 rounded bg-green-500" />
                                                                <span>Surveyed</span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="inline-block h-3 w-3 rounded bg-red-500" />
                                                                <span>Unsurveyed</span>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {layer.name === 'Agriculture' &&
                                                        (
                                                            <div className="ml-7 space-y-1 text-xs text-slate-600">
                                                                <div className="flex items-center gap-2">
                                                                    <span className="inline-block h-3 w-3 rounded bg-yellow-400" />
                                                                    <span>Agriculture (Crops)</span>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <span className="inline-block h-3 w-3 rounded bg-blue-400" />
                                                                    <span>Agriculture (Livestock)</span>
                                                                </div>
                                                            </div>
                                                        )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </aside>

                        {/* CENTER: Map */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                            <div
                                ref={mapRef}
                                className="h-[460px] w-full rounded-xl border border-slate-200"
                            />
                        </div>

                        {/* RIGHT: Sector card + legend */}
                        <aside className="space-y-4">
                            <div className="rounded-2xl bg-slate-900 p-4 text-slate-50 shadow-sm">
                                <h3 className="text-sm font-semibold uppercase tracking-wide">
                                    {sectorTitle}
                                </h3>

                                <div className="mt-3 space-y-2 text-xs">
                                    <p className="text-slate-200">
                                        GHG Emissions for Community-Level {sectorTitle} (Crops)
                                        <span className="text-amber-300"> — sample indicator</span>
                                    </p>
                                    <p className="text-slate-200">
                                        GHG Emissions for Community-Level {sectorTitle} (Livestock)
                                        <span className="text-emerald-300"> — sample indicator</span>
                                    </p>
                                </div>

                                {selectedMuni && (
                                    <div className="mt-4 rounded-lg bg-slate-800/70 px-3 py-2 text-xs">
                                        <p className="text-slate-200">
                                            <span className="font-semibold">{selectedMuni.name}</span>
                                        </p>
                                        <p className="mt-1 text-slate-300">
                                            Total emissions in {selectedYear}:{' '}
                                            <span className="font-semibold">
                                                {formattedTotal} tCO₂e
                                            </span>
                                        </p>
                                    </div>
                                )}

                                {!selectedMuni && (
                                    <p className="mt-4 text-[11px] text-slate-400">
                                        Select a municipality to see the total emissions for that LGU
                                        in the chosen year.
                                    </p>
                                )}
                            </div>

                            <div className="rounded-2xl bg-white p-4 text-[11px] text-slate-600 shadow-sm border border-slate-200">
                                <p className="mb-2 font-semibold text-slate-800">
                                    Emission Intensity Scale (tCO₂e)
                                </p>
                                <ul className="space-y-1">
                                    <li>0–50 (Very Low Emissions)</li>
                                    <li>51–100 (Low Emissions)</li>
                                    <li>101–200 (Moderate Emissions)</li>
                                    <li>201–500 (High Emissions)</li>
                                    <li>500+ (Critical Emissions)</li>
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
