import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './features/auth/Login';
import Register from './features/auth/Register';
import Dashboard from './features/dashboard/Dashboard';
import BookingList from './features/bookings/BookingList';
import NewBooking from './features/bookings/NewBooking';
import PaymentSimulator from './features/payments/PaymentSimulator';
import Home from './features/home/Home'; // <-- Importamos la nueva página

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Ruta Pública: Página de Inicio */}
          <Route path="/" element={<Home />} />
          
          {/* Rutas de Autenticación */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Rutas Protegidas (Dashboard, etc.) */}
          <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="reservas" element={<BookingList />} />
            <Route path="reservas/nueva" element={<NewBooking />} />
            <Route path="pago" element={<PaymentSimulator />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}