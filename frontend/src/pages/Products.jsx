import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category)
    )
  ];

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="catalogue-page">

      <div className="container">

        <div className="catalogue-header">

          <span>
            INDUSTRIAL EQUIPMENT
          </span>

          <h1>
            Shop Equipment
          </h1>

          <p>
            Browse our industrial, laboratory,
            food processing and dairy equipment.
          </p>

        </div>


        <div className="catalogue-layout">

          <aside className="catalogue-sidebar">

            <h3>
              Categories
            </h3>

            {categories.map((item) => (

              <button
                key={item}
                className={
                  category === item
                    ? "category-filter active"
                    : "category-filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>

            ))}

          </aside>


          <div className="catalogue-products">

            <div className="catalogue-toolbar">

              <input
                type="text"
                placeholder="Search equipment..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <span>
                {filteredProducts.length} Products
              </span>

            </div>


            <div className="product-grid">

              {filteredProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))}

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Products;