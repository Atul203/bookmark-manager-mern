import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h3>Bookmark Manager</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;
