const nomes = ['João', 'Maria', 'Ana', 'Pedro', 'Lucas'];
const nomesLista = document.getElementById('nomes-lista');
nomes.forEach(nome => {
    const li = document.createElement('li');
    li.textContent = "Olá, " + nome + "! Seja bem-vindo(a)!";
    nomesLista.appendChild(li);
});

