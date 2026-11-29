import { useState, useEffect } from 'react';
import ListaProductos from './components/ListaProductos';
import FormularioLibro from './components/FormularioLibro';
import Login from './components/Login';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const UID_ADMIN = 'jfo6YDnjLnMlSwV1Mzp2RHoadjZ2';

function App() {
    const [vista, setVista] = useState('tienda');
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cancelarSuscripcion = onAuthStateChanged(auth, (usuarioActual) => {
            setUsuario(usuarioActual);
            setCargando(false);
        });

        return cancelarSuscripcion;
    }, []);

    async function cerrarSesion() {
        try {
            await signOut(auth);
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    }

    const esAdministrador = usuario?.uid === UID_ADMIN;

    return (
        <div>
            <header className="bg-success text-white py-3">
                <div className="container d-flex flex-wrap
                    justify-content-between align-items-center gap-3">

                    <h1 className="h4 mb-0">
                        Librería
                    </h1>

                    <nav className="d-flex gap-2">
                        <button
                            className="btn btn-outline-light btn-sm"
                            onClick={() => setVista('tienda')}
                        >
                            Tienda
                        </button>

                        <button
                            className="btn btn-outline-light btn-sm"
                            onClick={() => setVista('administracion')}
                        >
                            Administración
                        </button>
                    </nav>
                </div>
            </header>

            {vista === 'tienda' && <ListaProductos />}

            {vista === 'administracion' && (
                cargando ? (
                    <p className="text-center mt-4">Cargando...</p>
                ) : esAdministrador ? (
                    <div>
                        <div className="container mt-3 text-end">
                            <button
                                className="btn btn-outline-secondary btn-sm"
                                onClick={cerrarSesion}
                            >
                                Cerrar sesión
                            </button>
                        </div>

                        <FormularioLibro />
                    </div>
                ) : usuario ? (
                    <div className="container py-4">
                        <p>No tienes permisos de administrador.</p>
                        <button
                            className="btn btn-secondary"
                            onClick={cerrarSesion}
                        >
                            Cerrar sesión
                        </button>
                    </div>
                ) : (
                    <Login />
                )
            )}
        </div>
    );
}

export default App;