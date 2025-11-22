import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function SurveyIndex({ auth, availableForms = [], recentResponses = [] }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-slate-800">Survey Tasks</h2>}
        >
            <Head title="Survey Tasks" />

            <div className="space-y-8">
                <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800">
                                Available Forms
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 max-w-xl">
                                Forms assigned to you or open for your municipality.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {availableForms.length > 0 ? (
                            availableForms.map((form) => (
                                <Link
                                    key={form.id}
                                    href={route('survey.show', form.id)}
                                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-emerald-300 hover:shadow-md"
                                >
                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700">
                                            {form.title}
                                        </h4>
                                        <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                                            {form.description || 'No description provided.'}
                                        </p>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                                        <span>
                                            {form.municipality_name || 'All LGUs'}
                                            {form.barangay ? ` • ${form.barangay}` : ''}
                                        </span>
                                        <span className="inline-flex items-center text-emerald-600 group-hover:text-emerald-700">
                                            Fill out
                                        </span>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">
                                No available forms at the moment.
                            </p>
                        )}
                    </div>
                </section>

                <section className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                        Recent Responses
                    </h3>
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                        <table className="min-w-full divide-y divide-slate-200 text-sm">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Form
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        LGU / Barangay
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        Date
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white">
                                {recentResponses.length > 0 ? (
                                    recentResponses.map((row) => (
                                        <tr key={row.id}>
                                            <td className="px-4 py-3">
                                                <div className="text-sm font-medium text-slate-800">
                                                    {row.form_title}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-sm text-slate-700">
                                                {row.municipality_name || 'N/A'}
                                                {row.barangay ? ` • ${row.barangay}` : ''}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-slate-600">
                                                {row.submitted_at}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="px-4 py-6 text-center text-sm text-slate-500"
                                        >
                                            No responses yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
