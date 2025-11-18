import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg mt-0 mb-5 ">
        <div className="container-fluid">
          <Link
            to="/"
            style={{
              fontWeight: 900,
              fontSize: 19,
              textDecoration: "none",
              color: "#fff",
            }}
            className="navbar-brand"
          >
            Call Center
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          ></button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <div className="navbar-nav me-auto mb-2 mb-lg-0">
              <span className="m-3 link-offset-3">
                <Link to="/" style={{ textDecoration: "none", color: "#fff" }}>
                  Home
                </Link>
              </span>
              <span className="m-3 link-offset-3">
                <Link
                  to="/table"
                  style={{ textDecoration: "none", color: "#fff" }}
                >
                  Table
                </Link>
              </span>
              <span className="m-3 link-offset-3">
                <Link
                  to="/dashboard"
                  style={{ textDecoration: "none", color: "#fff" }}
                >
                  Dashboard
                </Link>
              </span>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
