import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './features/auth/Login';
import Register from './features/auth/Register';
import Dashboard from './features/dashboard/Dashboard';
import Perfil from './features/profile/Perfil';
import Membresias from './features/membresias/Membresias';
import GenerarQR from './features/qr/GenerarQR';
import ValidarQR from './features/qr/ValidarQR';
import WhatsAppDescuentos from './features/marketing/WhatsAppDescuentos';
import ExportarDatos from './features/reports/ExportarDatos';
import AsignacionEntrenamiento from './features/training/AsignacionEntrenamiento';
import PantallaEntrenamiento from './features/training/PantallaEntrenamiento';
import InformePago from './features/payments/InformePago';
import GestionClientes from './features/admin/GestionClientes';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="membresias" element={<Membresias />} />
            <Route path="qr/generar" element={<GenerarQR />} />
            <Route path="qr/validar" element={<ValidarQR />} />
            <Route path="whatsapp" element={<WhatsAppDescuentos />} />
            <Route path="exportar" element={<ExportarDatos />} />
            <Route path="entrenamiento/asignar" element={<AsignacionEntrenamiento />} />
            <Route path="entrenamiento/rutina" element={<PantallaEntrenamiento />} />
            <Route path="informe-pago" element={<InformePago />} />
            <Route path="admin/clientes" element={<GestionClientes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}