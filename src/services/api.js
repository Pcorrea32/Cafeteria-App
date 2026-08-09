const API_URL = "https://6a652f6706b3848d4b86946b.mockapi.io/productos";

// Obtener productos (GET)
export const obtenerProductos = async () => {
  const respuesta = await fetch(API_URL);
  return await respuesta.json();
};

// Agregar producto (POST)
export const agregarProducto = async (producto) => {
  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(producto),
  });

  return await respuesta.json();
};

// Eliminar producto (DELETE)
export const eliminarProducto = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};

// Editar producto (PUT)
export const editarProducto = async (id, producto) => {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(producto),
  });

  return await respuesta.json();
};