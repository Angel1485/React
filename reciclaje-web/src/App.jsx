import { useEffect, useState } from "react";
import PuntoForm from "./components/PuntoForm";
import PuntoCard from "./components/PuntoCard";
import "./App.css";

function App() {
  const [puntos, setPuntos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // GET al iniciar
  useEffect(() => {
    const cargarPuntos = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/puntos");
        if (!res.ok) throw new Error("Error al cargar");
        const data = await res.json();
        setPuntos(data);
      } catch (err) {
        console.error(err);
        setError("No se pudo conectar con el backend");
      } finally {
        setCargando(false);
      }
    };

    cargarPuntos();
  }, []);

  // Agrega el nuevo punto al listado sin recargar
  const handleCreado = (nuevoPunto) => {
    setPuntos((prev) => [...prev, nuevoPunto]);
  };

  return (
    <div className="app">
      <header>
        <h1>♻️ Puntos de Reciclaje Urbanos</h1>
        <p>Registra y consulta los puntos de reciclaje de la ciudad</p>
      </header>

      <main>
        <section className="form-section">
          <PuntoForm onCreado={handleCreado} />
        </section>

        <section className="list-section">
          <h2>Puntos registrados ({puntos.length})</h2>

          {cargando && <p>Cargando...</p>}
          {error && <p className="error">{error}</p>}
          {!cargando && puntos.length === 0 && !error && (
            <p>Aún no hay puntos registrados.</p>
          )}

          <div className="grid">
            {puntos.map((punto) => (
              <PuntoCard key={punto.id} punto={punto} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;