import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function WorkbookIndex({ auth, workbooks = [] }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-slate-800">Quantification Workbooks</h2>}
        >
            <Head title="Quantification Workbooks" />

            <div className="space-y-4">
                <p className="text-sm text-slate-600 max-w-3xl">
                    Each workbook represents a full inventory year with all sectoral sheets and summary
                    tables. These views mirror the LGU&apos;s Excel-based GHGI workbook.
                </p>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {workbooks.length ? (
                        workbooks.map((wb) => (
                            <Link
                                key={wb.id}
                                href={route('quantification.workbooks.show', wb.id)}
                                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-emerald-300 hover:shadow-md"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700">
                                            Inventory {wb.year}
                                        </h3>
                                        {wb.is_active && (
                                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                                Active
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                                        {wb.title || 'No description provided.'}
                                    </p>
                                </div>

                                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                                    <span>{wb.coverage || 'City-wide'}</span>
                                    {typeof wb.filled_ratio === 'number' && (
                                        <span>{Math.round(wb.filled_ratio * 100)}% filled</span>
                                    )}
                                </div>
                            </Link>
                        ))
                    ) : (
                        <p className="text-sm text-slate-500">
                            No workbooks configured yet.
                        </p>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
