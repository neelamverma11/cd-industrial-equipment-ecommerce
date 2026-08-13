import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const categories = [
    {
      name: "Food Processing",
      description: "Machines for food processing and manufacturing",
      icon: "⚙️"
    },
    {
      name: "Dairy Equipment",
      description: "Equipment for dairy and milk processing",
      icon: "🥛"
    },
    {
      name: "Lab & Pharma",
      description: "Laboratory and pharmaceutical equipment",
      icon: "🧪"
    },
    {
      name: "Sterilization",
      description: "Autoclaves and sterilization equipment",
      icon: "♨️"
    }
  ];

  return (
    <main>

      {/* HERO */}

      <section className="hero-section">

        <div className="container hero-content">

          <div className="hero-text">

            <div className="hero-label">
              PROFESSIONAL INDUSTRIAL EQUIPMENT
            </div>

            <h1>
              Machinery Built
              <br />
              For Your Business
            </h1>

            <p>
              Quality industrial, laboratory, food processing
              and dairy equipment for professional applications.
            </p>

            <div className="hero-buttons">

              <Link
                to="/products"
                className="hero-primary"
              >
                Explore Products
              </Link>

              <Link
                to="/enquiry"
                className="hero-secondary"
              >
                Request Quote
              </Link>

            </div>

          </div>

          <div className="hero-machine">

            <div className="machine-circle">
              ⚙
            </div>

            <div className="machine-card">
              <span>QUALITY</span>
              <strong>INDUSTRIAL</strong>
              <small>EQUIPMENT</small>
            </div>

          </div>

        </div>

      </section>


      {/* TRUST BAR */}

      <section className="trust-bar">

        <div className="container trust-grid">

          <div>
            <strong>✓</strong>
            Quality Equipment
          </div>

          <div>
            <strong>✓</strong>
            Custom Solutions
          </div>

          <div>
            <strong>✓</strong>
            Technical Support
          </div>

          <div>
            <strong>✓</strong>
            Pan India Delivery
          </div>

        </div>

      </section>


      {/* CATEGORIES */}

      <section className="home-section">

        <div className="container">

          <div className="section-heading">

            <div>
              <span>SHOP BY CATEGORY</span>

              <h2>
                Find Equipment For Your Industry
              </h2>
            </div>

            <Link to="/products">
              View All Categories →
            </Link>

          </div>


          <div className="category-grid">

            {categories.map((category) => (

              <Link
                to="/products"
                className="category-card"
                key={category.name}
              >

                <div className="category-icon">
                  {category.icon}
                </div>

                <div>
                  <h3>{category.name}</h3>

                  <p>
                    {category.description}
                  </p>

                  <span>
                    Explore →
                  </span>
                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* PROMOTIONAL BANNER */}

      <section className="promo-section">

        <div className="container">

          <div className="promo-banner">

            <div>

              <span>
                INDUSTRIAL SOLUTIONS
              </span>

              <h2>
                Need a Machine
                <br />
                Designed for Your Requirement?
              </h2>

              <p>
                Tell us your capacity, application and
                technical requirement. We can help you
                select the right equipment.
              </p>

              <Link to="/enquiry">
                Get a Custom Quote →
              </Link>

            </div>

            <div className="promo-graphic">
              ⚙️
            </div>

          </div>

        </div>

      </section>


      {/* FEATURED PRODUCTS */}

      <section className="home-section">

        <div className="container">

          <div className="section-heading">

            <div>

              <span>
                FEATURED PRODUCTS
              </span>

              <h2>
                Popular Equipment
              </h2>

            </div>

            <Link to="/products">
              View All Products →
            </Link>

          </div>


          <div className="product-grid">

            {products.slice(0, 4).map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        </div>

      </section>


      {/* INDUSTRIES */}

      <section className="industries-section">

        <div className="container">

          <div className="section-heading light">

            <div>

              <span>
                INDUSTRIES WE SERVE
              </span>

              <h2>
                Equipment For Multiple Industries
              </h2>

            </div>

          </div>


          <div className="industry-grid">

            <div>
              <span>01</span>
              <h3>Food Processing</h3>
              <p>
                Processing machinery for food manufacturers.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Dairy Industry</h3>
              <p>
                Equipment for dairy processing and production.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Pharmaceutical</h3>
              <p>
                Laboratory and pharmaceutical equipment.
              </p>
            </div>

            <div>
              <span>04</span>
              <h3>Research & Laboratory</h3>
              <p>
                Precision equipment for laboratory applications.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* WHY US */}

      <section className="home-section">

        <div className="container">

          <div className="section-heading centered">

            <span>
              WHY CHOOSE US
            </span>

            <h2>
              More Than Just Equipment
            </h2>

          </div>


          <div className="benefits-grid">

            <div>
              <div className="benefit-icon">
                ⚙️
              </div>

              <h3>
                Quality Construction
              </h3>

              <p>
                Equipment designed with industrial-grade
                materials and components.
              </p>
            </div>


            <div>
              <div className="benefit-icon">
                📐
              </div>

              <h3>
                Customization
              </h3>

              <p>
                Machine capacity and specifications can
                be customized according to your requirement.
              </p>
            </div>


            <div>
              <div className="benefit-icon">
                🛠️
              </div>

              <h3>
                Technical Support
              </h3>

              <p>
                Technical assistance before and after
                equipment purchase.
              </p>
            </div>


            <div>
              <div className="benefit-icon">
                🚚
              </div>

              <h3>
                Delivery Support
              </h3>

              <p>
                Delivery assistance for customers across India.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* ENQUIRY CTA */}

      <section className="quote-section">

        <div className="container quote-inner">

          <div>

            <span>
              HAVE A REQUIREMENT?
            </span>

            <h2>
              Tell Us What You Need
            </h2>

            <p>
              Submit your product, capacity, quantity and
              technical requirements. Our team will contact you.
            </p>

          </div>

          <Link
            to="/enquiry"
            className="quote-button"
          >
            Request a Quote
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Home;