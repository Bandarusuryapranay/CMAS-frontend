import { useState, useEffect } from "react";
import api from "../api";
import "../styles/main.css";
import Navbar from "../components/Navbar";
export default function Applicant() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    loadCerts();
  }, []);

  const loadCerts = async () => {
    const res = await api.get("/api/certifications/my");
    setCerts(res.data);
  };

  const submit = async () => {
    await api.post("/api/certifications", {
      title,
      description
    });

    setTitle("");
    setDescription("");
    loadCerts();
  };

  return (
  <>
    <Navbar />

    <div className="app-container">

      {/* HERO */}
      <div className="hero">
        <h2>Welcome Back 👋</h2>
        <p>Manage and track your certifications easily</p>
      </div>

      

      {/* SUBMIT */}
      <div className="submit-card">
        <h3>Submit New Certification</h3>

        <input
          placeholder="Certification Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button onClick={submit}>Submit</button>
      </div>

      {/* LIST */}
      <h3 style={{ color: "white", marginBottom: "15px" }}>
        Your Certifications
      </h3>

      <div className="cert-list">
        {certs.map(c => (
          <div key={c._id} className="cert-card-ui">
            <p><b>ID:</b> {c._id}</p>
            <p><b>Title:</b> {c.title}</p>
            <p><b>Description:</b> {c.description}</p>

            <span className={`status ${c.status}`}>
              {c.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  </>

);
}

  
