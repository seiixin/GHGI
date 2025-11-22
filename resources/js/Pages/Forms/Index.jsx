
    import React from 'react';
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { Head, Link } from '@inertiajs/react';

    export default function Index({ auth, forms = [], note }) {
        const rows = forms || [];

        const renderStatus = (isActive) => {
            const active = Boolean(isActive);
            return (
                <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                        active
                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                            : 'bg-gray-100 text-gray-600 ring-gray-200'
                    }`}
                >
                    {active ? 'Active' : 'Inactive'}
                </span>
            );
        };

        return (
            <AuthenticatedLayout user={auth.user}>
                <Head title="Dynamic Forms" />

                <div className="py-6">
                    <div className="mx-auto max-w-6xl space-y-6 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                                    Forms
                                </h1>
                                <p className="mt-1 text-sm text-gray-500">
                                    Manage dynamic survey / data collection forms used by enumerators.
                                </p>
                                {note && (
                                    <p className="mt-2 text-xs text-amber-600">
                                        {note}
                                    </p>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={route('forms.create')}
                                    className="inline-flex items-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                                >
                                    + New Form
                                </Link>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            <div className="relative overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Title
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Scope
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Fields
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Status
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {rows.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="px-4 py-6 text-center text-sm text-gray-500"
                                                >
                                                    No forms defined yet.
                                                </td>
                                            </tr>
                                        )}

                                        {rows.map((form) => {
                                            const schema = Array.isArray(form.schema)
                                                ? form.schema
                                                : [];

                                            const scope = (() => {
                                                if (form.municipality_name) {
                                                    return form.barangay
                                                        ? `${form.municipality_name}, Brgy. ${form.barangay}`
                                                        : form.municipality_name;
                                                }
                                                if (form.barangay) {
                                                    return `Brgy. ${form.barangay}`;
                                                }
                                                return 'Province-wide';
                                            })();

                                            return (
                                                <tr key={form.id}>
                                                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                                        {form.title}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700">
                                                        {scope}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700">
                                                        {schema.length} field
                                                        {schema.length === 1 ? '' : 's'}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm">
                                                        {renderStatus(form.is_active)}
                                                    </td>
                                                    <td className="px-4 py-3 text-right text-sm text-gray-700">
                                                        <div className="flex justify-end gap-2">
                                                            <Link
                                                                href={route('forms.edit', form.id)}
                                                                className="inline-flex items-center rounded-md border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                                                            >
                                                                Edit
                                                            </Link>
                                                            <Link
                                                                as="button"
                                                                method="delete"
                                                                href={route('forms.destroy', form.id)}
                                                                className="inline-flex items-center rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                                                                onBefore={(event) => {
                                                                    if (
                                                                        !window.confirm(
                                                                            'Delete this form? This cannot be undone.',
                                                                        )
                                                                    ) {
                                                                        event.preventDefault();
                                                                    }
                                                                }}
                                                            >
                                                                Delete
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
