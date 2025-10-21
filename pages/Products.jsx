import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cart from "./Cart";
import datosProductos from "../src/assets/productos.json";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    // /**USO CON FETCH */
    //fetch("https://68efece3b06cc802829f2e6a.mockapi.io/api/productos")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     setProducts(data);
    //     setCargando(false);
    //   })
    //   .catch((err) => {
    //     {
    //       console.error("Error", err);
    //     }
    //     setError("Los productos no pudieron cargarse");
    //     setCargando(false);
    //   });
    try {
      setProducts(datosProductos.products);
      setCargando(false);
    } catch (error) {
      console.error("Error", error);

      setError("Los productos no pudieron cargarse");
      setCargando(false);
    }
  }, []);

  const agregarCarrito = (product) => {
    setCarrito([...carrito, product]);
  };

  if (cargando)
    return <p className="text-center mt-5">Cargando productos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h2 className="text-center m-4">Productos</h2>
      <ul className="grid-container list-unstyled">
        {products.map((product) => (
          <li key={product.id}>
            <div className="d-flex justify-content-center align-items-center">
              <div className="card m-3 shadow-sm">
                <img
                  src={product.avatar}
                  className="card-img-top card-img-fixed"
                  alt={product.nombre}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <h3 className="text-center">{product.nombre}</h3>
                  <p className="card-text">{product.descripcion}</p>

                  <div className="d-flex mt-3 justify-content-center">
                    <span>Precio: 💲 {product.precio}</span>
                  </div>
                  <Link
                    className="d-flex mt-3 btn justify-content-center"
                    to={`/products/${product.categoria}/${product.id}`}
                    state={{ product }}
                  >
                    <button className="btn">Ver más</button>
                  </Link>
                  <button
                    className="btn mt-3"
                    onClick={() => agregarCarrito(product)}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
        <li></li>
      </ul>
      <div>
        <Cart carrito={carrito} setCarrito={setCarrito} />
      </div>
    </>
  );
}
