import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProductos } from "../context/ProductoContext";

function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { productos, editar } = useProductos();

  const producto = productos.find(
    (producto) => producto.id === id
  );

  const [nombre, setNombre] = useState(
    producto ? producto.nombre : ""
  );

  const [categoria, setCategoria] = useState(
    producto ? producto.categoria : ""
  );

  const [precio, setPrecio] = useState(
    producto ? producto.precio : ""
  );

  const guardarCambios = async (e) => {
    e.preventDefault();

    const productoActualizado = {
      nombre,
      categoria,
      precio: Number(precio),
    };

    await editar(id, productoActualizado);

    alert("Producto actualizado correctamente");

    navigate("/productos");
  };

  if (!producto) {
    return (
      <div className="container mt-4">
        <h2>Producto no encontrado</h2>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/productos")}
        >
          Volver a Productos
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <h2>Editar Producto</h2>

      <form onSubmit={guardarCambios}>

        <div className="mb-3">
          <label className="form-label">
            Nombre
          </label>

          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Categoría
          </label>

          <input
            type="text"
            className="form-control"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Precio
          </label>

          <input
            type="number"
            className="form-control"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-success me-2"
        >
          Guardar Cambios
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/productos")}
        >
          Cancelar
        </button>

      </form>

    </div>
  );
}

export default EditarProducto;