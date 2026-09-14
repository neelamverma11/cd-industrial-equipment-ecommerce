import { Link } from "react-router-dom";

function Footer() {

  return (

    <footer className="footer">

      <div>

        <h2>
          MachineMart
        </h2>

        <p>
          Industrial, laboratory and food-processing
          machines for businesses and institutions.
        </p>

      </div>


      <div>

        <h3>
          Categories
        </h3>

        <Link to="/category/autoclave">
          Autoclaves
        </Link>

        <Link to="/category/bod-incubator">
          BOD Incubators
        </Link>

        <Link to="/category/tofu-machine">
          Tofu Machines
        </Link>

        <Link to="/category/curd-incubator">
          Curd Incubators
        </Link>

      </div>


      <div>

        <h3>
          Customer Support
        </h3>

        <p>
          Product enquiry
        </p>

        <p>
          Bulk orders
        </p>

        <p>
          Technical support
        </p>

      </div>


      <div>

        <h3>
          Contact
        </h3>

        <p>
          📞 +91 98765 43210
        </p>

        <p>
          ✉ support@machinemart.in
        </p>

      </div>


      <div className="copyright">

        © 2026 MachineMart.
        All rights reserved.

      </div>

    </footer>

  );
}

export default Footer;