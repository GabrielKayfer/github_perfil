import { useState, useEffect } from "react"

const Formulario = () => {
    const [materiaA, SetMateriaA] = useState(0);
    const [materiaB, SetMateriaB] = useState(0);
    const [materiaC, SetMateriaC] = useState(0);
    const [nome, setNome] = useState('');

    useEffect(() => {

    })

    const alteraNome = (evento) => {
        setNome(evento.target.value)
    }

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if (media >= 7) {
            return (
                <p>Olá {nome}, foi aprovado!</p>
            )
        } else {
            return (
                <p>
                    Olá {nome}, não foi aprovado!
                </p>
            )
        }
    }

    return (
        <form>
            <ul>
                {[1,2,3,4,5].map(item => (
                    <li key={item}>{item}</li>
                    ))}
            </ul>

            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota matéria A" onChange={evento => SetMateriaA(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota matéria B" onChange={evento => SetMateriaB(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota matéria C" onChange={evento => SetMateriaC(parseInt(evento.target.value))} />
            {renderizaResultado()}
        </form>
    )
}

export default Formulario 