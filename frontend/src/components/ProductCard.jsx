import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="product-card">

      <Link to={`/products/${product.slug}`}>

        <div className="product-image">

          <img
            src={product.image}
            alt={product.name}
          />

          <span className="product-category">
            {product.category}
          </span>

        </div>

      </Link>

      <div className="product-content">

        <p className="product-type">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.shortDescription}
        </p>

        <div className="product-bottom">

          <div>

            <small>
              {product.priceLabel}
            </small>

            <div className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </div>

          </div>

          <Link
            to={`/products/${product.slug}`}
            className="view-button"
          >
            View
          </Link>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;