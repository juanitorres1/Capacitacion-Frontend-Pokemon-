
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
import {Grid} from '../components/ui/Grid';
import {useParams} from "react-router-dom";
import {HomeButton} from "../components/ui/GoBackButton.tsx";
import {usePokemonEvolutions} from "../hooks/usePokemonEvolutions.tsx";
import {usePokemonByIds} from "../hooks/usePokemonById.tsx";

export function PokemonDetail() {
    const { id } = useParams<{ id: string }>();
    const {evolutionIds} = usePokemonEvolutions(Number(id));
    const { data} = usePokemonByIds(evolutionIds);
    return (
        <div>
            <Grid>
                <HomeButton />
                {evolutionIds.map((evolutionId: number) => {
                    const evolutionPokemon = data?.find((p: any) => p.id === evolutionId);
                    return (
                        <Card key={evolutionId}>
                            <CardImage
                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${evolutionId}.gif`}
                            />
                            <CardTitle>{evolutionPokemon?.name}</CardTitle>
                            <Height>Altura: {evolutionPokemon?.height} m</Height>
                            <Weight>Peso: {evolutionPokemon?.weight} kg</Weight>

                            <TypeLabel>Tipos:</TypeLabel>
                            <TypeList>
                                {evolutionPokemon?.types?.map((type: string, idx: number) => (
                                    <TypeItem key={idx} type={type}>{type}</TypeItem>
                                ))}
                            </TypeList>
                            <Stats>Stats:</Stats>
                            <StatsList>
                                {evolutionPokemon?.stats?.map((s: any, idx: number) => (
                                    <StatItem key={idx}>
                                        <span>{s.name}</span>
                                        <span>{s.base}</span>
                                    </StatItem>
                                ))}
                            </StatsList>
                        </Card>
                    );
                })}
            </Grid>
        </div>
    );
}