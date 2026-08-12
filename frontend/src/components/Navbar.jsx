import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">

      <div className="container nav-inner">

        <Link to="/" className="logo">
          Industrial<span>Equip</span>
        </Link>

        <nav>

          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/about">
            About Us
          </Link>

          <Link to="/contact">
            Contact
          </Link>

          <Link
            to="/enquiry"
            className="nav-button"
          >
            Request Quote
          </Link>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;