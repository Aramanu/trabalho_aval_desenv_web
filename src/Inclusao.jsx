import { useForm } from 'react-hook-form';
import './Inclusao.css';
import Cabecalho from './Components/Cabecalho';
import { useEffect, useState } from 'react';

export default function Inclusao() {
    const { register, handleSubmit, reset, setFocus } = useForm();

    async function enviarInclusao(data) {
        const destino = data.destino;
        const hospedagem = data.hospedagem;
        const locomocao = data.locomocao;
        const dataViagem = data.dataViagem;
        const valor = Number(data.valor);
        const descricao = data.descricao;
        const imagem = data.imagem;
       
        try {
            const resposta = await fetch('http://localhost:3000/viagens', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    destino,
                    hospedagem,
                    locomocao,
                    dataViagem,
                    valor,
                    descricao,
                    imagem,
                   nomes: [], comentarios: [], notas: []
                }),
            });
            if (!resposta.ok) {
                throw new Error('Erro ao incluir filme.');
            }
            const resultado = await resposta.json();
            alert('Destino incluído com sucesso:', resultado);
            reset({
                destino: '',
                hospedagem: '',
                locomacao: '',
                dataViagem: '',
                valor: '',
                descricao: '',
                imagem: '',
            });
            setFocus('destino');
        } catch (error) {
            alert('Erro ao incluir destino:', error.message);
        }
    }

    function limparDados() {
        reset({
            destino: '',
            hospedagem: '',
            locomacao: '',
            dataViagem: '',
            valor: '',
            descricao: '',
            imagem: '',
        });
    }
    useEffect(() => {
        setFocus('destino');
    }, []);

    return (
        <>
            <Cabecalho />
            <div className="container">
                <h1 className="container__titulo"> Inclusão de Destinos </h1>
                <form onSubmit={handleSubmit(enviarInclusao)} onReset={limparDados}>
                    <p>
                        <label htmlFor="destino" className="block">
                            Destino :
                        </label>
                        <input type="text" name="destino" id="" required {...register('destino')} />
                    </p>
                    <p>
                        <label htmlFor="hospedagem" className="block">
                            Hospedagem :
                        </label>
                        <input
                            type="text"
                            name="hospedagem"
                            id=""
                            required
                            {...register('hospedagem')}
                        />
                    </p>
                    <p>
                        <label htmlFor="locomocao" className="block">
                            Locomoção :
                        </label>
                        <select name="locomocao" id="" required {...register('locomocao')}>
                            <option value="Carro">Carro</option>
                            <option value="Onibus">Onibus</option>
                            <option value="Avião">Avião</option>
                            <option value="Trem">Trem</option>
                            <option value="Moto">Moto</option>
                            <option value="Outras">Outros</option>
                        </select>
                    </p>
                    <p>
                        <label htmlFor="dataViagem" className="block">
                            Data :
                        </label>
                        <input
                            type="date"
                            name="dataViagem"
                            id=""
                            required
                            {...register('dataViagem')}
                        />
                    </p>
                    <p>
                        <label htmlFor="valor" className="block">
                            Valor Estimado :
                        </label>
                        <input type="number" name="valor" id="" required {...register('valor')} />
                    </p>
                    <p>
                        <label htmlFor="descricao" className="block">
                            Descrição :
                        </label>
                        <textarea
                            placeholder="Descrição do local aqui!!"
                            {...register('descricao')}
                        ></textarea>
                    </p>
                    <p>
                        <label htmlFor="imagem" className="block">
                            URL Imagem :
                        </label>
                        <input type="text" name="imagem" id="" required {...register('imagem')} />
                    </p>
                    <p>
                        <input type="submit" value="Incluir Destino" className="btn" />
                        <input type="reset" value="Limpar Dados" className="btn" />
                    </p>
                </form>
            </div>
        </>
    );
}
