import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#eee" }}>
      <Link to="/home" style={{ marginRight: "1rem" }}>Home</Link>
      <Link to="/products" style={{ marginRight: "1rem" }}>Products</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}
