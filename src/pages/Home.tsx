import { Link } from 'react-router-dom';

export default function Home() {
    return (

        <div className="flex flex-col items-center justify-center min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-indigo-50">

            <div className="text-center space-y-8 p-8 animate-fade-in">
                <h1 className="text-6xl font-extrabold tracking-tight text-slate-900">
                    Web<span className="text-indigo-600">SQLite</span>
                </h1>

                <p className="text-lg md:text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
                    Transforma tu lenguaje natural en consultas SQL precisas de forma instantánea.
                </p>

                <div className="pt-6">
                    <Link
                        to="/SQLPage"
                        className="group relative inline-flex items-center px-10 py-4 bg-slate-900 text-white font-medium rounded-full hover:bg-indigo-600 transform hover:-translate-y-1 transition-all duration-300 shadow-[0_10px_20px_rgba(79,70,229,0.2)]"
                    >
                        Comenzar ahora
                    </Link>
                </div>
            </div>
        </div>
    );
}