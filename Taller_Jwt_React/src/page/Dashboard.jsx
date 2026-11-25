import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';
import ListarVehiculos from '../components/ListarVehiculos'

function Vehiculos(){

    const [marca, setMarca] = useState("");
    const [modelo, setModelo] = useState("");
    const [archivo, setArchivo] = useState(null);
    const [errorMsg, setErrorMsg] = useState("");
    const [succesMsg, setSuccesMsg] = useState("");
    const [listaVehiculos, setListaVehiculos] = useState([]);
    const navigate = useNavigate();
    const {token} = useAuth();

    const cargarVehiculos = useCallback(async () => {
        try {
            //console.log("Token  " , token); 
            const response = await fetch(`${API_BASE_URL}/auth/vehiculos/listar`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("No se pudo obtener la lista de vehiculos");
            }

            const datos = await response.json();
            setListaVehiculos(datos);

        } catch (error) {
            setErrorMsg(error.message);
        }
    },[token])

    useEffect(()=>{
        cargarVehiculos();
    }, [cargarVehiculos])

    const manejarArchivo = (e)=> {
        setArchivo(e.target.files[0])
    }

    const manejarSubmit = async (e) =>{

        e.preventDefault();

        setErrorMsg("");
        setSuccesMsg("");

        if(!archivo){
            setErrorMsg("Debe seleccionar una foto del vehiculo")
            return;
        }

        const formData = new FormData();
        formData.append("file", archivo)
        formData.append("marca", marca)
        formData.append("modelo", modelo)

        try {
            const response = await fetch(`${API_BASE_URL}/auth/vehiculos/registrar`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }, body: formData
            });

            if(!response.ok){
                throw new Error("No se pudo registrar el vehiculo")
            }

            setSuccesMsg("Vehiculo registrado con exito");
            setMarca("");
            setModelo("");
            setArchivo(null);
            cargarVehiculos();
        } catch (error) {
            setErrorMsg(error.message)
        }
    }

    return(
        <div>
          <h1>Gestion de Vehiculo</h1>
            <h2>Registrar nuevo vehiculo</h2>

            <form onSubmit={manejarSubmit}  style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div>
                    <label>Marca: </label>
                    <input 
                        type="text"
                        value={marca}
                        onChange={(e) => setMarca(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Modelo: </label>
                    <input 
                        type="text"
                        value={modelo}
                        onChange={(e) => setModelo(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Foto: </label>
                    <input 
                        type="file"
                        accept="image/*"
                        onChange={manejarArchivo} 
                    />
                </div>

                <button type="submit" style={{ padding: '10px', backgroundColor: '#00d2ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}> Registrar Vehiculo</button>

                <div>
                    <button onClick={() => navigate("/perfil")} style={{ padding: '10px', backgroundColor: '#00d2ff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Volver al perfil</button>
                </div>
            </form>

            {errorMsg && <p> {errorMsg} </p>}
            {succesMsg && <p> {succesMsg} </p>}

            <ListarVehiculos vehiculos = {listaVehiculos} />

        </div>
    )
} export default Vehiculos;