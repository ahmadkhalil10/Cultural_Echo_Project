import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg ce-nav">
      <div className="container-fluid px-3">
        <NavLink className="navbar-brand" to="/">🌍 Cultural Echo</NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#ceNav"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="ceNav">
          <ul className="navbar-nav ms-auto gap-1">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/explore">Explore</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/memories">Share Memory</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/sustainable">Sustainable</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
