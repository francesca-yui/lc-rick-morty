
import { useEffect, useState } from 'react';
import axios from 'axios';
import { CharacterCard } from './components/CharacterCard.jsx';
import './App.css';

const ENDPOINT = 'https://rickandmortyapi.com/api/character';

export const App = () => {

  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {

    axios.get(ENDPOINT, { params: { page: page } })
      .then(res => {
        setCharacters(res.data.results);
        setTotalPages(res.data.info.pages);
      })
      .catch(err => {
        console.error(err);
      });

  }, [page]);

  return (
    <>
      <h1>Rick & Morty - Wiki</h1>

      <div className="characters">
        {characters.map(character => (
          <CharacterCard
            key={character.id}
            character={character}
          />
        ))}
      </div>

      <div className="navigate">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ← Precedente
        </button>

        <p>Pagina {page}</p>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Successiva →
        </button>
      </div>
    </>
  );
};
