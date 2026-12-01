function PokemonCard({ pokemon, favoritos, alternarFavorito }) {

  const imagem =
    pokemon.sprites.other["official-artwork"].front_default;

  const tipos = pokemon.types.map(
    (item) => item.type.name
  );

  const eFavorito = favoritos.includes(pokemon.id);

  return (
    <div className="card h-100">

      <div className="card-body text-center">

        <img
          src={imagem}
          alt={pokemon.name}
          className="img-fluid"
          style={{ width: "150px" }}
        />

        <h5 className="card-title text-capitalize">
          {pokemon.name}
        </h5>

        <p>
          Tipo: {tipos.join(", ")}
        </p>

        <p>
          Altura: {pokemon.height / 10} m
        </p>

        <p>
          Peso: {pokemon.weight / 10} kg
        </p>

        <button
          className={`btn ${
            eFavorito
              ? "btn-danger"
              : "btn-outline-danger"
          }`}
          onClick={() => alternarFavorito(pokemon.id)}
        >
          {eFavorito ? "❤️ Favorito" : "♡ Favoritar"}
        </button>

      </div>

    </div>
  );
}

export default PokemonCard;