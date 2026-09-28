import { Routes, Route, Navigate, useParams } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import products from "./data/products";
import ProductDetails from "./pages/ProductDetails";
import Enquiry from "./pages/Enquiry";

function CategoryRedirect() {
  const { categorySlug } = useParams();
  const product = products.find((item) => item.slug === categorySlug);
  return <Navigate to={product ? `/product/${product.id}` : "/"} replace />;
}

function App() {
  return (
    <div className="app">

      <Header />

      <main>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/category/:categorySlug"
            element={<CategoryRedirect />}
          />

          <Route
            path="/product/:productId"
            element={<ProductDetails />}
          />

          <Route
            path="/enquiry"
            element={<Enquiry />}
          />

        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;