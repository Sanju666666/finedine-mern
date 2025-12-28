import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">FineDine</h2>

        <ul className="nav-links">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about">
              About
            </NavLink>
          </li>

          <li>
<NavLink to="/menu">Menu</NavLink>
</li>
           <li>
            <NavLink to="/contact">Contact</NavLink>
           </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
