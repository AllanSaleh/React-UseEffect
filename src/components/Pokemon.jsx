import { useState, useEffect } from "react"
import PokeCard from "./PokeCard/PokeCard";

const Pokemon = () => {
    const [pokemonInput, setPokemonInput] = useState(""); //state to keep track of input field
    const [pokeSubmitted, setPokeSubmitted] = useState(""); //state to store the submitted value
    const [pokemon, setPokemon] = useState(null); //state to store the result of the fetching of the searched pokemon
    const [error, setError] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        setPokeSubmitted(pokemonInput);
    }

    useEffect(() => {
        const fetchPoke = async () => {
            setError("")
            if (pokeSubmitted != "") {
                try {
                    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeSubmitted}`)
                    const data = await response.json();

                    if (response.ok) {
                        const pokeData = {
                            name: data.name,
                            type: data.types[0].type.name,
                            ability: data.abilities[0].ability.name,
                            sprite: data.sprites.other.dream_world.front_default
                        };

                        setPokemon({ ...pokeData });
                    }

                } catch (error) {
                    console.error('Error:', error);
                    setError('Error fetching pokemon');
                }
            }
        }
        fetchPoke();
    }, [pokeSubmitted]);

    return (
        <>
            <form onSubmit={(event) => handleSubmit(event)}>
                <input type="text"
                    placeholder="Pokemon Name"
                    onChange={event => setPokemonInput(event.target.value)}
                    value={pokemonInput}
                />
                <button type="submit">Submit</button>
            </form>
            {pokeSubmitted && <h2>The pokemon is {pokeSubmitted}</h2>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {pokemon && <PokeCard
                name={pokemon.name}
                sprite={pokemon.sprite}
                type={pokemon.type}
                ability={pokemon.ability} />}
        </>
    )
}

export default Pokemon