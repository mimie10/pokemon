import { vi, test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PokemonList } from "../components/PokemonList";

const mockPokemon = [
  {
    name: "Pikachu",
    url: "https://pokeapi.co/api/v2/pokemon/25",
    image: "pikachu.png",
  },
];

test("renders Pokemon list", () => {
  render(
    <PokemonList
      pokemon={mockPokemon}
      loading={false}
      error={null}
      onSelect={() => {}}
      onRefresh={() => {}}
      selectedPokemon={null}
    />
  );
  expect(screen.getByText("Pikachu")).toBeInTheDocument();
});

test("handles selection", () => {
  const onSelect = vi.fn();
  render(
    <PokemonList
      pokemon={mockPokemon}
      loading={false}
      error={null}
      onSelect={onSelect}
      onRefresh={() => {}}
      selectedPokemon={null}
    />
  );
  fireEvent.click(screen.getByText("Pikachu"));
  expect(onSelect).toHaveBeenCalledWith("https://pokeapi.co/api/v2/pokemon/25");
});
