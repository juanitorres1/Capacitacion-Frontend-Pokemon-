import { useState } from 'react';
import { usePokemons } from '../hooks/usePokemons';
import {
    Card,
    CardImage,
    CardTitle,
    Height,
    Weight,
    TypeLabel,
    TypeList,
    TypeItem,
    Stats,
    StatsList,
    StatItem
} from '../components/ui/Card';
import { Grid } from '../components/ui/Grid';
import { Title } from "../components/ui/Title.tsx";
import { Pagination } from '../components/ui/Pagination';

export function Pokedex() {
    const { data, isLoading } = usePokemons();
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    if (isLoading) return <p>Cargando...</p>;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentData = data?.slice(startIndex, startIndex + itemsPerPage) || [];
    const totalPages = Math.ceil((data?.length || 0) / itemsPerPage);

    const handleCardClick = (pokemon: any) => {
        window.location.href = `/pokemon/${pokemon.id}`;
    };

    return (
        <div>
            <Title>Pokédex</Title>
            <Grid>
                {currentData.map((pokemon: any) => (
                    <Card
                        key={pokemon.id}
                        onClick={() => handleCardClick(pokemon)}
                    >
                        <CardImage src={pokemon.imageUrl} alt={pokemon.name} />
                        <CardTitle>{pokemon.name}</CardTitle>
                        <Height>Altura: {pokemon.height} m</Height>
                        <Weight>Peso: {pokemon.weight} kg</Weight>

                        <TypeLabel>Tipos:</TypeLabel>
                        <TypeList>
                            {pokemon.types.map((type: string, idx: number) => (
                                <TypeItem key={idx} type={type}>{type}</TypeItem>
                            ))}
                        </TypeList>

                        <Stats>Stats:</Stats>
                        <StatsList>
                            {pokemon.stats.map((s: any, idx: number) => (
                                <StatItem key={idx}>
                                    <span>{s.name}</span>
                                    <span>{s.base}</span>
                                </StatItem>
                            ))}
                        </StatsList>
                    </Card>
                ))}
            </Grid>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
}