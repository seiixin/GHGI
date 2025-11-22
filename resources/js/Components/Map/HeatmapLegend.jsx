import React from 'react';

export default function HeatmapLegend({ lowLabel = 'Low', mediumLabel = 'Medium', highLabel = 'High' }) {
    return (
        <div className="pointer-events-auto rounded-lg border border-slate-200 bg-white/95 p-3 shadow-sm text-xs text-slate-700">
            <div className="font-semibold mb-1 text-[11px] uppercase tracking-wide text-slate-500">
                Emission Index
            </div>
            <div className="flex items-center gap-2">
                <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-500" />
                <div className="flex justify-between w-full text-[10px] text-slate-500">
                    <span>{lowLabel}</span>
                    <span>{mediumLabel}</span>
                    <span>{highLabel}</span>
                </div>
            </div>
        </div>
    );
}
