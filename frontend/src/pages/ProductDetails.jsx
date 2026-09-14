import {
  useState
} from "react";

import {
  Link,
  useParams,
  useNavigate
} from "react-router-dom";

import products from "../data/products";


function ProductDetails() {

  const { productId } =
    useParams();

  const navigate =
    useNavigate();


  const product =
    products.find(
      (item) =>
        productId.startsWith(item.id)
    );


  const [
    selectedCapacity,
    setSelectedCapacity
  ] = useState(
    product?.capacities[0]
  );


  if (!product) {

    return (

      <div className="not-found">

        <h2>
          Product not found
        </h2>

        <Link to="/">
          Go Home
        </Link>

      </div>

    );

  }


  return (

    <div className="page">


      {/* BREADCRUMB */}

      <div className="breadcrumb">

        <Link to="/">
          Home
        </Link>

        {" › "}

        <Link
          to={`/category/${product.slug}`}
        >
          {product.category}
        </Link>

        {" › "}

        {product.title}

      </div>



      {/* PRODUCT DETAIL */}

      <div className="detail-layout">


        {/* IMAGE */}

        <div className="gallery">

          <span className="badge">
            Made in India
          </span>


          <img
            src={product.image}
            alt={product.title}
          />


          <div className="thumbs">

            <img
              src={product.image}
              alt="product"
            />

            <img
              src={product.image}
              alt="product"
            />

            <img
              src={product.image}
              alt="product"
            />

          </div>

        </div>



        {/* PRODUCT INFORMATION */}

        <div className="detail-content">


          <span className="section-label">

            {product.category}

          </span>


          <h1>
            {product.title}
          </h1>


          <div className="rating big">

            ★ ★ ★ ★ ★

            <span>
              {product.rating} / 5
            </span>

          </div>


          <p className="lead">

            {product.shortDescription}

          </p>



          {/* CAPACITY */}

          <div className="capacity-box">

            <h3>
              Select Capacity / Model
            </h3>


            <div className="capacity-options">

              {product.capacities.map(
                (capacity) => (

                  <button

                    key={capacity.name}

                    className={
                      selectedCapacity.name ===
                      capacity.name
                        ? "selected"
                        : ""
                    }

                    onClick={() =>
                      setSelectedCapacity(
                        capacity
                      )
                    }

                  >

                    <b>
                      {capacity.name}
                    </b>

                    <span>
                      {capacity.price}
                    </span>

                  </button>

                )
              )}

            </div>

          </div>



          {/* PRICE */}

          <div className="detail-price">

            {selectedCapacity.price}

          </div>


          <p className="small-note">

            Final price can vary based on
            configuration, customization and GST.

          </p>



          {/* ENQUIRY BUTTON */}

          <button

            className="primary-btn enquiry-btn"

            onClick={() =>

              navigate(
                `/enquiry?product=${encodeURIComponent(
                  product.title
                )}&capacity=${encodeURIComponent(
                  selectedCapacity.name
                )}`
              )

            }

          >

            Send Enquiry for This Machine

          </button>

        </div>

      </div>



      {/* SPECIFICATIONS */}

      <section className="product-tabs">


        <div className="tab">

          <h2>
            Product Specifications
          </h2>


          <table>

            <tbody>

              {product.specifications.map(
                ([key, value]) => (

                  <tr key={key}>

                    <th>
                      {key}
                    </th>

                    <td>
                      {value}
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>



        {/* COMPONENTS */}

        <div className="tab">

          <h2>
            Components
          </h2>


          <div className="component-grid">

            {product.components.map(
              (component) => (

                <div key={component}>

                  ✓ {component}

                </div>

              )
            )}

          </div>

        </div>



        {/* DESCRIPTION */}

        <div className="tab">

          <h2>
            Detailed Description
          </h2>


          <p>
            {product.details}
          </p>


          <p>

            Contact us for custom capacity,
            installation, training, quotation
            and bulk requirements.

          </p>

        </div>

      </section>

    </div>

  );
}

export default ProductDetails;