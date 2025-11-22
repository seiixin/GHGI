import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

// High-contrast layer types (for dropdown)
const LAYER_PRESETS = [
    {
        key: 'survey-area',
        label: 'Survey Area (Laguna boundary)',
        name: 'Survey Area',
        slug: 'survey-area',
        // vivid blue
        color: '#3B82F6',
    },
    {
        key: 'agriculture',
        label: 'Agriculture',
        name: 'Agriculture',
        slug: 'agriculture',
        // vivid green
        color: '#22C55E',
    },
    {
        key: 'stationary-residential',
        label: 'Stationary Combustion – Residential',
        name: 'Stationary Combustion – Residential',
        slug: 'stationary-combustion-residential',
        // bright orange
        color: '#F97316',
    },
    {
        key: 'stationary-commercial',
        label: 'Stationary Combustion – Commercial',
        name: 'Stationary Combustion – Commercial',
        slug: 'stationary-combustion-commercial',
        // deep amber / brownish
        color: '#92400E',
    },
    {
        key: 'mobile-transport',
        label: 'Mobile Combustion – Transport',
        name: 'Mobile Combustion – Transport',
        slug: 'mobile-combustion-transport',
        // strong red
        color: '#EF4444',
    },
    {
        key: 'electricity-residential',
        label: 'Electricity – Residential',
        name: 'Electricity – Residential',
        slug: 'electricity-residential',
        // strong yellow
        color: '#EAB308',
    },
    {
        key: 'electricity-commercial',
        label: 'Electricity – Commercial',
        name: 'Electricity – Commercial',
        slug: 'electricity-commercial',
        // cyan / teal
        color: '#06B6D4',
    },
    {
        key: 'waste-wastewater',
        label: 'Waste & Wastewater',
        name: 'Waste & Wastewater',
        slug: 'waste-wastewater',
        // purple
        color: '#A855F7',
    },
    {
        key: 'custom',
        label: 'Custom layer (manual name/slug)',
        name: '',
        slug: '',
        color: '',
    },
];

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',
        description: '',
        sector_id: '',
        color: '',
        geojson: '',
        is_active: true,
    });

    const [selectedPreset, setSelectedPreset] = useState('');
    const isCustom = selectedPreset === 'custom';

    // auto-generate slug from name only for custom
    useEffect(() => {
        if (!isCustom) return;
        if (!data.name) return;

        const slug = data.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');

        setData('slug', slug);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.name, isCustom]);

    const handlePresetChange = (e) => {
        const key = e.target.value;
        setSelectedPreset(key);

        const preset = LAYER_PRESETS.find((p) => p.key === key);

        if (!preset) {
            // reset fields
            setData('name', '');
            setData('slug', '');
            setData('color', '');
            return;
        }

        if (key === 'custom') {
            // allow manual typing
            setData('name', '');
            setData('slug', '');
            setData('color', '');
        } else {
            // apply preset values
            setData('name', preset.name);
            setData('slug', preset.slug);
            setData('color', preset.color || '');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('geo-layers.store'));
    };

    const handleGeoJsonUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
            const text = evt.target?.result;
            if (typeof text === 'string') {
                setData('geojson', text);
            }
        };
        reader.readAsText(file);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-slate-800">New GeoJSON Layer</h2>}
        >
            <Head title="New GeoJSON Layer" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl space-y-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between gap-4">
                        <p className="text-sm text-slate-600">
                            Create a new GeoJSON layer. Choose a preset type (Survey Area,
                            Agriculture, etc.) or define a custom layer, then paste or upload a full GeoJSON
                            <code className="mx-1 rounded bg-slate-100 px-1 py-0.5 text-[11px]">
                                FeatureCollection
                            </code>
                            .
                        </p>
                        <Link
                            href={route('geo-layers.index')}
                            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700 hover:bg-slate-50"
                        >
                            Back to list
                        </Link>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                        {/* Layer type dropdown */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Layer Type
                                </label>
                                <select
                                    value={selectedPreset}
                                    onChange={handlePresetChange}
                                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                                >
                                    <option value="">Select layer type</option>
                                    {LAYER_PRESETS.map((preset) => (
                                        <option key={preset.key} value={preset.key}>
                                            {preset.label}
                                        </option>
                                    ))}
                                </select>
                                <p className="mt-1 text-[11px] text-slate-500">
                                    Presets will auto-fill the name, slug, and default color. Choose
                                    &quot;Custom layer&quot; to manually define your own.
                                </p>
                            </div>

                            <div className="flex items-end gap-3">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                        Color (optional)
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="#3B82F6"
                                        value={data.color}
                                        onChange={(e) => setData('color', e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                                    />
                                    {errors.color && (
                                        <p className="mt-1 text-[11px] text-rose-600">
                                            {errors.color}
                                        </p>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 pb-1 pt-5">
                                    <input
                                        id="is_active"
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="h-4 w-4 rounded border-slate-400 text-emerald-600 focus:ring-emerald-500"
                                    />
                                    <label
                                        htmlFor="is_active"
                                        className="text-xs font-medium text-slate-700"
                                    >
                                        Active (visible in map)
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Name + Slug */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    disabled={!isCustom && !!selectedPreset}
                                    className={`mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 ${
                                        !isCustom && !!selectedPreset
                                            ? 'bg-slate-50 text-slate-500'
                                            : ''
                                    }`}
                                />
                                {errors.name && (
                                    <p className="mt-1 text-[11px] text-rose-600">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    Slug
                                </label>
                                <input
                                    type="text"
                                    value={data.slug}
                                    onChange={(e) => setData('slug', e.target.value)}
                                    disabled={!isCustom && !!selectedPreset}
                                    className={`mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500 ${
                                        !isCustom && !!selectedPreset
                                            ? 'bg-slate-50 text-slate-500'
                                            : ''
                                    }`}
                                />
                                {errors.slug && (
                                    <p className="mt-1 text-[11px] text-rose-600">{errors.slug}</p>
                                )}
                                <p className="mt-1 text-[11px] text-slate-500">
                                    Used as the unique identifier in the map (e.g.{' '}
                                    <code>survey-area</code>, <code>agriculture</code>).
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                Description (optional)
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={2}
                                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                            />
                            {errors.description && (
                                <p className="mt-1 text-[11px] text-rose-600">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* GeoJSON + upload */}
                        <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                                    GeoJSON (FeatureCollection)
                                </label>
                                <textarea
                                    value={data.geojson}
                                    onChange={(e) => setData('geojson', e.target.value)}
                                    rows={10}
                                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-emerald-500 focus:outline-none focus:ring-emerald-500"
                                    placeholder='{"type":"FeatureCollection","features":[ ... ]}'
                                />
                                {errors.geojson && (
                                    <p className="mt-1 text-[11px] text-rose-600">
                                        {errors.geojson}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
                                <p className="font-semibold text-slate-700">
                                    Upload .geojson file
                                </p>
                                <input
                                    type="file"
                                    accept=".geojson,application/json"
                                    onChange={handleGeoJsonUpload}
                                    className="block w-full text-xs text-slate-700 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-emerald-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:text-white hover:file:bg-emerald-700"
                                />
                                <p className="text-[11px] text-slate-500">
                                    The contents of the uploaded file will be copied into the GeoJSON
                                    textarea. You can still edit it before saving.
                                </p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-3 pt-2">
                            <Link
                                href={route('geo-layers.index')}
                                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-full bg-emerald-600 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60"
                            >
                                {processing ? 'Saving...' : 'Save Layer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
