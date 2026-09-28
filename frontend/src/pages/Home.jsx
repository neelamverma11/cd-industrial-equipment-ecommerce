import { Link } from "react-router-dom";
import products from "../data/products";

const categoryIcons = {
  autoclave: "♨",
  "bod-incubator": "◉",
  "tofu-machine": "◈",
  "curd-incubator": "◌",
};

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero-layout" id="catalog">
        <aside className="side-menu">
          <div className="side-menu-header">
            {/* <span>EXPLORE</span> */}
          <h2>Machine categories</h2></div>
          {products.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="category-link">
              <span className="category-icon">{categoryIcons[product.id]}</span>
              <span className="category-copy"><b>{product.category}</b><small>{product.capacities.length} capacity options</small></span>
              <span className="category-arrow">›</span>
            </Link>
          ))}
          <Link to="/enquiry" className="all-products-link">Need help choosing? <span>→</span></Link>
        </aside>

        <main className="shop-category-panel">
          {/* <div className="shop-category-head">
            <div><span className="section-label">MACHINEMART EQUIPMENT</span><h1>Shop by Category</h1></div>
            <span className="category-total">04 PRODUCTS</span>
          </div> */}
          <div className="shop-category-grid">
            {products.map((product, index) => (
              <Link key={product.id} to={`/product/${product.id}`} className="home-category-card">
                <div className="home-category-image"><img src={product.image} alt={product.title} /></div>
                <div className="home-category-info">
                  <span className="home-category-number">0{index + 1} / MACHINE</span>
                  <h2>{product.category}</h2>
                  <p>{product.shortDescription}</p>
                  <span className="home-category-link">Explore capacities <b>→</b></span>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </section>

      {/* <section className="benefits-strip" aria-label="Shopping benefits">
        <div><span>◈</span><p><b>Specification first</b><small>Details to guide selection</small></p></div>
        <div><span>☷</span><p><b>Capacity choices</b><small>Options for different workflows</small></p></div>
        <div><span>▤</span><p><b>Quote on request</b><small>Pricing based on configuration</small></p></div>
        <div><span>◉</span><p><b>Built for real work</b><small>Lab and food processing</small></p></div>
      </section> */}

      {/* <section className="catalog-cta"><div className="catalog-cta-icon">⚙</div><div><span className="section-label">NEED HELP CHOOSING?</span><h2>Tell us about the work you need to do.</h2>
      <p>Share your product, target capacity or operating conditions. We’ll help you start with the right details.</p>
      </div><Link to="/enquiry" className="primary-btn">Send an enquiry <span>→</span></Link>
      </section> */}
    </div>
  );
}

export default Home;
