import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <button
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        padding: "10px 20px",
        borderRadius: "8px",
        background: "#e53e3e",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}
      onClick={logout}
    >
      Logout
    </button>
  );
}
