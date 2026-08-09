import { useProductos } from "../context/ProductoContext";
import { useNavigate } from "react-router-dom";

function Productos() {
  const { productos, eliminar } = useProductos();
  const navigate = useNavigate();

  const handleEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Deseas eliminar este producto?"
    );

    if (!confirmar) return;

    await eliminar(id);
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center">
        Lista de Productos
      </h2>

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
                  className="btn btn-warning btn-sm me-2"
                  onClick={() =>
                    navigate(`/editar/${producto.id}`)
                  }
                >
                  Editar
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleEliminar(producto.id)
                  }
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