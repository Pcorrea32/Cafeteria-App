import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import AgregarProducto from "./pages/AgregarProducto";
import EditarProducto from "./pages/EditarProducto";
import NoEncontrado from "./pages/NoEncontrado";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/agregar" element={<AgregarProducto />} />
        <Route path="/editar/:id" element={<EditarProducto />} />
        <Route path="*" element={<NoEncontrado />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;