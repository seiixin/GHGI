import React from 'react';

export default function SheetViewer({ sheet, columns = [], rows = [] }) {
    if (!sheet) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                Select a sheet to view its data.
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-3">
                <h3 className="text-sm font-semibold text-slate-800">
                    {sheet.name}
                </h3>
                {sheet.description && (
                    <p className="mt-1 text-xs text-slate-500">
                        {sheet.description}
                    </p>
                )}
            </div>

            <div className="overflow-auto">
                <table className="min-w-full divide-y divide-slate-200 text-xs">
                    <thead className="bg-slate-50">
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.column_order}
                                    className="border-r border-slate-100 px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500"
                                >
                                    {col.column_label}
                                    {col.unit && (
                                        <span className="ml-1 font-normal text-slate-400">
                                            ({col.unit})
                                        </span>
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {rows.length ? (
                            rows.map((row) => (
                                <tr key={row.id}>
                                    {columns.map((col) => {
                                        const cell = row.cells?.find(
                                            (c) => c.column_order === col.column_order,
                                        );

                                        const value =
                                            cell?.value_numeric ??
                                            cell?.value_string ??
                                            '';

                                        return (
                                            <td
                                                key={col.column_order}
                                                className="border-r border-slate-50 px-3 py-1.5 text-[11px] text-slate-700"
                                            >
                                                {value}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={columns.length || 1}
                                    className="px-3 py-6 text-center text-xs text-slate-500"
                                >
                                    No data for this sheet yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
