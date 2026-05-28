import axios from "axios";
import { useEffect, useState } from "react";

const getPoekmon = async (page: number) => {
  const limit = 20;
  const offset = (page - 1) * limit;

  const response = await axios.get(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  );

  const pokemonList = response.data.results;

  const detailedPokemon = await Promise.all(
    pokemonList.map(async (pokemon: any) => {
      const data = await axios.get(pokemon.url);

      return {
        id: data.data.id,
        name: data.data.name,
        height: data.data.height,
        weight: data.data.weight,
        power: data.data.stats[1].base_stat,
        type: data.data.types[0].type.name,
        image:
          data.data.sprites.other["official-artwork"]
            .front_default,
      };
    })
  );

  return detailedPokemon;
};

export const Middle = (props: any) => {
  const { currentVal } = props;

  const [pokemon, setPokemon] = useState<any[]>([]);

  useEffect(() => {
    const fetchPokemon = async () => {
      const data = await getPoekmon(currentVal);
      setPokemon(data);
    };

    fetchPokemon();
  }, [currentVal]);

  return (
    <div
      className="w-full h-11/12 bg-black flex items-center justify-center gap-4 flex-wrap px-4 pt-15 pb-5 overflow-auto scrollbar-none"
    >
      {pokemon.map((p) => (
        <div
          key={p.id}
          className="h-[320px] w-[250px] bg-red-900 rounded p-2 flex flex-col items-start gap-2 overflow-auto scrollbar-none border-2 border-amber-50"
        >
          <div className="bg-black w-full h-6/12 rounded overflow-hidden border">
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-full rounded object-contain"
            />
          </div>

          <div className="w-full h-6/12 p-2">
            <p className="text-yellow-500 tracking-wider capitalize">
              {p.type}
            </p>

            <h1 className="text-2xl text-white font-bold tracking-widest capitalize whitespace-nowrap">
              {p.name}
            </h1>

            <div className="mt-2 text-cyan-100">
              <p>Height : {p.height / 10} m</p>
              <p>Weight : {p.weight / 10} kg</p>
            </div>

            <div className="mt-2 text-cyan-100">
              <p>Power : {p.power}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};