import {
  useState
} from "react";

import {
  useSearchParams,
  Link
} from "react-router-dom";

import axios from "axios";


function Enquiry() {

  const [params] =
    useSearchParams();


  const [form, setForm] =
    useState({

      name: "",

      city: "",

      phone: "",

      email: "",

      product:
        params.get("product") || "",

      capacity:
        params.get("capacity") || "",

      message: "",

    });


  const [status, setStatus] =
    useState("");


  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value,

    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();


    setStatus(
      "Sending enquiry..."
    );


    try {

      await axios.post(

        "http://localhost:5000/api/enquiries",

        form

      );


      setStatus(
        "Enquiry submitted successfully. Our team will contact you."
      );


      setForm({

        name: "",
        city: "",
        phone: "",
        email: "",
        product: "",
        capacity: "",
        message: "",

      });

    }

    catch (error) {

      console.error(error);


      setStatus(
        "We could not send your enquiry just now. Please try again or email support@machinemart.in."
      );

    }

  };


  return (

    <div className="page enquiry-page">


      <div className="breadcrumb">

        <Link to="/">
          Home
        </Link>

        {" › "}

        Product Enquiry

      </div>



      <div className="enquiry-layout">


        {/* LEFT */}

        <div className="enquiry-intro">

          <span className="section-label">
            GET IN TOUCH
          </span>


          <h1>
            Tell Us What You Need
          </h1>


          <p>

            Fill in your details and machine
            requirement. We will use your enquiry
            to prepare the right quotation.

          </p>


          <div className="enquiry-points">

            <p>
              ✓ Product and capacity selection
            </p>

            <p>
              ✓ Custom configuration discussion
            </p>

            <p>
              ✓ Price / quotation request
            </p>

            <p>
              ✓ Installation and technical support
            </p>

          </div>

        </div>



        {/* FORM */}

        <form
          className="enquiry-form"
          onSubmit={handleSubmit}
        >

          <h2>
            Product Enquiry
          </h2>


          <div className="form-grid">


            <label>

              Name *

              <input

                type="text"

                name="name"

                required

                value={form.name}

                onChange={handleChange}

              />

            </label>



            <label>

              City *

              <input

                type="text"

                name="city"

                required

                value={form.city}

                onChange={handleChange}

              />

            </label>



            <label>

              Phone No. *

              <input

                type="tel"

                name="phone"

                required

                value={form.phone}

                onChange={handleChange}

              />

            </label>



            <label>

              Email

              <input

                type="email"

                name="email"

                value={form.email}

                onChange={handleChange}

              />

            </label>



            <label>

              Product

              <input

                type="text"

                name="product"

                value={form.product}

                onChange={handleChange}

              />

            </label>



            <label>

              Capacity / Model

              <input

                type="text"

                name="capacity"

                value={form.capacity}

                onChange={handleChange}

              />

            </label>


          </div>



          <label>

            Message / Requirement *

            <textarea

              name="message"

              required

              rows="6"

              value={form.message}

              onChange={handleChange}

              placeholder="Tell us your required capacity, quantity, application or any customization..."

            />

          </label>



          <button
            className="primary-btn"
            type="submit"
          >

            Submit Enquiry →

          </button>


          {status && (

            <div className="status">

              {status}

            </div>

          )}

        </form>

      </div>

    </div>

  );
}

export default Enquiry;
