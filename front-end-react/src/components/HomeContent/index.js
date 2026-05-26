import styles from "@/components/HomeContent/HomeContent.module.css";
import Loading from "../Loading";
import axios from "axios";
import { useState, useEffect } from "react";

const HomeContent = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/games");
        // Ajuste conforme a estrutura da sua API
        setGames(response.data.games || response.data);
      } catch (error) {
        console.error("Erro ao buscar jogos:", error);
      } finally {
        // Mantido o timeout de 3s conforme sua lógica original
        setTimeout(() => setLoading(false), 3000);
      }
    };

    fetchGames();
  }, []);

  // FUNÇÃO DE EXCLUSÃO
  const deleteGame = async (gameId) => {
    try {
      const response = await axios.delete(`http://localhost:4000/api/games/${gameId}`);
      
      // Verificando se foi deletado (status 204 ou 200 dependendo da sua API)
      if (response.status === 204 || response.status === 200) {
        alert("Jogo excluído com sucesso!");
        // Atualizando o estado removendo o jogo excluído da lista visual
        setGames(games.filter((game) => game._id !== gameId));
      }
    } catch (error) {
      console.error("Erro ao deletar jogo:", error);
      alert("Erro ao excluir o jogo.");
    }
  };

  return (
    <div className={styles.homeContent}>
      <div className={styles.listGamesCard}>
        <div className={styles.title}>
          <h2>Lista de jogos</h2>
        </div>

        {loading ? (
          <Loading loading={loading} />
        ) : (
          <div className={styles.games} id={styles.games}>
            {games.map((game) => (
              <ul className={styles.listGames} key={game._id}>
                <div className={styles.gameImg}>
                  <img src="images/game_cd_cover.png" alt="Jogo em estoque" />
                </div>

                <div className={styles.gameInfo}>
                  <h3>{game.title}</h3>
                  <li>Plataforma: {game.descriptions?.platform}</li>
                  <li>Gênero: {game.descriptions?.genre}</li>
                  <li>Classificação: {game.descriptions?.rating}</li>
                  <li>Ano: {game.year}</li>
                  <li>
                    Preço:{" "}
                    {game.price?.toLocaleString("pt-br", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </li>
                  
                  {/* Botão de Deletar */}
                  <button
                    className={styles.btnDel}
                    onClick={() => {
                      const confirmacao = window.confirm(
                        "Deseja mesmo excluir o jogo?"
                      );
                      if (confirmacao) {
                        deleteGame(game._id);
                      }
                    }}
                  >
                    Deletar
                  </button>
                </div>
              </ul>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeContent;