import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PokemonDetails } from "../components/PokemonDetails";

const mockPokemon = {
  id: 25,
  name: "Pikachu",
  sprites: { front_default: "pikachu.png" },
  description: "A cute Pokémon",
  types: [{ type: { name: "aa" } }],
  abilities: [{ ability: { name: "static" } }],
  stats: [{ stat: { name: "hp" }, base_stat: 35 }],
  species: { url: "https://pokeapi.co/api/v2/pokemon-species/149/" },
  height: 4,
  weight: 60,
};

test("renders Pokemon details", () => {
  render(
    <PokemonDetails
      pokemon={mockPokemon}
      loading={false}
      error={null}
      onRetry={() => {}}
    />
  );
  expect(screen.getByText("Pikachu")).toBeInTheDocument();
});
