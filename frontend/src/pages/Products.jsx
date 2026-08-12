import { useMemo, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {

      const matchesCategory =
        category === "All" ||
        product.category === category;

      const searchText = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText) ||
        product.shortDescription
          .toLowerCase()
          .includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <main className="page">

      <div className="container">

        <div className="page-heading">

          <p>PRODUCT CATALOGUE</p>

          <h1>Industrial Equipment</h1>

          <span>
            Find the right equipment for your application.
          </span>

        </div>


        <div className="catalogue-controls">

          <input
            type="text"
            placeholder="Search equipment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>


        <div className="results-info">
          Showing {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""}
        </div>


        <div className="product-grid">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>


        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h2>No equipment found</h2>

            <p>
              Try another product name or category.
            </p>
          </div>
        )}

      </div>

    </main>
  );
}

export default Products;