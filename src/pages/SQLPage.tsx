import { Link, Outlet } from "react-router-dom";

export default function SQLPage() {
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

                {/* Contenido de la página */}
                <div className="space-y-6">
                    <p className="text-lg text-slate-500">
                        Bienvenido a QueryStudio, tu herramienta para generar consultas SQL a partir de lenguaje natural.
                    </p>
                    <p className="text-lg text-slate-500">
                        Simplemente describe lo que quieres consultar y QueryStudio te generará la consulta SQL correspondiente. <br /> Utiliza la sección <span className="font-bold">"Ver tabla"</span> para ver la estructura de la base de datos.
                    </p>
                    <p className="text-sm text-center text-red-500 bg-red-100 p-2 rounded-xl">
                        (Es posible que la primera carga de una consulta tarde unos minutos debido a que el servidor se reinicia si no hay actividad.)
                    </p>
                </div>
            </div>
            <div className="flex justify-center gap-4 mt-10 mb-10">
                <Link to="/SQLPage/query">
                    <button className="w-50 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all disabled:opacity-50">
                        Generar Consulta SQL
                    </button>
                </Link>
                <Link to="/SQLPage/SQLtable">
                    <button className="w-50 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all disabled:opacity-50">
                        Ver Tabla SQL
                    </button>
                </Link>
            </div>
            <Outlet />
        </div>
    );
}