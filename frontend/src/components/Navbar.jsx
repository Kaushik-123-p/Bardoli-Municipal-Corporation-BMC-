import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Bardoli Municipal Corporation</h1>
      <ul className="flex gap-6">
        <li>
          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-yellow-300">
            About
          </Link>
        </li>
        <li>
          <Link to="/services" className="hover:text-yellow-300">
            Services
          </Link>
        </li>
        <li>
          <Link to="/complaints" className="hover:text-yellow-300">
            Complaints
          </Link>
        </li>
        <li>
          <Link to="/payments" className="hover:text-yellow-300">
            Payments
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-yellow-300">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
