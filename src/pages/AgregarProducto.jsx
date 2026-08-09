import { useState } from "react";
import { useProductos } from "../context/ProductoContext";

function AgregarProducto() {
  const { agregar } = useProductos();

  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [precio, setPrecio] = useState("");

  const guardarProducto = async (e) => {
    e.preventDefault();

    const nuevoProducto = {
      nombre,
      categoria,
      precio: Number(precio),
    };

    try {
      await agregar(nuevoProducto);

      alert("Producto agregado correctamente");

      setNombre("");
      setCategoria("");
      setPrecio("");
    } catch (error) {
      console.error("Error al agregar producto:", error);
      alert("No se pudo agregar el producto");
    }
  };

  return (
    <div className="container mt-4">

      <h2>Agregar Producto</h2>

      <form onSubmit={guardarProducto}>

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
          className="btn btn-success"
        >
          Guardar Producto
        </button>

      </form>

    </div>
  );
}

export default AgregarProducto;