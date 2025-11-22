import { useEffect, useState } from 'react';

export default function useHeatmapData({ year, mode = 'total', scopeId = null, sectorId = null }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!year) return;

        let isCancelled = false;

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            try {
                const params = {
                    year,
                    mode,
                };
                if (scopeId) params.scope_id = scopeId;
                if (sectorId) params.sector_id = sectorId;

                const response = await window.axios.get('/map/heatmap-data', { params });
                if (!isCancelled) {
                    setData(response.data);
                }
            } catch (err) {
                console.error('Failed to load heatmap data', err);
                if (!isCancelled) {
                    setError('Failed to load data');
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isCancelled = true;
        };
    }, [year, mode, scopeId, sectorId]);

    return { data, loading, error };
}
