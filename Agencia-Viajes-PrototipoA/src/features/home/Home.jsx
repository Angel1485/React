import { Link } from 'react-router-dom';
import { useState } from 'react';

const DESTINOS_POPULARES = [
  { id: 1, nombre: 'Cancún', precio: 450, imagen: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=600&q=80' },
  { id: 2, nombre: 'París', precio: 890, imagen: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80' },
  { id: 3, nombre: 'Tokio', precio: 1200, imagen: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80' },
  { id: 4, nombre: 'Nueva York', precio: 750, imagen: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80' },
];

export default function Home() {
  const [origen, setOrigen] = useState('');
  const [destino, setDestino] = useState('');
  const [fecha, setFecha] = useState('');

  const handleBuscar = (e) => {
    e.preventDefault();
    if (!origen || !destino || !fecha) {
      alert('Por favor completa todos los campos para buscar tu vuelo.');
      return;
    }
    alert(`Buscando vuelos de ${origen} a ${destino} para el ${fecha}... (Simulación)`);
  };

  return (
    <div className="home-container">
      {/* Barra de Navegación Pública */}
      <nav className="public-navbar">
        <div className="logo">
          <h2>Aviatur <span>Prototipo</span></h2>
        </div>
        <div className="nav-links">
          <a href="#destinos">Destinos</a>
          <a href="#promociones">Promociones</a>
          <Link to="/login" className="btn-login-nav">Ingresar</Link>
        </div>
      </nav>

      {/* Hero Section con Buscador */}
      <header className="hero-section">
        <div className="hero-content">
          <h1>Reserva tu próxima aventura</h1>
          <p>Encuentra vuelos baratos, hoteles y paquetes turísticos con la mejor asesoría.</p>
          
          <form className="search-bar" onSubmit={handleBuscar}>
            <div className="search-input-group">
              <label>Origen</label>
              <input 
                type="text" 
                placeholder="Ciudad de origen" 
                value={origen} 
                onChange={e => setOrigen(e.target.value)} 
              />
            </div>
            <div className="search-input-group">
              <label>Destino</label>
              <input 
                type="text" 
                placeholder="Ciudad de destino" 
                value={destino} 
                onChange={e => setDestino(e.target.value)} 
              />
            </div>
            <div className="search-input-group">
              <label>Fecha</label>
              <input 
                type="date" 
                value={fecha} 
                onChange={e => setFecha(e.target.value)} 
              />
            </div>
            <button type="submit" className="btn-search">Buscar Vuelos</button>
          </form>
        </div>
      </header>

      {/* Sección de Promociones */}
      <section id="promociones" className="promotions-section">
        <h2>Promociones de temporada</h2>
        <div className="promo-grid">
          <div className="promo-card">
            <h3>Vuelos Nacionales</h3>
            <p>Hasta 30% de descuento en tiquetes.</p>
            <button className="btn-promo">Ver más</button>
          </div>
          <div className="promo-card secondary">
            <h3>Paquetes Todo Incluido</h3>
            <p>Viaja a la playa con todo pagado.</p>
            <button className="btn-promo">Ver más</button>
          </div>
        </div>
      </section>

      {/* Destinos Populares */}
      <section id="destinos" className="destinations-section">
        <h2>Destinos Populares</h2>
        <div className="destination-grid">
          {DESTINOS_POPULARES.map(dest => (
            <div key={dest.id} className="destination-card">
              <img src={dest.imagen} alt={dest.nombre} />
              <div className="destination-info">
                <h3>{dest.nombre}</h3>
                <p>Desde <strong>${dest.precio}</strong></p>
                <Link to="/login" className="btn-reservar">Reservar</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="public-footer">
        <p>© 2024 Aviatur Prototipo. Todos los derechos reservados.</p>
        <p>Este es un sitio de demostración. No se procesan pagos reales.</p>
      </footer>
    </div>
  );
}