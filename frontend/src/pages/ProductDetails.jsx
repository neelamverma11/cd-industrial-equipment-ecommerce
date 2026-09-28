import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => productId === item.id || productId.startsWith(`${item.id}-`));
  const capacityIndex = product && productId !== product.id
    ? Math.max(0, Number(productId.slice(product.id.length + 1)) || 0)
    : 0;
  const [selection, setSelection] = useState(null);
  const selectedCapacity = selection?.productId === productId
    ? selection.capacity
    : product?.capacities[capacityIndex] || product?.capacities[0];
  const selectedSpecifications = product ? [
    ...product.specifications.map(([key, value]) => [
      key,
      key.toLowerCase().includes("capacity") ? selectedCapacity?.name || value : value,
    ]),
    ...(selectedCapacity?.specifications || []),
  ] : [];
  const activeImage = selection?.productId === productId ? selection.activeImage : 0;
  const capacityFolder = selectedCapacity?.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const gallery = selectedCapacity && product?.gallery?.length
    ? product.gallery.map((image) => ({ ...image, src: `/catalog/${product.slug}/${capacityFolder}/images/${image.src.split("/").pop()}` }))
    : product?.gallery?.length ? product.gallery : [{ src: product?.image, alt: product?.title }];

  if (!product) {
    return <div className="not-found"><span className="section-label">PRODUCT NOT FOUND</span><h1>We couldn’t find that machine.</h1><Link to="/">Return to products</Link></div>;
  }

  const setImage = (index) => setSelection({ productId, capacity: selectedCapacity, activeImage: index });
  const chooseCapacity = (capacity) => setSelection({ productId, capacity, activeImage: 0 });
  const moveImage = (step) => setImage((activeImage + step + gallery.length) % gallery.length);
  const price = selectedCapacity?.price || product.price || "Request a quotation";

  return (
    <div className="page product-detail-page">
      {/* <div className="breadcrumb"><Link to="/">Home</Link><span>›</span><span>{product.category}</span><span>›</span><b>{product.title}</b></div> */}

      <section className="detail-top">
        <div className="detail-gallery">
          <div className="gallery">
            {/* <span className="badge">{product.category}</span> */}

            <img className="gallery-main-image" src={gallery[activeImage].src} alt={gallery[activeImage].alt || product.title}/>

            {gallery.length > 1 && <><button className="gallery-nav gallery-prev" type="button" onClick={() => moveImage(-1)} aria-label="Previous image">‹</button><button className="gallery-nav gallery-next" type="button" onClick={() => moveImage(1)} aria-label="Next image">›</button><span className="gallery-count">{String(activeImage + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span></>}

            {/* <span className="gallery-label">{gallery[activeImage].alt}</span> */}

          </div>

          {/* {gallery.length > 1 && <div className="thumbs" aria-label="Product images">{gallery.map((image, index) => <button className={index === activeImage ? "thumb active" : "thumb"} type="button" key={`${image.src}-${index}`} onClick={() => setImage(index)} aria-label={`Show image ${index + 1}: ${image.alt}`}><img src={image.src} alt=""/></button>)}</div>} */}

          {product.imageNote && <p className="image-note">{product.imageNote}</p>}
        </div>

        <div className="detail-content reference-detail-content">
          {/* <div className="detail-kicker"><span className="detail-kicker-dot"/>{product.category}<span>/</span> PRODUCT DETAILS</div> */}
          <h1>{product.title}</h1>
          <section className="reference-detail-section">
            <h2>Short Description</h2>
            <p>{product.shortDescription}</p>
            <p className="reference-capacity-line">Selected capacity: <strong>{selectedCapacity?.name}</strong></p>
          </section>
          <section className="reference-detail-section reference-capacity-panel">
            <h2>Select capacity</h2>
            <div className="capacity-options">{product.capacities.map((capacity) => <button key={capacity.name} className={selectedCapacity?.name === capacity.name ? "capacity-choice selected" : "capacity-choice"} type="button" aria-pressed={selectedCapacity?.name === capacity.name} onClick={() => chooseCapacity(capacity)}><span>{capacity.name}</span><small>{capacity.price || "Ask for price"}</small>{selectedCapacity?.name === capacity.name && <i>✓</i>}</button>)}</div>
          </section>
          <section className="reference-detail-section">
            <h2>Specifications for {selectedCapacity?.name}</h2>
            <p className="capacity-dimensions-note">Capacity-specific dimensions below are indicative planning estimates. Confirm final dimensions and ratings with the manufacturer.</p>
            <ul className="reference-spec-list">{selectedSpecifications.map(([key, value]) => <li key={key}><strong>{key}:</strong> {value}{key.toLowerCase().includes("estimated") && <small className="spec-estimate-label">Planning estimate — verify with supplier</small>}</li>)}</ul>
          </section>
          <section className="reference-detail-section">
            <h2>Description</h2>
            <p>{product.details}</p>
          </section>
          <div className="reference-price-row"><span>Price</span><strong>{price}</strong></div>
          <div className="reference-actions">
            <button className="primary-btn enquiry-btn" type="button" onClick={() => navigate(`/enquiry?product=${encodeURIComponent(product.title)}&capacity=${encodeURIComponent(selectedCapacity?.name || "")}`)}>Enquire about this model <span>→</span></button>
            {/* <a className="spec-doc-link" href={`/catalog/${product.slug}/${capacityFolder}/specification.docx`} download>Download specification <span>↓</span></a> */}
          </div>
        </div>
      </section>

      {/* <section className="product-information reference-components-section">
        <div className="components-heading"><div><span className="section-label">PARTS THAT DO THE WORK</span><h2>Components & functions</h2></div><span>{product.components.length.toString().padStart(2, "0")} COMPONENTS</span></div>
        <div className="component-grid">{product.components.map((component, index) => <article className="component-card" key={component}><span className="component-number">{String(index + 1).padStart(2, "0")}</span><div><b>{component}</b><p>{getComponentFunction(product.id, component)}</p></div></article>)}</div>
      </section> */}
    </div>
  );
}

function getComponentFunction(productId, component) {
  const functions = {
    "autoclave": {
      "SS Chamber": "Holds the items being sterilized and withstands the chamber’s operating conditions.",
      "Pressure Gauge": "Shows the pressure inside the chamber during operation.",
      "Safety Valve": "Releases excess pressure to support safe operation.",
      "Digital Controller": "Controls and displays temperature, cycle time and operating status.",
      "Heating Element": "Heats water to generate the steam used for sterilization.",
    },
    "bod-incubator": {
      "Digital Controller": "Sets and displays the selected incubation temperature.",
      "SS Chamber": "Provides the controlled space for incubating samples.",
      "Cooling System": "Removes heat to maintain the required low-temperature conditions.",
      "Shelves": "Support sample bottles and containers inside the chamber.",
      "Door Gasket": "Seals the door to help maintain chamber conditions.",
    },
    "tofu-machine": {
      "Soy Milk Unit": "Processes soybean slurry into soy milk for the next production stage.",
      "Grinding Unit": "Grinds soaked soybeans into a fine slurry.",
      "Heating Tank": "Heats soy milk during cooking and preparation.",
      "Filter": "Separates okara from the soy milk slurry.",
      "Tofu Press": "Presses curds to remove whey and form tofu blocks.",
    },
    "curd-incubator": {
      "Insulated Chamber": "Provides a contained space for controlled curd incubation.",
      "Digital Controller": "Sets and displays the target incubation temperature.",
      "Heating System": "Maintains the selected conditions while curd sets.",
      "Trays": "Hold milk containers inside the incubator.",
      "Door": "Closes the chamber and helps retain its temperature.",
    },
  };
  return functions[productId]?.[component] || "Supports the machine’s process and operating workflow.";
}

export default ProductDetails;
