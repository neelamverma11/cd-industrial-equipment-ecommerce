import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const categories = [
  ["Autoclaves", "autoclave"],
  ["BOD incubators", "bod-incubator"],
  ["Tofu machines", "tofu-machine"],
  ["Curd incubators", "curd-incubator"],
];

function Header() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const value = search.trim().toLowerCase();
    if (value.includes("autoclave")) navigate("/product/autoclave");
    else if (value.includes("curd")) navigate("/product/curd-incubator");
    else if (value.includes("tofu")) navigate("/product/tofu-machine");
    else if (value.includes("bod") || value.includes("incubator")) navigate("/product/bod-incubator");
    else navigate("/#catalog");
    setMenuOpen(false);
  };

  return (
    <>
      {/* <div className="topbar"><span>Questions? <a href="mailto:support@machinemart.in">support@machinemart.in</a></span><div><span>Equipment for labs & food processing</span><span className="topbar-dot">●</span><span>India</span></div></div> */}
      <header className="header">
        <Link to="/" className="logo" aria-label="MachineMart home"><span className="logo-mark">M</span><span>Machine<span>Mart</span><small>PROCESS EQUIPMENT</small></span></Link>

        {/* <form className="search" onSubmit={handleSearch} role="search"><input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search machines, capacities or categories" aria-label="Search machines"/><button type="submit" aria-label="Search">⌕</button></form>
        <button className="mobile-menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? "×" : "☰"}</button> */}

        {/* <nav className="header-actions"><Link to="/enquiry"><span>✉</span><small>Enquiry</small></Link><Link className="header-quote" to="/enquiry">Request a quote <span>→</span>
        </Link></nav> */}

        <nav className={menuOpen ? "header-categories open" : "header-categories"} aria-label="Product categories">
          <Link to="/#catalog" onClick={() => setMenuOpen(false)}>All products</Link>
          {categories.map(([title, slug]) => <Link key={slug} to={`/product/${slug}`} onClick={() => setMenuOpen(false)}>{title}</Link>)}
          <Link className="mobile-quote" to="/enquiry" onClick={() => setMenuOpen(false)}>Request a quote →</Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
