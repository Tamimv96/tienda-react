function Producto({ producto, agregarAlCarrito }) {

    const imagenUrl = import.meta.env.DEV
        ? localStorage.getItem(`portada-${producto.nombre}`)
        : null;

    return (
        <div className="card h-100 shadow-sm">

            {imagenUrl && (
                <img
                    src={imagenUrl}
                    alt={`Portada de ${producto.nombre}`}
                    className="card-img-top"
                    style={{
                        height: '220px',
                        objectFit: 'contain',
                        padding: '15px'
                    }}
                />
            )}

            <div className="card-body">
                <h3 className="card-title h5">
                    {producto.nombre}
                </h3>

                <p className="card-text text-secondary">
                    {producto.autor}
                </p>

                <p className="card-text fw-bold">
                    Precio: ${producto.precio}
                </p>

                <button
                    className="btn btn-success btn-sm"
                    onClick={() => agregarAlCarrito(producto)}
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    );
}

export default Producto;