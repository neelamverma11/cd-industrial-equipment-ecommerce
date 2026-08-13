import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {

  const [activeMenu, setActiveMenu] = useState(null);

  const menus = {
    "Food Processing": [
      "Tofu Making Machine",
      "Food Processing Equipment",
      "Food Mixing Machine",
      "Paneer Making Machine"
    ],

    "Lab & Pharma": [
      "BOD Incubator",
      "Autoclave",
      "Laboratory Incubator",
      "Laboratory Equipment"
    ],

    "Dairy Equipment": [
      "Curd Making Incubator",
      "Milk Processing Equipment",
      "Paneer Making Machine",
      "Dairy Equipment"
    ],

    "Industrial Equipment": [
      "Industrial Machines",
      "Heating Equipment",
      "Processing Equipment",
      "Custom Machinery"
    ]
  };

  return (
    <header className="site-header">

      {/* TOP BAR */}

      <div className="top-header">

        <div className="container header-main">

          <Link
            to="/"
            className="brand"
          >
            <div className="brand-icon">
              IE
            </div>

            <div>
              <strong>
                INDUSTRIAL
              </strong>

              <span>
                EQUIPMENTS
              </span>
            </div>

          </Link>


          {/* SEARCH */}

          <div className="search-box">

            <input
              type="text"
              placeholder="Search machines, equipment..."
            />

            <button>
              🔍
            </button>

          </div>


          {/* ACCOUNT */}

          <div className="header-actions">

            <Link to="/enquiry">
              <span>♡</span>
              Enquiry
            </Link>

            <Link to="/account">
              <span>👤</span>
              Account
            </Link>

          </div>

        </div>

      </div>


      {/* CATEGORY NAVIGATION */}

      <div className="category-navigation">

        <div className="container category-inner">

          {Object.keys(menus).map((menu) => (

            <div
              className="menu-item"
              key={menu}
              onMouseEnter={() =>
                setActiveMenu(menu)
              }
            >

              <span>
                {menu}
              </span>

              <span className="arrow">
                ▾
              </span>


              {/* MEGA MENU */}

              {activeMenu === menu && (

                <div
                  className="mega-menu"
                  onMouseLeave={() =>
                    setActiveMenu(null)
                  }
                >

                  <div className="mega-sidebar">

                    <h4>
                      {menu}
                    </h4>

                    <div className="mega-sidebar-item active">
                      All {menu}
                    </div>

                    <div className="mega-sidebar-item">
                      Popular Products
                    </div>

                    <div className="mega-sidebar-item">
                      New Products
                    </div>

                    <div className="mega-sidebar-item">
                      Custom Equipment
                    </div>

                  </div>


                  <div className="mega-content">

                    <h3>
                      {menu}
                    </h3>

                    <div className="mega-products">

                      {menus[menu].map(
                        (item) => (

                          <Link
                            key={item}
                            to="/products"
                            className="mega-product"
                          >

                            <div className="mega-product-icon">
                              ⚙
                            </div>

                            <span>
                              {item}
                            </span>

                          </Link>

                        )
                      )}

                    </div>

                  </div>

                </div>

              )}

            </div>

          ))}


          <Link
            to="/products"
            className="all-products"
          >
            VIEW ALL PRODUCTS
          </Link>

        </div>

      </div>

    </header>
  );
}

export default Navbar;