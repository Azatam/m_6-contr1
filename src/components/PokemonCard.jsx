export const PokemonCard = ({ pokemon, index }) => {
  const id = index + 1;

  return (
    <div className="card">
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={pokemon.name}
      />

      <h2>{pokemon.name}</h2>

      <p>ID: {id}</p>
    </div>
  );
};
