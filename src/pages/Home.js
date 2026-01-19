import { useNavigate } from "react-router-dom";
import "../styles/main.css";
import Navbar from "../components/Navbar";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
    <Navbar />

    <div className="container">
      <div className="card" style={{ textAlign: "center" }}>
        <h2 style={{ color: "#333" }}>Certification Management System</h2>

        <p style={{ marginBottom: "20px" }}>
          Secure verification platform
        </p>

        <button onClick={() => navigate("/login")}>
          Login
        </button>

        <button
          style={{ background: "#38a169" }}
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </div>
    </div>
    </>
  );
}
