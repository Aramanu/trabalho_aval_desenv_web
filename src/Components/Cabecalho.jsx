import { Link } from 'react-router-dom'
import './Cabecalho.css'

export default function Cabecalho() {
    return (
        <>
        <header>
            <div className="cabecalho_logo">
            <img src="/logo.png" alt="Logo da Empresa" />
            <div>
                <h1>Planejamento Viagens em Família</h1>
                <h2>Destinos sugeridos para toda a família</h2>
            </div>
            </div>
            <nav>
                <Link to="/" className='links'>Home</Link>&nbsp;&nbsp;
                <Link to="/inclusao" className='links'>Inclusão</Link>&nbsp;&nbsp;
                <Link to="/pesquisa" className='links'>Pesquisa</Link>&nbsp;&nbsp;
            </nav>
        </header>
        </>
    )

}