import { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

function Login() {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');

    async function iniciarSesion(evento) {
        evento.preventDefault();
        setError('');

        try {
            await signInWithEmailAndPassword(
                auth, correo, contrasena
            );

        } catch (error) {
            console.error(error);
            setError('No se pudo iniciar sesión. Revisa tus credenciales.');
        }
    }

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-5">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">

                            <h2 className="h4 mb-3">
                                Acceso de administrador
                            </h2>

                            <p className="text-secondary">
                                Inicia sesión para gestionar el catálogo.
                            </p>

                            <form onSubmit={iniciarSesion}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Correo electrónico
                                    </label>
                                    <input
                                        className="form-control"
                                        type="email"
                                        value={correo}
                                        onChange={(e) => setCorreo(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Contraseña
                                    </label>
                                    <input
                                        className="form-control"
                                        type="password"
                                        value={contrasena}
                                        onChange={(e) => setContrasena(e.target.value)}
                                        required
                                    />
                                </div>

                                {error && (
                                    <div className="alert alert-danger">
                                        {error}
                                    </div>
                                )}

                                <button
                                    className="btn btn-success w-100"
                                    type="submit"
                                >
                                    Iniciar sesión
                                </button>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;