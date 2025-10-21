import { useNavigate } from "react-router-dom";

function Cart({ carrito, setCarrito }) {
  const navigate = useNavigate();
  
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const irAPagar = () => {
    navigate("/pay", {state: {carrito}})
  }

  const total = carrito.reduce((sum, item) => sum + Number(item.precio), 0);

  return (
    <div>
      <h2 className="text-center">Carrito</h2>

      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          {carrito.map((item, index) => (
            <div className="text-center mb-3" key={`${item.id}-${index}`}>
             <p>✔️ {item.nombre} - 💲 {Number(item.precio).toFixed(3)}</p> 
            </div>
          ))}

          <div className="text-center mb-3">
            <p><b>Total: 💲 {Number(total).toFixed(3)}</b></p>
          <button className="btn m-3" onClick={vaciarCarrito}>Vaciar carrito</button>
          <button className="btn m-3" onClick={irAPagar}>Pagar</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
