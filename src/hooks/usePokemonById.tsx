import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    stats: Array<{
        name: string;
        base: number;
    }>;
    types: string[];
    imageUrl: string;
}
export function usePokemonByIds(ids: number[]) {
    return useQuery({
        queryKey: ["pokemon", "multiple", ids],
        queryFn: async (): Promise<Pokemon[]> => {
            if (!ids.length) return [];

            const promises = ids.map(async (id) => {
                const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
                const { name, height, weight, stats, types } = res.data;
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
            });

            return Promise.all(promises);
        },
        enabled: ids.length > 0
    });
}