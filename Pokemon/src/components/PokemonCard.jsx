function PokemonCard(props) {
  const { poke } = props;

  const parteUrl = poke.url.split('/');
  const id = parteUrl[parteUrl.length - 2];
 // const imagenUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png`;  // Pruebas de Imagen 
  const imagenUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

// console.log("ID:", id, "URL CREADA:", imagenUrl);  // Para ver en consola errores

  return (
    <div>
      <img src={imagenUrl} alt={poke.name} referrerPolicy="no-referrer" />
      <h3>{poke.name}</h3>
      <p>Número #{id}</p>
    </div>
  );
}

export default PokemonCard; 