export default function Formulario({peso, altura, onChangePeso, onChangeAltura, onCalculate, onClear }) {
    const NoReload = (e) => {
        e.preventDefault();
        onCalculate();
    };

    return(
        <form onSubmit={NoReload}>
            <div>
                <label >Peso: (kg)</label>
                <input type="number" step="0.01" value={peso} onChange={onChangePeso} />
            </div>
            <div>
                <label >Altura: (m)</label>
                <input type="number" step="0.01" value={altura} onChange={onChangeAltura} />
            </div>
            <button type="submit">Calcular</button>
            <button type="button" onClick={onClear}>Limpar</button>
        </form>
    )

}