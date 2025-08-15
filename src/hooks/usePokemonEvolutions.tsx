import axios from "axios";
import { useState, useEffect } from "react";

export type Species = {
    evolution_chain: {
        url: string;
    };
};

export type EvolutionDetail = {
    species: {
        name: string;
        url: string;
    };
    evolves_to: EvolutionDetail[];
};

export type EvolutionChain = {
    id: number;
    chain: EvolutionDetail;
};

export const fetchPokemonSpecies = async (pokemonId: number): Promise<Species> => {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}`);
    return response.data;
};

export const fetchEvolutionChain = async (evolutionUrl: string): Promise<EvolutionChain> => {
    const response = await axios.get(evolutionUrl);
    return response.data;
};
const extractEvolutionIds = (chain: EvolutionDetail): number[] => {
    const urlParts = chain.species.url.split('/');
    const id = parseInt(urlParts[urlParts.length - 2]);
    const ids: number[] = [id];

    chain.evolves_to.forEach(evolution => {
        ids.push(...extractEvolutionIds(evolution));
    });

    return ids;
};

export const usePokemonEvolutions = (pokemonId: number) => {
    const [evolutionIds, setEvolutionIds] = useState<number[]>([]);

    useEffect(() => {
        const fetchEvolution = async () => {
                const species = await fetchPokemonSpecies(pokemonId);
                const evolutionChain = await fetchEvolutionChain(species.evolution_chain.url);
                const ids = extractEvolutionIds(evolutionChain.chain);
                setEvolutionIds(ids);
        };
        if (pokemonId) {
            fetchEvolution();
        }
    }, [pokemonId]);

    return { evolutionIds};
};