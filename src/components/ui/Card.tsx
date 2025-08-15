import styled from "styled-components";

export const Card = styled.div`
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 1rem;
    text-align: center;
    background-color: #CC0000;
    color: white;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    font-family: 'Press Start 2P', cursive;

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    }
`;

export const CardImage = styled.img`
    width: 200px;
    height: 200px;
    object-fit: contain;
`;

export const CardTitle = styled.h3`
    text-transform: uppercase;
    margin: 0.5rem 0;
    font-family: 'Press Start 2P', cursive;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
`;

export const Height = styled.p`
    margin: 0.25rem 0;
    font-size: 0.9rem;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
    font-family: 'Press Start 2P', cursive;
`;
export const Weight = styled.p`
    margin: 0.25rem 0;
    font-size: 0.9rem;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
    font-family: 'Press Start 2P', cursive;
`;

export const TypeLabel = styled.p`
    margin: 0.25rem 0;
    font-size: 0.9rem;
    font-weight: bold;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
    font-family: 'Press Start 2P', cursive;
`;

export const TypeList = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0.5rem 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.4rem;
`;

export const TypeItem = styled.li<{ type?: string }>`
    padding: 0.3rem 0.6rem;
    border-radius: 12px;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
    font-size: 0.8rem;
    text-transform: capitalize;
    font-family: 'Press Start 2P', cursive;
    background-color: ${({ type }) => {
        switch (type) {
            case "fire": return "#F08030";
            case "water": return "#6890F0";
            case "grass": return "#78C850";
            case "electric": return "#F8D030";
            case "ice": return "#98D8D8";
            case "fighting": return "#C03028";
            case "poison": return "#A040A0";
            case "ground": return "#E0C068";
            case "flying": return "#A890F0";
            case "psychic": return "#F85888";
            case "bug": return "#A8B820";
            case "rock": return "#B8A038";
            case "ghost": return "#705898";
            case "dragon": return "#7038F8";
            case "dark": return "#705848";
            case "steel": return "#B8B8D0";
            case "fairy": return "#EE99AC";
            default: return "#888";
        }
    }};
    color: white;
`;

export const Stats = styled.p`
    margin: 0.25rem 0;
    font-size: 0.9rem;
    font-family: 'Press Start 2P', cursive;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
`;

export const StatsList = styled.ul`
    list-style: none;
    padding: 0;
    margin-top: 0.5rem;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
`;

export const StatItem = styled.li`
    font-size: 0.85rem;
    display: flex;
    justify-content: space-between;
    padding: 0.25rem 0;
    border-bottom: 1px solid rgb(11, 11, 11);
    font-family: 'Press Start 2P', cursive;
`;

