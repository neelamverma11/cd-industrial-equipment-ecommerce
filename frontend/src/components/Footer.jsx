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

        <Link to="/product/autoclave">
          Autoclaves
        </Link>

        <Link to="/product/bod-incubator">
          BOD Incubators
        </Link>

        <Link to="/product/tofu-machine">
          Tofu Machines
        </Link>

        <Link to="/product/curd-incubator">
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
          📞 +91 7206751771
        </p>

        <p>
          ✉ neelam.vma10@gmail.com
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