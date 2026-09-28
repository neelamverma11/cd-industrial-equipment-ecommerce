import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link className="product-card" to={`/product/${product.id}`}>
      <div className="product-image-wrap">
        <span className="badge">{product.category}</span>
        <img src={product.image} alt={product.title} loading="lazy"/>
        <span className="product-open">↗</span>
        <span className="product-image-label">PRODUCT OVERVIEW</span>
      </div>
      <div className="product-info">
        <div className="product-meta"><span>✓ Configurable</span><span>◇ {product.capacities.length} sizes</span></div>
        <h3>{product.title}</h3>
        <p>{product.shortDescription}</p>
        <div className="product-capacities"><small>{product.selectedCapacity ? "SELECTED CAPACITY" : "CAPACITY OPTIONS"}</small><div>{(product.selectedCapacity ? [product.selectedCapacity] : product.capacities.slice(0, 3)).map((capacity) => <span key={capacity.name}>{capacity.name}</span>)}</div></div>
        <div className="product-card-footer"><b>{product.selectedCapacity?.price || product.price || "Price on request"}</b><span>View machine ↗</span></div>
      </div>
    </Link>
  );
}

export default ProductCard;
