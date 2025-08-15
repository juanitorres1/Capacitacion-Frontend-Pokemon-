import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function usePokemons() {
    return useQuery({
        queryKey: ["pokemons"],
        queryFn: async () => {
            const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=1200");

            const detailedPokemons = await Promise.all(
                res.data.results.map(async (pokemon: any) => {
                    const details = await axios.get(pokemon.url);
                    const { id, name, height, weight, stats, types } = details.data;
                    return {
                        id,
                        name,
                        height: height / 10,
                        weight: weight / 10,
                        stats: stats.map((s: any) => ({
                            name: s.stat.name,
                            base: s.base_stat
                        })),
                        types: types.map((t: any) => t.type.name),
                        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`
                    };
                })
            );

            return detailedPokemons;
        }
    });
}
