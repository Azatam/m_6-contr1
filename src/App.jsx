import { useQuery } from "@tanstack/react-query";
import { fetchPokemons } from "./api/pokemonApi";
import { PokemonCard } from "./components/PokemonCard";

function App() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pokemons"],
    queryFn: fetchPokemons,
  });

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Error...</h1>;
  }

  return (
    <div className="container">
      {data.map((pokemon, index) => (
        <PokemonCard key={pokemon.name} pokemon={pokemon} index={index} />
      ))}
    </div>
  );
}

export default App;
