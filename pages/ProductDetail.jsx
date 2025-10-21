import { Link, useParams, useLocation } from "react-router-dom";

function ProductDetail() {
//   const { id } = useParams();
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return <p className="text-center mt-5">No se encontró el producto</p>;
  }
  return (
    <>
      <h2 className="text-center m-4">Detalle del producto</h2>
      <div className="d-flex justify-content-center align-items-center m-3">
        <div className="card" style={{ width: "18rem" }}>
          <img
            src={product.avatar}
            className="card-img-top"
            alt={product.nombre}
          />
          <div className="card-body text-center" key={product.id}>
            <h3 className="card-title">{product.nombre}</h3>
            <p className="card-text">{product.descripcion}</p>
            <span>💲 {product.precio}</span>
            <Link
              className="d-flex mt-3 btn justify-content-center"
              to={`/products`}
            >
              <button className="btn">Volver a productos</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
