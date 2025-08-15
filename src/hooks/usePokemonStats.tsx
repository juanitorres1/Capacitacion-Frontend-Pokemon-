import axios from "axios";

export interface PokemonStat {
    name: string;
    base: number;
}

export async function getPokemonStats(url: string): Promise<PokemonStat[]> {
    const details = await axios.get(url);
    return details.data.stats.map((s: any) => ({
        name: s.stat.name,
        base: s.base_stat
    }));
}
