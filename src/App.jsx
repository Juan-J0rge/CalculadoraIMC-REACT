import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Formulario from './assets/Formulario'
import Tabela from './assets/Tabela'
import Cabecalho from './assets/Cabecalho'
import './assets/global.css'


function App() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState ('')
  const [imc, setImc] = useState(null)
  const [faixa, setFaixa] = useState('')

  const calcIMC = () => {
    const pesoFloat = parseFloat(peso);
    const alturaFloat = parseFloat(altura);
    
    if(isNaN(pesoFloat) || isNaN(alturaFloat) || pesoFloat <= 0 || alturaFloat <= 0) {
      alert('Insira altura e peso válido')
      return;
    }

    const calcIMC = pesoFloat / (alturaFloat * alturaFloat);
    const finalIMC = Math.round(calcIMC * 100) / 100;

    setImc(finalIMC);


    if(finalIMC < 18.5) {
      setFaixa('Magreza')
    } else if(finalIMC < 25) {
      setFaixa('Normal')
    } else if(finalIMC <30) {
      setFaixa('Sobrepeso') 
    } else if(finalIMC < 40) {
      setFaixa('Obesidade')
    } else {
      setFaixa('Grave')
    }
  }

  const clean = () => {
        setPeso('');
        setAltura('');
        setImc(null);
        setFaixa('');
    }


 return(
  <>
    <div className='container'>
        <Cabecalho />
        <Formulario
          peso = {peso}
          altura={altura}
          onChangePeso={e => setPeso(e.target.value)}
          onChangeAltura={e => setAltura(e.target.value)}
          onCalculate={calcIMC}
          onClear={clean}
        />

          <Tabela imc={imc} faixa={faixa} />
    </div>
  </>
 )

}

export default App;
