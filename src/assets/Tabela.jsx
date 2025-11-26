export default function Tabela({ imc, faixa }) {
  return (
    <div>
      <h3>Resultado</h3>

      {imc === null ? (
        <p>Insira peso e altura e clique em Calcular.</p>
      ) : (
        <div>
          <p>IMC: {imc}</p>
          <p>Faixa: {faixa}</p>
        </div>
      )}

      <ul>
        <li>Magreza &lt; 18.5</li>
        <li>Normal 18.5 - 24.9</li>
        <li>Sobrepeso 25 - 29.9</li>
        <li>Obesidade 30 - 39.9</li>
        <li>Obesidade Grave ≥ 40</li>
      </ul>
    </div>
  );
}