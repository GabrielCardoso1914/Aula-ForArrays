const frutas = ['Maçã', 'Banana', 'Laranja', 'Uva', 'Abacaxi'];

const lista = document.getElementById('frutas-lista');
frutas.forEach((fruta, indice) => {
    console.log(`indice: ${fruta}`);

    const item = document.createElement('li');
    item.textContent = `${indice + 1} - ${fruta}`;
    lista.appendChild(item);
});