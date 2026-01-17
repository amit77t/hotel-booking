import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/booking">Booking</Link>
      <Link to="/random">Random</Link>
      <Link to="/reset">Reset</Link>
    </nav>
  );
}
