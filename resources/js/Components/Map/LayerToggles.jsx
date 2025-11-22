import React from 'react';

export default function LayerToggles({ layers = [], value = [], onChange }) {
    const toggle = (slug) => {
        if (!onChange) return;

        if (value.includes(slug)) {
            onChange(value.filter((s) => s !== slug));
        } else {
            onChange([...value, slug]);
        }
    };

    return (
        <div className="pointer-events-auto rounded-lg border border-slate-200 bg-white/95 p-3 shadow-sm text-xs text-slate-700 space-y-2">
            <div className="font-semibold text-[11px] uppercase tracking-wide text-slate-500">
                Layers
            </div>
            <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                {layers.length ? (
                    layers.map((layer) => (
                        <label
                            key={layer.slug}
                            className="flex items-center gap-2"
                        >
                            <input
                                type="checkbox"
                                className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                                checked={value.includes(layer.slug)}
                                onChange={() => toggle(layer.slug)}
                            />
                            <span className="text-[11px] text-slate-700">
                                {layer.name}
                            </span>
                        </label>
                    ))
                ) : (
                    <p className="text-[11px] text-slate-400">
                        No extra layers configured.
                    </p>
                )}
            </div>
        </div>
    );
}
