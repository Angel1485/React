import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';

export default function Membresias() {
  const [miPlan, setMiPlan] = useLocalStorage('gym_membership', null);
  const { showToast } = useToast();

  const planes = [
    { id: 1, nombre: 'Básico', precio: 29.99, beneficios: ['Acceso a pesas', 'Casillero'] },
    { id: 2, nombre: 'Premium', precio: 49.99, beneficios: ['Acceso total', 'Clases grupales', 'Casillero'] },
    { id: 3, nombre: 'VIP', precio: 89.99, beneficios: ['Acceso 24/7', 'Entrenador personal', 'Sauna'] },
  ];

  const comprarPlan = (plan) => {
    // Si ya tiene este plan, no hacemos nada
    if (miPlan?.id === plan.id) return;

    // Ejecutamos la compra directamente y mostramos el Toast
    setMiPlan({ ...plan, fechaCompra: new Date().toLocaleDateString() });
    showToast(`¡Membresía ${plan.nombre} adquirida por $${plan.precio}!`, 'success');
  };

  return (
    <div>
      <h2 className="section-title">Nuestras Membresías</h2>
      
      {miPlan && (
        <div className="current-plan-banner">
          <h3>Tu plan actual: {miPlan.nombre} 💳</h3>
          <p>Adquirido el: {miPlan.fechaCompra} | Vence en: 30 días</p>
        </div>
      )}

      <div className="planes-grid">
        {planes.map(plan => {
          const esPlanActual = miPlan?.id === plan.id;
          
          return (
            <div key={plan.id} className={`plan-card ${esPlanActual ? 'active-plan' : ''}`}>
              <h3>{plan.nombre}</h3>
              <p className="plan-price">${plan.precio}<span>/mes</span></p>
              <ul className="plan-features">
                {plan.beneficios.map((b, i) => <li key={i}>✓ {b}</li>)}
              </ul>
              <button 
                className="btn-primary" 
                onClick={() => comprarPlan(plan)}
                disabled={esPlanActual}
              >
                {esPlanActual ? 'Plan Actual Activo' : 'Adquirir Plan'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}