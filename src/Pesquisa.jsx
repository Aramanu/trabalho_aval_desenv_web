import { useForm } from "react-hook-form";
import './Pesquisa.css'
import Cabecalho from "./Components/Cabecalho";
import CardViagem from "./Components/CardViagem";
import { useEffect, useState } from "react";

export default function Pesquisa() {
    const { register, handleSubmit } = useForm();
    const [destinos, setDestinos] = useState([]);

    async function pesquisaDestinos(data) {
    try {
      const resposta = await fetch("http://localhost:3000/viagens")
      if (!resposta.ok) throw new Error("Erro ao consultar os destinos")
      const dados = await resposta.json()
      const dados2 = dados.filter(destino => (
        destino.destino.toUpperCase().includes(data.pesquisa.toUpperCase()) ||
        destino.descricao.toUpperCase().includes(data.pesquisa.toUpperCase())
      ))
      if (dados2.length == 0) {
        alert("Não há destinos com a palavra-chave no título ou descrição")
      } else {
        setDestinos(dados2)
      }
    } catch (erro) {
      alert("Erro: " + erro.message)
    }
  }

  const listaDestinos = destinos.map(destino => (
    <CardViagem key={destino.id} destino={destino} setDestinos={setDestinos} />
  ))


    return (
        <>
        <Cabecalho />
        <div className="div-pesquisa">
        <h1 style={{ 'margin-top': 0 }}>Pesquisa de Destinos</h1>
      <form className='form-pesquisa'
        onSubmit={handleSubmit(pesquisaDestinos)}>
        <input type="text" className='campo-pesquisa' required
          placeholder="Palavra chave do destino desejado"
          {...register("pesquisa")} />
        <input type="submit" value="Pesquisar"
          className='btn-pesquisa' />
      </form>
          </div>

      <section className='grid-destinos'>
        {listaDestinos}
      </section>
        
        </>
    )
}