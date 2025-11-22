import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ auth, layers }) {
    const handleDelete = (layer) => {
        if (!confirm(`Delete layer "${layer.name}"? This cannot be undone.`)) {
            return;
        }

        router.delete(route('geo-layers.destroy', layer.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-slate-800">GeoJSON Layers</h2>}
        >
            <Head title="GeoJSON Layers" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl space-y-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between gap-4">
                        <p className="text-sm text-slate-600">
                            Manage GeoJSON layers used by the community-level GHG map. Each layer can
                            store a full GeoJSON FeatureCollection and an optional default color used in
                            the map visualization.
                        </p>
                        <Link
                            href={route('geo-layers.create')}
                            className="inline-flex items-center rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-sm hover:bg-emerald-700"
                        >
                            New Layer
                        </Link>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <table className="min-w-full divide-y divide-slate-200 text-sm">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Name
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Slug
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Color
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Active
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white">
                                {layers.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-4 py-6 text-center text-xs text-slate-500"
                                        >
                                            No layers yet. Click &quot;New Layer&quot; to create one.
                                        </td>
                                    </tr>
                                )}

                                {layers.map((layer) => (
                                    <tr key={layer.id}>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="inline-block h-3 w-3 rounded-sm border border-slate-300"
                                                    style={{ backgroundColor: layer.color || '#e5e7eb' }}
                                                />
                                                <span className="font-medium text-slate-800">
                                                    {layer.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-600">
                                            {layer.slug}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-600">
                                            {layer.color || <span className="text-slate-400">default</span>}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-600">
                                            {layer.is_active ? (
                                                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                                                    Hidden
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right text-xs">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={route('geo-layers.edit', layer.id)}
                                                    className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 hover:bg-slate-50"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(layer)}
                                                    className="rounded-full border border-rose-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-rose-600 hover:bg-rose-50"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
