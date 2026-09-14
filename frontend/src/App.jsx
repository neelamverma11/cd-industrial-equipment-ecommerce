import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Category from "./pages/Category";
import ProductDetails from "./pages/ProductDetails";
import Enquiry from "./pages/Enquiry";

function App() {
  return (
    <div className="app">

      <Header />

      <main>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/category/:categorySlug"
            element={<Category />}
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