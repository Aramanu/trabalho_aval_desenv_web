import { useEffect, useState } from 'react'
import './App.css'
import Cabecalho from './Components/Cabecalho.jsx'
import CardViagem from './Components/CardViagem.jsx'

function App() {
  const [destinos, setDestinos] = useState([]);

  useEffect(() => {
    async function buscarDestinos() {
      try{
        const resposta = await fetch('http://localhost:3000/viagens');
        if (!resposta.ok) throw new Error('Erro ao buscar destinos');
        const dados = await resposta.json();
     //   alert("Destinos buscados com sucesso:", dados);
        setDestinos(dados.reverse())
    }catch (error) {
        alert("Erro ao buscar destinos:", error.message);
    }
  }
    buscarDestinos()
  }, [])

  const listaDestinos = destinos.map((destino) => (
    <CardViagem
      key={destino.id}
      destino={destino}
      setDestinos={setDestinos}
    />
  ));

  return (
    <>
      <Cabecalho />
      <h1 style={{'marginTop': 0}}>Lista de Destinos Cadastrados</h1>
      <section className='grid-destinos'>{listaDestinos}</section>
    </>
  )
}

export default App
