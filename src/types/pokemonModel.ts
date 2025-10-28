//Define interface type for Pokemon
export interface PokemonModel {
  name: string;
  url: string;
  image?: string;
}

//Define interface type for PokemonDetails
export interface PokemonDetailsModel {
  id: number;
  name: string;
  sprites: { front_default: string | null };
  species: { url: string };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { stat: { name: string }; base_stat: number }[];
  description: string;
  height: number;
  weight: number;
}
