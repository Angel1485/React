import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';

function ListarVehiculos({vehiculos}) {
    const [fotosUrl, setFotoUrls] = useState({});
    const {token} = useAuth();

    //console.log("Token  " , token); 
    useEffect(()=> {

        if (!vehiculos || vehiculos.length === 0 || !token) {
            console.warn("No hay vehículos para descargar fotos.");
            return;
        }

        const urlsCreadas = [];

        const descargarFotos = async ()=> {
            //console.log("-> Iniciando descarga de fotos para los vehículos...");

            for(const vehiculo of vehiculos){
                //console.log(`-> Pidiendo foto para ID: ${vehiculo.id}`);
                try {
                    const res = await fetch(`${API_BASE_URL}/auth/vehiculos/${vehiculo.id}/foto`,{
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    });

                    if(res.ok){
                        const blob = await res.blob();
                        const urlLocal = URL.createObjectURL(blob);
                        urlsCreadas.push(urlLocal);
                        setFotoUrls((prev)=> ({
                            ...prev, [vehiculo.id]: urlLocal
                        }))
                        // console.log(`Intentando descargar foto para vehículo ID: ${vehiculo.id}`);
                    }else{
                        //   console.error(`Error en respuesta de foto para ID ${vehiculo.id}:`, res.status);
                    }
                    
                } catch (error) {
                    console.log("Fallo al Descargar la Foto", error);
                    
                }
            }

        }

        if(vehiculos.length > 0 ){
            descargarFotos()
        }

        return ()=> {
            for (const url of urlsCreadas){
                URL.revokeObjectURL(url)
            }
        };
    } ,[vehiculos, token])

    return (
        <div>
            <h2>Vehiculos Registrados</h2>
            {(!vehiculos || vehiculos.length === 0 ) ? (
                <p> No hay vehiculos registrados</p>
            ) : (
                <ul>
                    {vehiculos.map((v) => (
                        <li key={v.id} style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                            <p>Marca {v.marca}</p>
                            <p>Modelo {v.modelo}</p>
                            <p>Tipo {v.mimeType}</p>
                            {fotosUrl[v.id] && (
                                <img src={fotosUrl[v.id]} alt="Foto del vehiculo" width="150" />
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}export default ListarVehiculos;