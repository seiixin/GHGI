import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

// helper: URL param (sheet name)
function buildHref(sheetName) {
    return `/quantification?sheet=${encodeURIComponent(sheetName)}`;
}

export default function Quantification({
    auth,
    sections = [],
    activeSheet = null,
    selectedSheetParam = null,
    sheetMeta = null,
    sheetRows = [],
}) {
    const meta = sheetMeta;
    const hasColumns = meta?.columns && meta.columns.length > 0;
    const hasRows = Array.isArray(sheetRows) && sheetRows.length > 0;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-slate-800">
                    Quantification Sheets
                </h2>
            }
        >
            <Head title="Quantification Sheets" />

            <p className="max-w-3xl text-sm text-slate-600">
                The inventory workbook is organized into a series of
                sector-specific worksheets. The list on the left mirrors the
                main tabs of the original spreadsheet. Select a sheet to see its
                structure and sample data.
            </p>

            {/* Walang naka-config sa DB */}
            {!sections.length && (
                <div className="mt-6 rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-500">
                    No quantification sheets are defined yet. Please configure
                    them in the database (quantification_sheet_groups /
                    quantification_sheets).
                </div>
            )}

            {sections.length > 0 && (
                <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    {/* LEFT: list of sheet groups / tabs */}
                    <div className="space-y-4">
                        {sections.map((section) => (
                            <div
                                key={section.title}
                                className="rounded-lg bg-white p-4 shadow-sm border border-slate-200/70"
                            >
                                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                                    {section.title}
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    {section.items.map((name) => {
                                        const isActive =
                                            activeSheet &&
                                            activeSheet.name === name;

                                        return (
                                            <li key={name}>
                                                <Link
                                                    href={buildHref(name)}
                                                    className={
                                                        'block rounded px-2 py-1 text-xs sm:text-sm underline decoration-slate-300 decoration-1 underline-offset-2 hover:text-emerald-700 hover:decoration-emerald-600 ' +
                                                        (isActive
                                                            ? 'bg-emerald-50 font-semibold text-emerald-800'
                                                            : '')
                                                    }
                                                >
                                                    {name}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* RIGHT: sheet "preview" / context panel */}
                    <div className="rounded-lg bg-white p-4 sm:p-5 shadow-sm border border-slate-200/70 min-h-[260px]">
                        {!activeSheet && (
                            <div className="h-full flex flex-col items-center justify-center text-center text-xs text-slate-500">
                                <div className="mb-2 text-sm font-medium text-slate-600">
                                    No sheet selected
                                </div>
                                <p className="max-w-sm">
                                    Click on any sheet name on the left to view
                                    its context and a sample worksheet layout.
                                </p>
                            </div>
                        )}

                        {activeSheet && (
                            <div className="space-y-4">
                                {/* Sheet header */}
                                <div className="flex flex-col gap-1">
                                    {meta?.category && (
                                        <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-700">
                                            {meta.category}
                                        </div>
                                    )}
                                    <h3 className="text-base sm:text-lg font-semibold text-slate-800">
                                        {activeSheet.name}
                                    </h3>
                                    {activeSheet.group_name && (
                                        <div className="text-[11px] inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                            Part of: {activeSheet.group_name}
                                        </div>
                                    )}
                                </div>

                                {/* Sheet context / description */}
                                {meta?.purpose && (
                                    <div className="text-xs sm:text-sm text-slate-600">
                                        {meta.purpose}
                                    </div>
                                )}

                                {/* Sheet-like table preview with real sample data */}
                                {hasColumns && (
                                    <div className="mt-2 rounded-md border border-slate-200 overflow-hidden">
                                        <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                                            Sample Worksheet Layout
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full border-t border-slate-200 text-[11px] sm:text-xs">
                                                <thead className="bg-slate-50/80">
                                                    <tr>
                                                        {meta.columns.map(
                                                            (col) => (
                                                                <th
                                                                    key={col}
                                                                    className="border-b border-slate-200 px-2 py-1.5 text-left font-semibold text-slate-600"
                                                                >
                                                                    {col}
                                                                </th>
                                                            ),
                                                        )}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {hasRows
                                                        ? sheetRows.map(
                                                              (row, idx) => (
                                                                  <tr
                                                                      key={
                                                                          row.id ??
                                                                          idx
                                                                      }
                                                                      className="even:bg-slate-50/40"
                                                                  >
                                                                      {meta.columns.map(
                                                                          (
                                                                              col,
                                                                              cIdx,
                                                                          ) => (
                                                                              <td
                                                                                  key={
                                                                                      col +
                                                                                      cIdx
                                                                                  }
                                                                                  className="border-t border-slate-100 px-2 py-1 text-[11px] text-slate-700"
                                                                              >
                                                                                  {row
                                                                                      .values &&
                                                                                  row
                                                                                      .values[
                                                                                          cIdx
                                                                                      ]
                                                                                      ? row
                                                                                            .values[
                                                                                            cIdx
                                                                                        ]
                                                                                      : ''}
                                                                              </td>
                                                                          ),
                                                                      )}
                                                                  </tr>
                                                              ),
                                                          )
                                                        : [1, 2, 3].map(
                                                              (row) => (
                                                                  <tr
                                                                      key={row}
                                                                      className="even:bg-slate-50/40"
                                                                  >
                                                                      {meta.columns.map(
                                                                          (
                                                                              col,
                                                                              idx,
                                                                          ) => (
                                                                              <td
                                                                                  key={
                                                                                      col +
                                                                                      idx
                                                                                  }
                                                                                  className="border-t border-slate-100 px-2 py-1 text-slate-500"
                                                                              >
                                                                                  <span className="inline-flex h-4 min-w-[40px] rounded bg-slate-100/80" />
                                                                              </td>
                                                                          ),
                                                                      )}
                                                                  </tr>
                                                              ),
                                                          )}
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="border-t border-slate-200 bg-slate-50 px-3 py-2 text-[10px] text-slate-500">
                                            The values shown here are sample
                                            entries from the database for this
                                            sheet. Replace them with official
                                            inventory data as needed.
                                        </div>
                                    </div>
                                )}

                                {/* Kapag may query param pero walang match sa DB */}
                                {selectedSheetParam && !activeSheet && (
                                    <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                                        Sheet &quot;{selectedSheetParam}
                                        &quot; is not recognized in the
                                        configured quantification sheets.
                                    </div>
                                )}

                                {!meta && (
                                    <div className="mt-3 rounded-md border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
                                        No layout metadata found in
                                        quantification_sheet_layouts /
                                        quantification_sheet_columns for this
                                        sheet. You can continue using the
                                        workbook as reference while this is
                                        being configured.
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
