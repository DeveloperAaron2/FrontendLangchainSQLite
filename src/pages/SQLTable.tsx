import { useState, useEffect } from "react";

export default function SQLTable() {
    const [sqlTable, setSqlTable] = useState<{
        table_name?: string;
        columns: string[];
        rows: any[];
        count?: number;
    } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';
    const fetchTableData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${BASE_URL}/get-columns`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Error al obtener los datos de la tabla');
            }

            const data = await response.json();
            setSqlTable(data.columns);
            setError(null);
        } catch (err) {
            console.error('Error:', err);
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchTableData();
    }, [BASE_URL]);

    if (loading) {
        return (
            <div className="relative bg-white/70 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-8">
                <div className="flex flex-col items-center justify-center py-12">
                    <div className="relative">
                        <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="mt-4 text-sm font-medium text-indigo-900">Cargando datos...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="relative bg-white/70 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-8">
                <div className="text-center py-12">
                    <p className="text-red-600 font-medium">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative bg-white/70 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-8">
            {sqlTable && sqlTable.columns && sqlTable.columns.length > 0 ? (
                <div className="space-y-3 animate-fade-in-up">
                    <div className="flex items-center justify-between px-1">
                        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                            Vista Previa ({sqlTable.count || sqlTable.rows.length} filas)
                        </h2>
                        <span className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                            <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                        </span>
                    </div>
                    <div className="group relative">
                        <div className="relative bg-white rounded-xl border border-slate-200 overflow-hidden">
                            <div className="overflow-x-auto max-h-96">
                                <table className="w-full text-sm">
                                    <thead className="bg-slate-50 sticky top-0">
                                        <tr>
                                            {sqlTable.columns.map((col, idx) => (
                                                <th
                                                    key={idx}
                                                    className="px-4 py-3 text-left font-semibold text-slate-700 border-b border-slate-200"
                                                >
                                                    {col}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sqlTable.rows.map((row, rowIdx) => (
                                            <tr
                                                key={rowIdx}
                                                className="hover:bg-indigo-50/50 transition-colors border-b border-slate-100 last:border-0"
                                            >
                                                {row.map((cell: any, cellIdx: number) => (
                                                    <td
                                                        key={cellIdx}
                                                        className="px-4 py-3 text-slate-600"
                                                    >
                                                        {cell !== null && cell !== undefined ? String(cell) : '-'}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-slate-500">No hay datos disponibles</p>
                </div>
            )}
        </div>
    );
}