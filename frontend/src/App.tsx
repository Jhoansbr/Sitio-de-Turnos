import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [status, setStatus] = useState("Conectando con el backend...");

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/health")
      .then((res) => setStatus(res.data.message))
      .catch(() => setStatus("No se pudo conectar con el backend. ¿Está corriendo?"));
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Agenda Turnos</h1>
      <p>Estado del backend: {status}</p>
    </div>
  );
}

export default App;
