import axios from "axios";

export async function getPokemonWeight(url: string): Promise<number> {
    const details = await axios.get(url);
    return details.data.weight / 10;
}

