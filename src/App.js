import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Applicant from "./pages/Applicant";
import Verifier from "./pages/Verifier";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/applicant"
          element={
            <ProtectedRoute role="APPLICANT">
              <Applicant />
            </ProtectedRoute>
          }
        />

        <Route
          path="/verifier"
          element={
            <ProtectedRoute role="VERIFIER">
              <Verifier />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
