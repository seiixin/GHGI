import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import SheetViewer from './SheetViewer';

export default function WorkbookShow({
    auth,
    workbook,
    sheetGroups = [],
    initialSheet = null,
}) {
    const [activeSheet, setActiveSheet] = useState(initialSheet);
    const [columns, setColumns] = useState(initialSheet?.columns || []);
    const [rows, setRows] = useState(initialSheet?.rows || []);
    const { url } = usePage();

    const loadSheet = async (sheetId) => {
        try {
            const response = await window.axios.get(
                route('quantification.workbooks.sheet-data', [workbook.id, sheetId]),
            );
            const payload = response.data;

            setActiveSheet(payload.sheet);
            setColumns(payload.columns || []);
            setRows(payload.rows || []);
        } catch (error) {
            console.error('Failed to load sheet data', error);
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-slate-800">
                    Inventory {workbook.year}
                </h2>
            }
        >
            <Head title={`Workbook ${workbook.year}`} />

            <div className="flex flex-col gap-4 lg:flex-row">
                {/* Left sidebar: sheet groups */}
                <aside className="w-full max-w-xs flex-shrink-0 space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between gap-2">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800">
                                    Sheets
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Click a sheet to view its table.
                                </p>
                            </div>
                            <Link
                                href={route('quantification.workbooks.index')}
                                className="text-xs text-slate-500 hover:text-slate-800"
                            >
                                Back
                            </Link>
                        </div>

                        <div className="mt-3 space-y-3 text-xs">
                            {sheetGroups.map((group) => (
                                <div key={group.id || group.slug}>
                                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                                        {group.name}
                                    </div>
                                    <div className="mt-1 space-y-0.5">
                                        {group.sheets.map((sheet) => (
                                            <button
                                                key={sheet.id}
                                                type="button"
                                                onClick={() => loadSheet(sheet.id)}
                                                className={
                                                    'block w-full rounded-md px-2 py-1 text-left ' +
                                                    (activeSheet && activeSheet.id === sheet.id
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'text-slate-700 hover:bg-slate-50')
                                                }
                                            >
                                                <span className="text-[11px] font-medium">
                                                    {sheet.name}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main content: sheet viewer */}
                <main className="flex-1">
                    <SheetViewer sheet={activeSheet} columns={columns} rows={rows} />
                </main>
            </div>
        </AuthenticatedLayout>
    );
}
