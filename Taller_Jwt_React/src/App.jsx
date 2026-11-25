import './App.css'
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Perfil from './page/Perfil';
import Vehiculos from './page/Vehiculos';
import Login from './page/Login';
import Registrar from './page/Registrar';
import Acerca from './page/Acerca';
import Dashboard from './page/Dashboard';

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element = {<Login />} />
          <Route element = {<ProtectedRoute/>} >
            <Route  path = "/perfil" element ={<Perfil/>}/>
            <Route  path = "/vehiculos" element ={<Vehiculos/>}/>
            <Route  path = "/dashboard" element ={<Dashboard/>}/>
          </Route>
          <Route path="*" element = {<Navigate to="/login" replace/>} />
          <Route path="/registrar" element={<Registrar/>} />
          <Route path="/acerca" element={<Acerca/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App
