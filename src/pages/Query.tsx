import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Query() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [sqlTable, setSqlTable] = useState<{ columns: string[], rows: any[], count?: number } | null>(null);
    const [answer, setAnswer] = useState<string>('');

    const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(`${BASE_URL}/get-sql-query`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`Error en get-sql-query: ${errorData.detail || response.statusText}`);
            }

            const data = await response.json();
            setResult(data.sql_query);

            const response2 = await fetch(`${BASE_URL}/get-sql-table`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query: data.sql_query }),
            });
            const data2 = await response2.json();
            if (!response2.ok) {
                const errorData2 = await response2.json();
                console.error('Error en get-sql-table:', errorData2);
            } else {
                setSqlTable(data2.sql_table);
                console.log('SQL Table:', data2.sql_table);
            }

            const response3 = await fetch(`${BASE_URL}/get-answer`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query: query,
                    result: JSON.stringify(data2.sql_table)
                }),
            });
            const data3 = await response3.json();
            if (!response3.ok) {
                console.error('Error en get-human-answer:', data3);
            } else {
                setAnswer(data3.human_answer);
                console.log('Answer:', data3.human_answer);
            }
        } catch (error) {
            console.error('Error:', error);
            setResult(`Error: ${error instanceof Error ? error.message : 'Error al procesar la consulta'}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-indigo-50 p-6 md:p-12">
            <div className="max-w-3xl mx-auto">

                {/* Cabecera simplificada y elegante */}
                <div className="mb-10 flex justify-between items-center">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                        Query<span className="text-indigo-600">Studio</span>
                    </h1>
                    <Link
                        to="/"
                        className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-2"
                    >
                        <span>←</span> Volver al inicio
                    </Link>
                </div>

                <div className="relative bg-white/70 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-8">

                    {/* Loader Mejorado: Glassmorphism Effect */}
                    {loading && (
                        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-3xl transition-all">
                            <div className="relative">
                                <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                                <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-b-indigo-400 rounded-full animate-ping opacity-20"></div>
                            </div>
                            <p className="mt-4 text-sm font-medium text-indigo-900 animate-pulse">Analizando lenguaje natural...</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="query" className="block text-sm font-semibold text-slate-700 mb-3 ml-1">
                                ¿Qué quieres consultar hoy?
                            </label>
                            <textarea
                                id="query"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all resize-none text-slate-800 placeholder:text-slate-400"
                                rows={4}
                                placeholder="Ej: Muestra los 10 productos más vendidos este mes..."
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all disabled:opacity-50"
                        >
                            {!loading && 'Generar Consulta SQL'}
                        </button>
                    </form>

                    {/* Resultado: Estética de Terminal moderna */}
                    {result && (
                        <div className="mt-10 space-y-3 animate-fade-in-up">
                            <div className="flex items-center justify-between px-1">
                                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">SQL Generado</h2>
                                <span className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                                </span>
                            </div>
                            <div className="group relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition"></div>
                                <div className="relative bg-slate-900 rounded-xl p-5 overflow-x-auto border border-slate-800">
                                    <pre className="text-sm font-mono leading-relaxed">
                                        <code className="text-indigo-300">{result}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    )}
                    {sqlTable && sqlTable.columns && sqlTable.columns.length > 0 && (
                        <div className="mt-10 space-y-3 animate-fade-in-up">
                            <div className="flex items-center justify-between px-1">
                                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                                    Resultados ({sqlTable.count || sqlTable.rows.length} filas)
                                </h2>
                                <span className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                                </span>
                            </div>
                            <div className="group relative">
                                {/* <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition"></div> */}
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
                    )}
                    {answer && (
                        <div className="mt-8">
                            <h3 className="text-lg font-semibold text-slate-700 mb-3">Respuesta</h3>
                            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
                                <p className="text-indigo-900">{answer}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
