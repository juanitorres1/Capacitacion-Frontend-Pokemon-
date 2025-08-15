import axios from "axios";

export async function getPokemonHeight(url: string): Promise<number> {
    const details = await axios.get(url);
    return details.data.height / 10;
}
