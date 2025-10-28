# Changes I made

## 1. Refactored the fetch API calls to be parallelizing calls.

in `App.tsx` file, I removed the original code which called fetch APIs sequentialy:
`      const pokemonWithImages = [];`
`      for (const pokemon of randomPokemon) {`
`        const detailResponse = await fetch(pokemon.url);`
`        const details = await detailResponse.json();`
`        pokemonWithImages.push({`
`          name: pokemon.name,`
`          url: pokemon.url,`
`          image: details.sprites.front_default`
`        });`
`      }`

instead, I wrote a code to execute the APIs in parallel:
`        const pokemonWithImages = await Promise.all(`
`        randomPokemon.map(async (pokemon: any) => {`
`          try {`
`            const detailResponse = await fetch(pokemon.url);`
`            const details = await detailResponse.json();`
`            return {`
`              name: pokemon.name,`
`              url: pokemon.url,`
`              image: details.sprites.front_default,`
`            };`
`          } catch (err) {`
`            throw new Error(err);`
`          }`
`        })`
`      );`

## 2. TypeScript types

I created a new file: `types/pokemonModel.ts` with definition of interface types for Pokemon and PokemonDetails objects:
`export interface PokemonModel {`
`  name: string;`
`  url: string;`
`  image?: string;`
`}`

`export interface PokemonDetailsModel {`
`  id: number;`
`  name: string;`
`  sprites: { front_default: string | null };`
`  species: { url: string };`
`  description: string;`
`  types: { type: { name: string } }[];`
`  abilities: { ability: { name: string } }[];`
`  stats: { stat: { name: string }; base_stat: number }[];`
`  height: number;`
`  weight: number;`
`}`

and I applied those types in all components:

#### in `App.tsx`:

lines 35-38:
`const [pokemonList, setPokemonList] = useState<PokemonModel[]>([]);`
`const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetailsModel | null>(null);`

#### in `PokemonDetails.tsx`:

line 231: `pokemon: PokemonDetailsModel;`

#### and in `PokemonList.tsx`:

lines 84-93:
`interface PokemonListProps {`
`  pokemon: PokemonModel[];`
`  //all other fields..`
`  selectedPokemon: PokemonDetailsModel;`
`}`

lines 104-105: `const isSelected = (poke: PokemonModel) => poke.url === selectedPokemon?.species?.url;`

line 141: `poke: PokemonModel`
