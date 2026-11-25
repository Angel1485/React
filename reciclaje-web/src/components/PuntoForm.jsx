import { useState } from "react";

function PuntoForm({ onCreado }) {
  const [form, setForm] = useState({
    nombre: "",
    sector: "",
    material: "",
    capacidad: "",
  });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);

    try {
      const res = await fetch("http://localhost:8080/api/puntos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          capacidad: Number(form.capacidad),
        }),
      });

      if (!res.ok) throw new Error("Error al guardar");

      const nuevoPunto = await res.json();
      onCreado(nuevoPunto); // Notifica al padre para agregar al listado

      // Limpia el formulario
      setForm({ nombre: "", sector: "", material: "", capacidad: "" });
    } catch (err) {
      console.error(err);
      alert("No se pudo guardar el punto de reciclaje");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="punto-form" onSubmit={handleSubmit}>
      <h2>Registrar nuevo punto</h2>

      <input
        name="nombre"
        placeholder="Nombre del punto"
        value={form.nombre}
        onChange={handleChange}
        required
      />
      <input
        name="sector"
        placeholder="Sector / barrio"
        value={form.sector}
        onChange={handleChange}
        required
      />
      <input
        name="material"
        placeholder="Material que recibe"
        value={form.material}
        onChange={handleChange}
        required
      />
      <input
        name="capacidad"
        type="number"
        placeholder="Capacidad (unidades)"
        value={form.capacidad}
        onChange={handleChange}
        required
        min="0"
      />

      <button type="submit" disabled={enviando}>
        {enviando ? "Guardando..." : "Guardar punto"}
      </button>
    </form>
  );
}

export default PuntoForm;