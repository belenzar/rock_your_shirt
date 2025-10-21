import { useLocation, useNavigate } from "react-router-dom";

export default function Pay({
  isAuthenticated,
  setIsAuthenticated,
  usuario,
  setUsuario,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const carrito = location.state?.carrito || [];

  const total = carrito.reduce(
    (suma, product) => suma + Number(product.precio),
    0
  );

  const comprar = () => {
    alert("¡Compra realizada con éxito!");
    navigate("/products");
  };

  const cerrarSesion = () => {
    setIsAuthenticated(false);
    setUsuario({ nombre: "", email: "" });
  };

  return (
    <div>
      <div>
        <h2>Bienvenido/a {usuario.nombre}</h2>
        <div className="d-flex mt-3 justify-content-center align-items-center">
        <p>Email: {usuario.email}</p>
        <button className="btn m-2" onClick={cerrarSesion}>Cerrar sesión</button>
        <hr />
        </div>
      </div>

      <div>
        <h2>Tu compra:</h2>

        {carrito.map((product) => (
          <div className="d-flex mt-3 justify-content-center">
            <div className="mt-3" key={product.id}>
              <img className="m-3" src={product.avatar} alt={product.nombre} width="60" />
              <span className="m-3" >{product.nombre}</span>
              <strong>${product.precio}</strong>
            </div>
          </div>
        ))}

        <h3>Total a pagar: ${total}</h3>
      </div>

      <div className="d-flex mt-3 justify-content-center">
        <button className="btn m-2" onClick={comprar}>
          Confirmar y Pagar
        </button>
        <button className="btn m-2" onClick={() => navigate("/products")}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
