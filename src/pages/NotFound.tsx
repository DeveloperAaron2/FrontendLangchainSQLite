import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-orange-100">
            <div className="text-center space-y-6 p-8">
                <h1 className="text-9xl font-bold text-gray-800">404</h1>
                <p className="text-2xl text-gray-600">Página no encontrada</p>
                <Link
                    to="/"
                    className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
                >
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
}
