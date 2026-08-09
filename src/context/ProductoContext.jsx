import { createContext, useContext, useEffect, useState } from "react";
import {
  obtenerProductos,
  agregarProducto,
  eliminarProducto,
  editarProducto,
} from "../services/api";

const ProductoContext = createContext();

export const ProductoProvider = ({ children }) => {
  const [productos, setProductos] = useState([]);

  const cargarProductos = async () => {
    const datos = await obtenerProductos();
    setProductos(datos);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const agregar = async (producto) => {
    const nuevoProducto = await agregarProducto(producto);

    setProductos((productosActuales) => [
      ...productosActuales,
      nuevoProducto,
    ]);
  };

  const eliminar = async (id) => {
    await eliminarProducto(id);

    setProductos((productosActuales) =>
      productosActuales.filter((producto) => producto.id !== id)
    );
  };

  const editar = async (id, productoActualizado) => {
  const productoEditado = await editarProducto(
    id,
    productoActualizado
  );

  setProductos((productosActuales) =>
    productosActuales.map((producto) =>
      producto.id === id ? productoEditado : producto
    )
  );
};

  return (
    <ProductoContext.Provider
      value={{
        productos,
        agregar,
        eliminar,
        editar,
        cargarProductos,
      }}
    >
      {children}
    </ProductoContext.Provider>
  );
};

export const useProductos = () => {
  return useContext(ProductoContext);
};