import { useEffect, useState } from "react";
import { obtenerProductos, eliminarProducto } from "../services/api";

function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    const datos = await obtenerProductos();
    setProductos(datos);
  };

  const eliminar = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este producto?");

    if (!confirmar) return;

    await eliminarProducto(id);

    cargarProductos();
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center">Lista de Productos</h2>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>${producto.precio}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminar(producto.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Productos;