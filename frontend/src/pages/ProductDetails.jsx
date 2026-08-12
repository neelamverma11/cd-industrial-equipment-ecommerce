import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

function ProductDetails() {

  const { slug } = useParams();

  const product = products.find(
    (item) => item.slug === slug
  );

  const [activeTab, setActiveTab] =
    useState("specifications");

  if (!product) {
    return (
      <main className="page">
        <div className="container">
          <h1>Product Not Found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="product-details">

      <div className="container">

        <div className="breadcrumb">
          Home / Products / {product.name}
        </div>


        <div className="product-detail-top">

          <div className="large-product-image">

            <img
              src={product.image}
              alt={product.name}
            />

          </div>


          <div className="product-summary">

            <p className="category">
              {product.category}
            </p>

            <h1>{product.name}</h1>

            <p>
              {product.description}
            </p>


            <div className="detail-price">
              ₹{product.price.toLocaleString("en-IN")}
            </div>

            <p className="price-note">
              {product.priceLabel}. Final price depends
              on selected model, capacity and customization.
            </p>


            <div className="product-actions">

              <Link
                to={`/enquiry?product=${product.slug}`}
                className="primary-button"
              >
                Request Quote
              </Link>

              <a
                href="#specifications"
                className="outline-button"
              >
                View Specifications
              </a>

            </div>

          </div>

        </div>


        <section className="models-section">

          <h2>Available Models</h2>

          <div className="models-grid">

            {product.models.map((model) => (

              <div
                className="model-card"
                key={model.name}
              >

                <h3>{model.name}</h3>

                <p>
                  Capacity:
                  <strong>{model.capacity}</strong>
                </p>

                <div className="model-price">
                  ₹{model.price.toLocaleString("en-IN")}
                </div>

                <Link
                  to={`/enquiry?product=${product.slug}&model=${model.name}`}
                  className="small-button"
                >
                  Enquire
                </Link>

              </div>

            ))}

          </div>

        </section>


        <section
          className="detail-information"
          id="specifications"
        >

          <div className="detail-tabs">

            <button
              className={
                activeTab === "specifications"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab("specifications")
              }
            >
              Specifications
            </button>

            <button
              className={
                activeTab === "structure"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab("structure")
              }
            >
              Structure
            </button>

            <button
              className={
                activeTab === "working"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab("working")
              }
            >
              Working
            </button>

            <button
              className={
                activeTab === "applications"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab("applications")
              }
            >
              Applications
            </button>

            <button
              className={
                activeTab === "features"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab("features")
              }
            >
              Features
            </button>

          </div>


          {activeTab === "specifications" && (

            <div className="spec-table">

              {Object.entries(
                product.specifications
              ).map(([key, value]) => (

                <div
                  className="spec-row"
                  key={key}
                >

                  <strong>{key}</strong>

                  <span>{value}</span>

                </div>

              ))}

            </div>

          )}


          {activeTab === "structure" && (

            <div className="information-panel">

              <h2>Machine Structure</h2>

              <ul>

                {product.structure.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}

              </ul>

            </div>

          )}


          {activeTab === "working" && (

            <div className="information-panel">

              <h2>Working Principle</h2>

              <p>
                {product.working}
              </p>

            </div>

          )}


          {activeTab === "applications" && (

            <div className="application-grid">

              {product.applications.map(
                (application, index) => (

                  <div key={index}>
                    {application}
                  </div>

                )
              )}

            </div>

          )}


          {activeTab === "features" && (

            <div className="application-grid">

              {product.features.map(
                (feature, index) => (

                  <div key={index}>
                    {feature}
                  </div>

                )
              )}

            </div>

          )}

        </section>


        <section className="quote-banner">

          <div>

            <p className="quote-label">
              NEED A CUSTOM CONFIGURATION?
            </p>

            <h2>
              Tell us exactly what you need.
            </h2>

            <p>
              Submit your capacity, quantity,
              delivery and technical requirements.
              Our team can prepare a quotation.
            </p>

          </div>


          <Link
            to={`/enquiry?product=${product.slug}`}
            className="primary-button"
          >
            Request Custom Quote
          </Link>

        </section>

      </div>

    </main>
  );
}

export default ProductDetails;