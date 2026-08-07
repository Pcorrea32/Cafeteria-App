import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Cafetería App
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <div className="navbar-nav ms-auto">

            <Link className="nav-link" to="/">
              Inicio
            </Link>

            <Link className="nav-link" to="/productos">
              Productos
            </Link>

            <Link className="nav-link" to="/agregar">
              Agregar Producto
            </Link>

          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;