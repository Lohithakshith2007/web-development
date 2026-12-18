import { NavLink } from "react-router";
import { useNavigate } from "react-router";


export default function Navbar() {
  const navigate = useNavigate();

  return (
    <>
    <nav>
      <NavLink to="/login">Login</NavLink> |
      <NavLink to="/">Home</NavLink> |
      <NavLink to="/about">About</NavLink> |
      <NavLink to="/dashboard">Dashboard</NavLink> |
      <NavLink to="/products">Products</NavLink>
    </nav>
          <button onClick={() => navigate(-1)}>back</button>

    </>
    
  );
}