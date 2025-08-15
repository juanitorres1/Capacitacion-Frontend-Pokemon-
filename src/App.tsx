import './App.css';
import { Routes, Route } from 'react-router-dom';
import {Pokedex} from "./pages/Pokedex.tsx";
import {PokemonDetail} from "./pages/PokemonDetails.tsx";


function App() {
    return (
        <Routes>
            <Route path="/" element={<Pokedex />} />
            <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
    );
}

export default App;