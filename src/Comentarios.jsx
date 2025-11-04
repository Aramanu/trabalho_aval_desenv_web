import { useParams } from "react-router";
import { useEffect, useState } from "react";
import './Comentarios.css';
import { Estrelas } from "./Components/Estrelas";
import Cabecalho from "./Components/Cabecalho";

export default function Comentarios() {
    const { destinoId } = useParams();
    const [destino, setDestino] = useState({});

    useEffect(() => {
        async function getDestino() {
            const response = await fetch(`http://localhost:3000/viagens/${destinoId}`);
            const dados2 = await response.json();
            setDestino(dados2);
        }
        getDestino();
    }, []);

    const listaComentarios = []
    if (destino.comentarios) {
        for (let i = 0; i < destino.comentarios.length; i++) {
            listaComentarios.push(
                <tr key={destino.comentarios[i]}>
                    <td>{destino.nomes[i]}</td>
                    <td>{destino.comentarios[i]}</td>
                    <td><Estrelas num={destino.notas[i]} /></td>
                </tr>
            )
    }    
  }

    return (
        <>
            <Cabecalho />
            <h1>Comentários sobre o Destino: {destino.destino}</h1>
            <div className="comentarios">
                <img src={destino.imagem} alt="foto destino" />
                <div>
                    <h2>Comentários e Avaliações dos Usuários</h2>
                    <table>
                        <tr>
                            <th>Nome do Viajante</th>
                            <th>Avaliação do Destino</th>
                            <th>Nota</th>
                        </tr>
                        {listaComentarios}
                    </table>
                </div>
            </div>

        </>
    )}