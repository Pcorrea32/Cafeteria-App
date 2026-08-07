import { useState } from "react";
import { agregarProducto } from "../services/api";

function AgregarProducto() {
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

    await agregarProducto(nuevoProducto);

    alert("Producto agregado correctamente");

    setNombre("");
    setCategoria("");
    setPrecio("");
  };

  return (
    <div className="container mt-4">

      <h2>Agregar Producto</h2>

      <form onSubmit={guardarProducto}>

        <div className="mb-3">
          <label>Nombre</label>
          <input
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Categoría</label>
          <input
            className="form-control"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Precio</label>
          <input
            type="number"
            className="form-control"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
          />
        </div>

        <button className="btn btn-success">
          Guardar Producto
        </button>

      </form>

    </div>
  );
}

export default AgregarProducto;