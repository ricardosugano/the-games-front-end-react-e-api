import styles from "@/components/CreateContent/CreateContent.module.css";
import { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

const CreateContent = () => {
  // Inicializando o hook de roteamento
  const router = useRouter();

  // Criando estados para armazenar os dados do formulário
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");

  // Função para cadastrar um jogo
  const handleSubmit = async (event) => {
    // Abortando o recarregamento da página
    event.preventDefault();

    // Verificando se todos os campos foram preenchidos
    if (title && platform && genre && rating && year && price !== "") {
      try {
        // Criando o objeto com as informações do jogo
        const game = {
          title: title,
          year: year,
          price: price,
          descriptions: {
            platform: platform,
            genre: genre,
            rating: rating,
          },
        };

        // Enviando para a API
        const response = await axios.post("http://localhost:4000/api/games", game);

        // Verificando se o cadastro foi bem sucedido
        if (response.status === 201 || response.status === 200) {
          alert("Jogo cadastrado com sucesso!");
          
          // Limpando os campos do formulário
          setTitle("");
          setPlatform("");
          setGenre("");
          setRating("");
          setYear("");
          setPrice("");

          // Redirecionando para a página de listagem
          router.push("/home");
        } else {
          alert("Algo deu errado, mas o servidor não retornou erro.");
        }
      } catch (error) {
        console.error("Erro na requisição:", error);
        alert("Erro ao conectar com o servidor ou cadastrar o jogo.");
      }
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  return (
    <div className={styles.createContent}>
      <div className={styles.title}>
        <h2>Cadastrar novo jogo</h2>
      </div>

      <form id="createForm" className={styles.formPrimary} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Insira o título do jogo"
          className={styles.inputPrimary}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          name="platform"
          placeholder="Insira a plataforma do jogo"
          className={styles.inputPrimary}
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        />

        <input
          type="text"
          name="genre"
          placeholder="Insira o genêro do jogo"
          className={styles.inputPrimary}
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <input
          type="text"
          name="rating"
          placeholder="Insira a classificação do jogo"
          className={styles.inputPrimary}
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <input
          type="number"
          name="year"
          placeholder="Insira o ano do jogo"
          className={styles.inputPrimary}
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <input
          type="number"
          name="price"
          placeholder="Insira o preço do jogo"
          className={styles.inputPrimary}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="submit"
          value="Cadastrar"
          className={styles.btnPrimary}
        />
      </form>
    </div>
  );
};

export default CreateContent;