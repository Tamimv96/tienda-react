import { useState, useRef } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

function FormularioLibro() {
    const [nombre, setNombre] = useState('');
    const [autor, setAutor] = useState('');
    const [precio, setPrecio] = useState('');
    const [imagen, setImagen] = useState(null);

    const [, forzarActualizacion] = useState(0);

    // Configuración del validador
    const validador = useRef(new SimpleReactValidator({
        className: 'text-danger small mt-1',
        messages: {
            required: 'Este campo es obligatorio.',
            numeric: 'Debe ingresar un número.',
            min: 'El precio debe ser mayor que cero.'
        }
    }));

    async function registrarLibro(evento) {
        evento.preventDefault();

        if (validador.current.allValid()) {
            try {
                let imagenUrl = '';

                if (imagen && import.meta.env.DEV) {
                    const referenciaImagen = ref(
                        storage,
                        `portadas/${crypto.randomUUID()}-${imagen.name}`
                    );

                    await uploadBytes(referenciaImagen, imagen);

                    imagenUrl = await getDownloadURL(referenciaImagen);
                }

                const nuevoLibro = {
                    nombre: nombre,
                    autor: autor,
                    precio: Number(precio)
                };

                await addDoc(collection(db, 'libros'), nuevoLibro);

                if (imagenUrl) {
                    localStorage.setItem(
                        `portada-${nuevoLibro.nombre}`,
                        imagenUrl
                    );
                }

                alert('Libro registrado correctamente.');

                setNombre('');
                setAutor('');
                setPrecio('');
                setImagen(null);

                evento.target.reset();

                validador.current.hideMessages();

            } catch (error) {
                console.error('Error al registrar el libro:', error);
                alert('No se pudo registrar el libro.');
            }

        } else {
            validador.current.showMessages();
            forzarActualizacion(valor => valor + 1);
        }
    }
    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">

                    <div className="card shadow-sm">
                        <div className="card-body p-4">

                            <h2 className="h4 mb-4">
                                Registrar nuevo libro
                            </h2>

                            <form onSubmit={registrarLibro}>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Título del libro
                                    </label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                    />
                                    {validador.current.message(
                                        'nombre', nombre, 'required'
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Autor
                                    </label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={autor}
                                        onChange={(e) => setAutor(e.target.value)}
                                    />
                                    {validador.current.message(
                                        'autor', autor, 'required'
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Precio
                                    </label>
                                    <input
                                        className="form-control"
                                        type="number"
                                        value={precio}
                                        onChange={(e) => setPrecio(e.target.value)}
                                    />
                                    {validador.current.message(
                                        'precio', precio, 'required|numeric|min:1,num'
                                    )}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Portada del libro
                                    </label>

                                    <input
                                        className="form-control"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setImagen(e.target.files[0] || null)}
                                    />
                                </div>

                                <button
                                    className="btn btn-success w-100"
                                    type="submit"
                                >
                                    Registrar libro
                                </button>
                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default FormularioLibro;