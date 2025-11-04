import Swal from 'sweetalert2';
import './CardViagem.css'
import withReactContent from 'sweetalert2-react-content';
import { Estrelas } from './Estrelas';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';

const MySwal = withReactContent(Swal);

export function CardViagem({ destino, setDestinos }) {
    const { register, handleSubmit, reset } = useForm();

    let dataFormatada = '';
    try {
        const d = new Date(destino.dataViagem);
        if (!isNaN(d)) {
            dataFormatada = d.toLocaleDateString('pt-BR'); // dd/mm/aaaa
        }
    } catch (e) {
        dataFormatada = destino.dataViagem || '';
    }
    
    async function enviarComentario(data) {
        const { nome, comentario, nota} = data;

       alert(`Nome: ${nome}\nComentário: ${comentario}\nNota: ${nota}`);

        const viagemAtualizada = {
            ...destino,
            nomes: [...destino.nomes, nome],
            comentarios: [...destino.comentarios, comentario],
            notas: [...destino.notas, Number(nota)],
        };
       //alert(`viagemAtualizada: ${JSON.stringify(viagemAtualizada)}`);

        try {
            const resposta = await fetch(`http://localhost:3000/viagens/${destino.id}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(viagemAtualizada),
            });
            if (!resposta.ok) {
                throw new Error('Erro ao enviar comentário.');
            }
            Swal.fire({
                position : 'top-end',
                icon: 'success',
                title: `<span style = "font-family: 'Arial'">Comentário enviado com sucesso!</span>`,
                showConfirmButton: false,
                timer : 2000,
            })

            const respostaLista = await fetch("http://localhost:3000/viagens")
            const dados = await respostaLista.json()
            setDestinos(dados.reverse())
            } catch (erro) {
            console.error("Erro: " + erro.message)
            }
            reset()
        }
        function avaliarDestino() {
        MySwal.fire({
             title: <span style={{ fontFamily: "Arial" }}>Avaliação: {destino.destino}</span>,
      html: (
        <form onSubmit={handleSubmit(enviarComentario)}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 400 }}
        >
          <input type="text" placeholder="Seu nome"
            className="swal2-input" style={{ width: 300 }}
            required
            {...register("nome")}
          />
          <input type="text" placeholder="Comentário"
            className="swal2-input" style={{ width: 300 }}
            required
            {...register("comentario")}
          />
          <input type="number" placeholder="Nota (1 a 5)"
            className="swal2-input" style={{ width: 300 }}
            min="1" max="5" required
            {...register("nota")}
          />
          <button type="submit" className="swal2-confirm swal2-styled" style={{ marginTop: "20px" }}>
            Enviar
          </button>
        </form>
      ),
      showConfirmButton: false,
        })
    }
        function calculaMedia() {
        let soma = 0
        for (const nota of destino.notas) {
        soma = soma + nota
        }
        return soma / destino.notas.length
    }
           


    return (
        <>
            <div className="cards">
                <img src={destino.imagem} alt="foto destino" />
                <div>
                    <h3>{destino.destino}</h3>
                    <h4>Tipo de Hospedagem: {destino.hospedagem}</h4>
                    <h4>Locomoção: {destino.locomocao}</h4>
                    <h4>Data da Viagem: {dataFormatada}</h4>
                    <h4>
                        Valor: R${' '}
                        {destino.valor.toLocaleString('pt-br', {
                            minimumFractionDigits: 2,
                        })}
                    </h4>
                    <p className="p-descricao">{destino.descricao}</p>
                    {destino.notas.length == 0 ? 
                        <img src="./new.png" alt="Novo" className="new" />
                     : 
                        <div className="estrelas-link">
                            <Estrelas num={calculaMedia()} />
                            <Link to={`/comentarios/${destino.id}`}>Comentários</Link>
                        </div>
         }
                    <button className="btn-avaliar" onClick={avaliarDestino}>
                        Avaliar
                    </button>
                </div>
            </div>
        </>
    );
}

export default CardViagem;