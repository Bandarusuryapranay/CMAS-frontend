import { useState } from "react";
import api from "../api";
import "../styles/main.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); 

  const login = async () => {
    try {
      setError("");

      const res = await api.post("/api/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

        if (res.data.role === "APPLICANT")
            navigate("/applicant");
        else
            navigate("/verifier");


    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    }
  };

  return (
    <><Navbar />
    <div className="container">
      <div className="card">

        <h2 style={{color:"#333"}}>Login</h2>

        {error && <p className="error">{error}</p>}

        <input placeholder="Email"
          onChange={e => setEmail(e.target.value)} />

        <input type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)} />

        <button onClick={login}>Login</button>

      </div>
    </div>
    </>
  );
}
