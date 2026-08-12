import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";


function Home() {
  return (
    <>

      <section className="hero">

        <div className="container hero-content">

          <div className="hero-text">

            <p className="hero-label">
              INDUSTRIAL EQUIPMENT SOLUTIONS
            </p>

            <h1>
              Reliable Equipment
              <br />
              For Modern Industries
            </h1>

            <p>
              High-quality food processing, laboratory,
              dairy and sterilization equipment designed
              for industrial applications.
            </p>

            <div className="hero-buttons">

              <Link
                to="/products"
                className="primary-button"
              >
                Explore Products
              </Link>

              <Link
                to="/enquiry"
                className="secondary-button"
              >
                Request a Quote
              </Link>

            </div>

          </div>

        </div>

      </section>


      <section className="products-section">

        <div className="container">

          <div className="section-heading">

            <p>OUR PRODUCTS</p>

            <h2>
              Industrial Equipment
            </h2>

            <span>
              Explore our range of processing,
              laboratory and sterilization equipment.
            </span>

          </div>


          <div className="product-grid">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </div>

      </section>


      <section className="why-us">

        <div className="container">

          <div className="section-heading">

            <p>WHY CHOOSE US</p>

            <h2>
              Complete Industrial Solutions
            </h2>

          </div>


          <div className="features">

            <div>
              <h3>Quality Equipment</h3>
              <p>
                Equipment designed for reliable
                industrial operation.
              </p>
            </div>

            <div>
              <h3>Customized Solutions</h3>
              <p>
                Machine configurations can be
                developed according to requirements.
              </p>
            </div>

            <div>
              <h3>Technical Support</h3>
              <p>
                Technical assistance for equipment
                selection and installation.
              </p>
            </div>

            <div>
              <h3>Complete Documentation</h3>
              <p>
                Technical specifications and
                product information.
              </p>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Home;