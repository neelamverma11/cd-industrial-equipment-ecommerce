import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="market-product-card">

      <Link
        to={`/products/${product.slug}`}
        className="product-image-wrapper"
      >

        <img
          src={product.image}
          alt={product.name}
        />

        <span className="product-tag">
          {product.category}
        </span>

      </Link>


      <div className="market-product-content">

        <small>
          {product.category}
        </small>

        <h3>
          {product.name}
        </h3>

        <p>
          {product.shortDescription}
        </p>


        <div className="product-card-footer">

          <div>

            <span>
              Starting from
            </span>

            <strong>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </strong>

          </div>


          <Link
            to={`/products/${product.slug}`}
            className="product-view"
          >
            View Details
          </Link>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;