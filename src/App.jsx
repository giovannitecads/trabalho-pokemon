import { useState, useEffect } from "react";
import api from "./services/api";
import PokemonCard from "./components/PokemonCard";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Estado da pesquisa
  const [busca, setBusca] = useState("");

  // Estado dos favoritos
  const [favoritos, setFavoritos] = useState([]);

  // Estado do filtro de favoritos
  const [mostrarFavoritos, setMostrarFavoritos] = useState(false);

  // Buscar os 20 Pokémon iniciais
  async function buscarPokemon() {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await api.get("pokemon?limit=20");

      const detalhes = await Promise.all(
        resposta.data.results.map((item) =>
          api.get(item.url)
        )
      );

      setPokemon(detalhes.map((item) => item.data));

    } catch (error) {
      setErro("Não foi possível carregar os Pokémon.");
      console.log(error);

    } finally {
      setCarregando(false);
    }
  }

  // Carregar Pokémon quando abrir a página
  useEffect(() => {
    buscarPokemon();
  }, []);

  // Pesquisar Pokémon pelo nome
  async function pesquisarPokemon() {
    if (!busca.trim()) {
      setErro("Digite o nome de um Pokémon.");
      return;
    }

    try {
      setCarregando(true);
      setErro("");
      setMostrarFavoritos(false);

      const nome = busca.trim().toLowerCase();

      const resposta = await api.get(`pokemon/${nome}`);

      setPokemon([resposta.data]);

    } catch (error) {
      setPokemon([]);
      setErro("Pokémon não encontrado!");
    } finally {
      setCarregando(false);
    }
  }

  // Marcar ou desmarcar favorito
  function alternarFavorito(id) {
    setFavoritos((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((item) => item !== id)
        : [...anteriores, id]
    );
  }

  // Limpar pesquisa e voltar à lista inicial
  function limparPesquisa() {
    setBusca("");
    setMostrarFavoritos(false);
    buscarPokemon();
  }

  // Mostrar somente os favoritos
  const pokemonExibidos = mostrarFavoritos
    ? pokemon.filter((item) => favoritos.includes(item.id))
    : pokemon;

  return (
    <div className="container py-4">

      <h1 className="text-center mb-4">
        Minha Pokédex
      </h1>

      {/* Campo de pesquisa */}
      <div className="input-group mb-3">

        <input
          type="text"
          className="form-control"
          placeholder="Digite o nome do Pokémon..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              pesquisarPokemon();
            }
          }}
        />

        <button
          className="btn btn-primary"
          onClick={pesquisarPokemon}
          disabled={carregando}
        >
          Pesquisar
        </button>

        <button
          className="btn btn-secondary"
          onClick={limparPesquisa}
        >
          Limpar
        </button>

      </div>

      {/* Botão de favoritos */}
      <div className="text-center mb-4">

        <button
          className="btn btn-outline-danger"
          onClick={() => setMostrarFavoritos(!mostrarFavoritos)}
        >
          {mostrarFavoritos
            ? "Mostrar todos"
            : "❤️ Mostrar favoritos"}
        </button>

      </div>

      {/* Carregamento */}
      {carregando && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
          <p>Carregando Pokémon...</p>
        </div>
      )}

      {/* Mensagem de erro */}
      {erro && (
        <div className="alert alert-danger text-center">
          {erro}
        </div>
      )}

      {/* Mensagem quando não existem favoritos */}
      {!carregando && !erro && pokemonExibidos.length === 0 && (
        <div className="alert alert-warning text-center">
          {mostrarFavoritos
            ? "Você ainda não possui favoritos."
            : "Nenhum Pokémon encontrado."}
        </div>
      )}

      {/* Lista de Pokémon */}
      {!carregando && !erro && (
        <div className="row g-4">

          {pokemonExibidos.map((item) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={item.id}
            >
              <PokemonCard
                pokemon={item}
                favoritos={favoritos}
                alternarFavorito={alternarFavorito}
              />
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default App;