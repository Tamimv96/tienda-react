import { Component } from 'react';
import Producto from './Producto';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

class ListaProductos extends Component {
    constructor(props) {
        super(props);

        this.state = {
            productos: [
                { id: 1, nombre: 'Emma', precio: 30000 },
                { id: 2, nombre: 'Las olas', precio: 15000 },
                { id: 3, nombre: 'La campana de Cristal', precio: 25000 }
            ],
            carrito: []
        };
    }

    async componentDidMount() {
        try {
            const resultado = await getDocs(collection(db, 'libros'));

            const librosFirebase = resultado.docs.map((documento) => ({
                ...documento.data(),
                id: documento.id
            }));

            this.setState((estadoAnterior) => ({
                productos: [
                    ...estadoAnterior.productos.filter(
                        producto => typeof producto.id === 'number'
                    ),
                    ...librosFirebase
                ]
            }));

        } catch (error) {
            console.error('Error al obtener los libros:', error);
        }
    }
    agregarAlCarrito = (producto) => {
        this.setState((estadoAnterior) => ({
            carrito: [...estadoAnterior.carrito, producto]
        }));
    };

    render() {
        return (
            <div className="container py-4">

                <h2 className="h4 mb-4">
                    Catálogo de libros
                </h2>

                <div className="row g-3">
                    {this.state.productos.map((producto) => (
                        <div
                            className="col-12 col-sm-6 col-lg-4"
                            key={producto.id}
                        >
                            <Producto
                                producto={producto}
                                agregarAlCarrito={this.agregarAlCarrito}
                            />
                        </div>
                    ))}
                </div>

                <div className="card mt-4 shadow-sm">
                    <div className="card-body">
                        <h2 className="h5">Carrito de compras</h2>

                        <p className="mb-0">
                            Productos en el carrito: {this.state.carrito.length}
                        </p>
                    </div>
                </div>

            </div>
        );
    }
}

export default ListaProductos;