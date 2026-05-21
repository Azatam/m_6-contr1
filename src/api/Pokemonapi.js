import axios from "axios";

export const fetchPokemons = async () => {
  const response = await axios.get(
    "https://pokeapi.co/api/v2/pokemon?limit=20",
  );

  return response.data.results;
};
