import { Link, useParams } from "react-router-dom";

import products from "../data/products";

import ProductCard from "../components/ProductCard";


function Category() {

  const { categorySlug } = useParams();


  const product = products.find(
    (item) =>
      item.slug === categorySlug
  );


  if (!product) {

    return (

      <div className="not-found">

        <h2>
          Category not found
        </h2>

        <Link to="/">
          Go Home
        </Link>

      </div>

    );

  }


  const models =
    product.capacities.map(
      (capacity, index) => ({

        ...product,

        id:
          `${product.id}-${index}`,

        title:
          `${product.title} - ${capacity.name}`,

        price:
          capacity.price,

      })
    );


  return (

    <div className="page">


      {/* BREADCRUMB */}

      <div className="breadcrumb">

        <Link to="/">
          Home
        </Link>

        {" › "}

        {product.category}

      </div>



      {/* CATEGORY BANNER */}

      <div className="category-banner">

        <div>

          <span className="section-label">
            CATEGORY
          </span>

          <h1>
            {product.category}
          </h1>

          <p>
            Select capacity/model according
            to your requirement.
          </p>

        </div>


        <div className="category-banner-icon">
          ⚙️
        </div>

      </div>



      {/* PRODUCT LIST */}

      <div className="listing-layout">


        {/* FILTER */}

        <aside className="filters">

          <h3>
            Filter Products
          </h3>


          <label>
            Capacity
          </label>


          {product.capacities.map(
            (capacity) => (

              <div key={capacity.name}>

                ☐ {capacity.name}

              </div>

            )
          )}


          <label>
            Application
          </label>

          <div>
            ☐ Laboratory
          </div>

          <div>
            ☐ Commercial
          </div>

          <div>
            ☐ Industrial
          </div>

        </aside>



        {/* PRODUCTS */}

        <section className="listing">


          <div className="listing-top">

            <span>
              {models.length}
              {" "}
              models available
            </span>


            <select defaultValue="featured">

              <option value="featured">
                Sort: Featured
              </option>

              <option value="price">
                Price: Low to High
              </option>

            </select>

          </div>



          <div className="product-grid">

            {models.map((model) => (

              <ProductCard
                key={model.id}
                product={model}
              />

            ))}

          </div>

        </section>

      </div>

    </div>

  );
}

export default Category;