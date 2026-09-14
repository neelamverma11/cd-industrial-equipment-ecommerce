import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Header() {

  const [search, setSearch] = useState("");

  const navigate = useNavigate();


  const handleSearch = (e) => {

    e.preventDefault();

    const value = search.trim().toLowerCase();

    if (value.includes("autoclave")) {
      navigate("/category/autoclave");
    }

    else if (
      value.includes("bod") ||
      value.includes("incubator")
    ) {
      navigate("/category/bod-incubator");
    }

    else if (value.includes("tofu")) {
      navigate("/category/tofu-machine");
    }

    else if (value.includes("curd")) {
      navigate("/category/curd-incubator");
    }

    else {
      navigate("/");
    }

  };


  return (
    <>

      {/* TOP BAR */}

      <div className="topbar">

        <span>
          support@machinemart.in
        </span>

        <div>

          <span>
            Track Order
          </span>

          <span>
            Become a Seller
          </span>

        </div>

      </div>


      {/* HEADER */}

      <header className="header">

        <Link
          to="/"
          className="logo"
        >

          <span className="logo-mark">
            M
          </span>

          <span>
            Machine<span>Mart</span>
          </span>

        </Link>


        {/* SEARCH */}

        <form
          className="search"
          onSubmit={handleSearch}
        >

          <input

            type="text"

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }

            placeholder="Search machines, products and categories..."

          />

          <button type="submit">
            🔍
          </button>

        </form>


        {/* HEADER BUTTONS */}

        <nav className="header-actions">

          <Link to="/enquiry">

            👤

            <small>
              Enquiry
            </small>

          </Link>


          <Link to="/">

            ♡

            <small>
              Wishlist
            </small>

          </Link>


          <Link to="/enquiry">

            🛒

            <small>
              Cart
            </small>

          </Link>

        </nav>

      </header>

    </>
  );
}

export default Header;