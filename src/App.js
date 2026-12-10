import React, { useState } from "react";
import "./App.css";

// Lista de productos - Basada en el prototipo y diagrama de clases
// Cada producto tiene: id, nombre, precio, categoria e imagen
const productos = [
  // Categoría Escolares
  { id: 1, nombre: "Cuaderno Norma Resorte", precio: 15000, categoria: "Escolares", imagen: "📓" },
  { id: 2, nombre: "Pack de Lápices Faber-Castell", precio: 5000, categoria: "Escolares", imagen: "✏️" },
  { id: 3, nombre: "Marcadores Sharpie x12", precio: 12000, categoria: "Escolares", imagen: "🖊️" },
  { id: 4, nombre: "Borrador Pelikan M-20", precio: 1000, categoria: "Escolares", imagen: "🧽" },
  { id: 5, nombre: "Cuaderno Norma Tamaño Carta", precio: 13000, categoria: "Escolares", imagen: "📒" },
  // Categoría Oficina
  { id: 6, nombre: "Resaltadores Stabilo x6", precio: 18000, categoria: "Oficina", imagen: "🖍️" },
  { id: 7, nombre: "Cinta Adhesiva", precio: 3500, categoria: "Oficina", imagen: "🧷" },
  { id: 8, nombre: "Grapadora", precio: 22000, categoria: "Oficina", imagen: "📎" },
  // Categoría Miscelánea
  { id: 9, nombre: "Balaca", precio: 2500, categoria: "Miscelánea", imagen: "🎀" },
  { id: 10, nombre: "Moña para el pelo", precio: 1800, categoria: "Miscelánea", imagen: "🎀" },
  { id: 11, nombre: "Paquete de Cauchos para el pelo", precio: 900, categoria: "Miscelánea", imagen: "〰️" },
  { id: 12, nombre: "Bomba / Globo", precio: 500, categoria: "Miscelánea", imagen: "🎈" },
  { id: 13, nombre: "Stickers x12", precio: 2500, categoria: "Miscelánea", imagen: "⭐" },
  { id: 14, nombre: "Pulsera", precio: 1500, categoria: "Miscelánea", imagen: "📿" },
  { id: 15, nombre: "Llavero", precio: 3000, categoria: "Miscelánea", imagen: "🔑" },
  { id: 16, nombre: "Pelota", precio: 4500, categoria: "Miscelánea", imagen: "⚽" },
];

function App() {
  // Estado del carrito - Guarda los productos seleccionados
  const [carrito, setCarrito] = useState([]);
  // Estado para mostrar u ocultar el carrito
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  // Estado del buscador - Guarda lo que escribe el cliente
  const [busqueda, setBusqueda] = useState("");
  // Estado de la categoria seleccionada
  const [categoria, setCategoria] = useState("Todos");

  // Función para agregar un producto al carrito
  // Si ya existe, suma 1 a la cantidad. Si no existe, lo agrega con cantidad 1
  const agregarAlCarrito = (producto) => {
    const existe = carrito.find((item) => item.id === producto.id);
    if (existe) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  // Función para quitar un producto del carrito
  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  // Calcula la cantidad total de productos en el carrito
  const cantidadCarrito = carrito.reduce((total, item) => total + item.cantidad, 0);

  // Calcula el total a pagar - Multiplica precio x cantidad y suma todo
  const totalCarrito = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  );

  // Filtra los productos por buscador y por categoria
  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoria === "Todos" || producto.categoria === categoria;
    return coincideBusqueda && coincideCategoria;
  });

  return (
    <div className="contenedor">
      {/* Encabezado - Logo y botón del carrito */}
      <header className="encabezado">
        <h1>Papelería Damae</h1>
        <button
          className="boton-carrito"
          onClick={() => setMostrarCarrito(!mostrarCarrito)}
        >
          🛒 Carrito ({cantidadCarrito})
        </button>
      </header>

      {/* Buscador - Permite buscar productos por nombre */}
      <input
        className="buscador"
        type="text"
        placeholder="Buscar productos..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Categorías - Filtra productos por Escolares, Oficina, Miscelánea */}
      <div className="categorias">
        <button onClick={() => setCategoria("Todos")}>Todos</button>
        <button onClick={() => setCategoria("Escolares")}>Escolares</button>
        <button onClick={() => setCategoria("Oficina")}>Oficina</button>
        <button onClick={() => setCategoria("Miscelánea")}>Miscelánea</button>
      </div>

      {/* Lista de productos - Muestra nombre, precio y botón Añadir */}
      <div className="lista-productos">
        {productosFiltrados.map((producto) => (
          <div key={producto.id} className="tarjeta">
            <div className="imagen">{producto.imagen}</div>
            <h3>{producto.nombre}</h3>
            <p className="precio">${producto.precio.toLocaleString()}</p>
            <button
              className="boton-anadir"
              onClick={() => agregarAlCarrito(producto)}
            >
              🛒 Añadir
            </button>
          </div>
        ))}
      </div>

      {/* Carrito - Muestra productos seleccionados, cantidad y total a pagar */}
      {mostrarCarrito && (
        <div className="panel-carrito">
          <h2>Tu Carrito</h2>
          {carrito.length === 0 ? (
            <p>Tu carrito está vacío</p>
          ) : (
            <>
              {carrito.map((item) => (
                <div key={item.id} className="item-carrito">
                  <span>
                    {item.nombre} - Cantidad: {item.cantidad}
                  </span>
                  <span>
                    ${(item.precio * item.cantidad).toLocaleString()}
                  </span>
                  <button onClick={() => quitarDelCarrito(item.id)}>❌</button>
                </div>
              ))}
              {/* Total - Suma de todos los productos seleccionados */}
              <hr />
              <h3>Total a pagar: ${totalCarrito.toLocaleString()}</h3>
              <p>Productos en total: {cantidadCarrito}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;