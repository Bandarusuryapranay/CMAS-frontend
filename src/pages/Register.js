import { useState } from "react";
import api from "../api";
import "../styles/main.css";
import Navbar from "../components/Navbar";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("APPLICANT");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const register = async () => {
    try {
      setError("");
      setSuccess("");

      const res = await api.post("/api/auth/register", {
        email,
        password,
        role
      });

      setSuccess(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <><Navbar/>
    <div className="container">
      <div className="card">

        <h2 style={{color:"#333"}}>Register</h2>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <input placeholder="Email"
          onChange={e => setEmail(e.target.value)} />

        <input type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)} />

        <select
          style={{ width: "100%", padding: "12px", marginTop: "15px" }}
          onChange={e => setRole(e.target.value)}
        >
          <option value="APPLICANT">Applicant</option>
          <option value="VERIFIER">Verifier</option>
        </select>

        <button onClick={register}>Register</button>
      </div>
    </div>
    </>
  );
}
