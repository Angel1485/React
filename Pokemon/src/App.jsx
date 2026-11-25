import { useEffect, useState } from 'react';
import './App.css'
import PokemonCard from './components/PokemonCard';

function App() {

  const [pokemones, setPokemones] = useState([]);

  useEffect(() => {
    const obtenerPokemones = async () => {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=15');
        const datos = await response.json();
        setPokemones(datos.results);
    }
    obtenerPokemones();
  }, []);

  return( 
    <div> 
      <h1>Lista de Pokemons</h1>
      <div>
        {pokemones.map((poke)=>{
          return <PokemonCard key = {poke.name} poke={poke}/>
        })}
      </div>
    </div> 
  );
}

export default App
