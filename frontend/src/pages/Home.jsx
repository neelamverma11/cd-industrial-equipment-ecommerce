import { Link } from "react-router-dom";

import products from "../data/products";

import ProductCard from "../components/ProductCard";


const categories = [

  {
    title: "Autoclaves",
    icon: "♨️",
    slug: "autoclave",
    text: "Steam sterilizers for laboratory and pharmaceutical use",
  },

  {
    title: "BOD Incubators",
    icon: "🧪",
    slug: "bod-incubator",
    text: "Precision temperature-controlled laboratory incubators",
  },

  {
    title: "Tofu Making Machines",
    icon: "⚙️",
    slug: "tofu-machine",
    text: "Commercial tofu and soy food processing machines",
  },

  {
    title: "Curd Making Incubators",
    icon: "🥛",
    slug: "curd-incubator",
    text: "Controlled curd setting machines for dairy businesses",
  },

];


function Home() {

  return (

    <>

      {/* HERO SECTION */}

      <section className="hero-layout">


        {/* LEFT CATEGORY MENU */}

        <aside className="side-menu">

          <h3>
            Product Categories
          </h3>


          {categories.map((category) => (

            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
            >

              <span>
                {category.icon}
              </span>

              {category.title}

              <b>
                ›
              </b>

            </Link>

          ))}


          <Link
            to="/enquiry"
            className="all-categories"
          >

            All Products

            <b>
              →
            </b>

          </Link>

        </aside>


        {/* HERO */}

        <div className="hero">


          <div className="hero-copy">


            <span className="eyebrow">

              Professional Equipment Marketplace 🇮🇳

            </span>


            <h1>

              Everything Your
              <br />

              <span>
                Business Needs
              </span>

            </h1>


            <p>

              Machines and equipment for
              laboratories, pharmaceutical,
              dairy and food-processing businesses.

            </p>


            <Link
              to="/enquiry"
              className="primary-btn"
            >

              Send Product Enquiry →

            </Link>


            <div className="hero-stats">

              <span>

                <b>
                  4+
                </b>

                Product Categories

              </span>


              <span>

                <b>
                  12+
                </b>

                Models

              </span>


              <span>

                <b>
                  100%
                </b>

                Enquiry Support

              </span>

            </div>

          </div>


          <div className="hero-machine">
            ⚙️
          </div>

        </div>

      </section>



      {/* BENEFITS */}

      <section className="benefits">

        <div>
          🚚
          <b>Safe Delivery</b>
          <small>Pan India</small>
        </div>

        <div>
          ↩️
          <b>Easy Enquiry</b>
          <small>Quick response</small>
        </div>

        <div>
          🛡️
          <b>Quality Products</b>
          <small>Business ready</small>
        </div>

        <div>
          📄
          <b>GST Invoice</b>
          <small>For businesses</small>
        </div>

        <div>
          🔒
          <b>Secure Contact</b>
          <small>Your details are protected</small>
        </div>

      </section>



      {/* CATEGORIES */}

      <section className="section">

        <div className="section-heading">

          <div>

            <span className="section-label">
              SHOP BY CATEGORY
            </span>

            <h2>
              Explore Our Machines
            </h2>

          </div>

        </div>


        <div className="category-grid">

          {categories.map((category) => (

            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="category-card"
            >

              <div className="category-icon">
                {category.icon}
              </div>

              <h3>
                {category.title}
              </h3>

              <p>
                {category.text}
              </p>

              <span>
                Explore →
              </span>

            </Link>

          ))}

        </div>

      </section>



      {/* FEATURED PRODUCTS */}

      {categories.map((category) => {

        const product = products.find(
          (item) =>
            item.slug === category.slug
        );

        return (

          <section
            className="section product-section"
            key={category.slug}
          >

            <div className="section-heading">

              <div>

                <span className="section-label">
                  FEATURED
                </span>

                <h2>
                  {category.title}
                </h2>

              </div>


              <Link
                to={`/category/${category.slug}`}
                className="view-all"
              >

                View All →

              </Link>

            </div>


            <div className="product-grid">

              <ProductCard
                product={product}
              />

            </div>

          </section>

        );

      })}

    </>

  );
}

export default Home;