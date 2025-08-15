import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
const StyledHomeButton = styled.button`
    position: fixed;
    top: 2rem;
    left: 2rem;
    color: #ffcb05;
    text-shadow: 2px 2px #2a75bb;
    background-color: #CC0000;
    border: none;
    border-radius: 12px;
    padding: 0.8rem 1.5rem;
    font-family: 'Press Start 2P', cursive;
    font-size: 1rem;
    @media (max-width: 768px) {
        top: 1rem;
        left: 1rem;
        padding: 0.6rem 1rem;
        font-size: 0.9rem;
    }
`;

export const HomeButton = () => {
    const navigate = useNavigate();

    const goHome = () => {
        navigate('/');
    };

    return (
        <StyledHomeButton onClick={goHome}>
            Volver al Pokédex
        </StyledHomeButton>
    );
};

