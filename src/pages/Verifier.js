import api from "../api";
import { useEffect, useState } from "react";
import "../styles/main.css";
import Navbar from "../components/Navbar";
export default function Verifier() {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    loadCerts();
  }, []);

  const loadCerts = async () => {
    const res = await api.get("/api/certifications");
    setCerts(res.data);
  };

  const update = async (id, status) => {
    await api.put(`/api/certifications/${id}`, { status });
    loadCerts();
  };


  return (
    <><Navbar/>
    <div>
      <h2 style={{ textAlign: "center", color: "white" }}>
        Verifier Dashboard
      </h2>

      {certs.map(c => (
        <div key={c._id} className="card">
          <p><b>Certification ID:</b> {c._id}</p>
          <p><b>Title:</b> {c.title}</p>
          <p><b>Description:</b> {c.description}</p>
          <p className={c.status}>{c.status}</p>

          {c.status === "PENDING" && (
            <>
              <button onClick={() => update(c._id, "APPROVED")}>
                Approve
              </button>
              <button onClick={() => update(c._id, "REJECTED")}>
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
    </>
  );
}
