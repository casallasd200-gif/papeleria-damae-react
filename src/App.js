
import { useState } from 'react';
import './App.css';

// Productos de Papelería DAMAE
const productos = [
  {
    id: 1,
    nombre: 'Cuaderno',
    descripcion: 'Ideal para tus actividades académicas.',
    categoria: 'Escolares',
    imagen: '📓'
  },
  {
    id: 2,
    nombre: 'Lápiz',
    descripcion: 'Un elemento esencial para escribir.',
    categoria: 'Escolares',
    imagen: '✏️'
  },
  {
    id: 3,
    nombre: 'Colores',
    descripcion: 'Para darle vida a tus actividades.',
    categoria: 'Escolares',
    imagen: '🖍️'
  },
  {
    id: 4,
    nombre: 'Regla',
    descripcion: 'Ideal para realizar medidas y trazos.',
    categoria: 'Escolares',
    imagen: '📏'
  },
  {
    id: 5,
    nombre: 'Resma de papel',
    descripcion: 'Papel para imprimir y trabajar.',
    categoria: 'Oficina',
    imagen: '📄'
  },
  {
    id: 6,
    nombre: 'Grapadora',
    descripcion: 'Para organizar documentos.',
    categoria: 'Oficina',
    imagen: '📎'
  },
  {
    id: 7,
    nombre: 'Tijeras',
    descripcion: 'Útiles para cortar diferentes materiales.',
    categoria: 'Miscelánea',
    imagen: '✂️'
  },
  {
    id: 8,
    nombre: 'Cinta adhesiva',
    descripcion: 'Para pegar y organizar materiales.',
    categoria: 'Miscelánea',
    imagen: '📦'
  }
];

function App() {

  // Estados de la aplicación
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  // Contar los productos agregados al carrito
  const cantidadCarrito = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  // Agregar productos al carrito
  const agregarAlCarrito = (producto) => {
  setCarrito((carritoActual) => {

    const productoExistente = carritoActual.find(
      (item) => item.id === producto.id
    );

    let nuevoCarrito;

    if (productoExistente) {
      nuevoCarrito = carritoActual.map((item) =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );
    } else {
      nuevoCarrito = [
        ...carritoActual,
        { ...producto, cantidad: 1 }
      ];
    }

    console.log('Carrito actualizado:', nuevoCarrito);

    return nuevoCarrito;
  });
};

  // Filtrar productos por nombre y categoría
  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoriaSeleccionada === 'Todas' ||
      producto.categoria === categoriaSeleccionada;

    return coincideBusqueda && coincideCategoria;
  });

  // Quitar un producto del carrito
  const quitarDelCarrito = (id) => {
    setCarrito((carritoActual) =>
      carritoActual.filter((producto) => producto.id !== id)
    );
  };

  return (
    <div className="pagina">

      <header className="encabezado">
        <div>
          <h1>Papelería DAMAE</h1>
          <p>Todo lo que necesitas para estudiar y trabajar.</p>
        </div>

        <button
          className="boton-carrito"
          onClick={() => setMostrarCarrito(!mostrarCarrito)}
        >
          Mi carrito PRUEBA ({cantidadCarrito})
        
        </button>
        <p>
  Prueba: {carrito.length} productos diferentes /
  {cantidadCarrito} unidades en total
</p>
      </header>

  {/* Carrito de compras */}
      {mostrarCarrito && (
        <section className="carrito-panel">
          <h2>Mi carrito de compras</h2>

          {carrito.length === 0 ? (
            <p>Tu carrito está vacío.</p>
          ) : (
            <ul className="lista-carrito">
              {carrito.map((producto) => (
                <li key={producto.id}>
                  <span>
                    {producto.imagen} {producto.nombre}
                    {' '} - Cantidad: {producto.cantidad}
                  </span>

                  <button
                    className="boton-quitar"
                    onClick={() => quitarDelCarrito(producto.id)}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      
      <main>

        {/* Buscador */}
        <section className="buscador">
          <h2>Encuentra tus productos</h2>

          <input
            type="text"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
          />
        </section>

        {/* Categorías */}
        <section className="categorias">
          <h2>Nuestras categorías</h2>

          <div className="lista-categorias">

            <button
              className={categoriaSeleccionada === 'Todas' ? 'categoria-activa' : ''}
              onClick={() => setCategoriaSeleccionada('Todas')}
            >
              Todas
            </button>

            <button
              className={categoriaSeleccionada === 'Escolares' ? 'categoria-activa' : ''}
              onClick={() => setCategoriaSeleccionada('Escolares')}
            >
              Escolares
            </button>

            <button
              className={categoriaSeleccionada === 'Oficina' ? 'categoria-activa' : ''}
              onClick={() => setCategoriaSeleccionada('Oficina')}
            >
              Oficina
            </button>

            <button
              className={categoriaSeleccionada === 'Miscelánea' ? 'categoria-activa' : ''}
              onClick={() => setCategoriaSeleccionada('Miscelánea')}
            >
              Miscelánea
            </button>

          </div>
        </section>

        

        {/* Productos */}
        <section className="productos">
          <h2>Nuestros productos</h2>

          <div className="lista-productos">

            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((producto) => (
                <div className="tarjeta-producto" key={producto.id}>

                  <div className="imagen-producto">
                    {producto.imagen}
                  </div>

                  <h3>{producto.nombre}</h3>

                  <p>{producto.descripcion}</p>

                  <span>Precio por definir</span>

                  <button
                    className="boton-agregar"
                    onClick={() => agregarAlCarrito(producto)}
                  >
                    Agregar al carrito
                  </button>

                </div>
              ))
            ) : (
              <p>No se encontraron productos.</p>
            )}

          </div>
        </section>

      </main>

    </div>
  );
}

export default App;
