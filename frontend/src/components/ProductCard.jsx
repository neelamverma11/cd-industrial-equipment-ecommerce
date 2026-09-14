import { Link } from "react-router-dom";

function ProductCard({ product }) {

  return (

    <article className="product-card">


      <div className="product-image-wrap">

        <span className="badge">
          Made in India
        </span>

        <img
          src={product.image}
          alt={product.title}
        />

      </div>


      <div className="product-info">


        <div className="rating">

          ★ ★ ★ ★ ★

          <span>
            {product.rating}
          </span>

        </div>


        <h3>
          {product.title}
        </h3>


        <p>
          {product.shortDescription}
        </p>


        <div className="price-row">

          <strong>
            {product.price}
          </strong>

          <span>
            Enquire
          </span>

        </div>


        <Link
          className="view-btn"
          to={`/product/${product.id}`}
        >

          View Details →

        </Link>

      </div>

    </article>

  );
}

export default ProductCard;