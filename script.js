// Objeto que guarda as quantidades de cada item
const quantidades = {
    'cachorro-quente': 0,
    'lanche': 0,
    'arroz-doce': 0,
    'acai': 0
};

// Função para somar +1 toda vez que o botão for clicado
function adicionar(item) {
    // Aumenta 1 na quantidade do item clicado
    quantidades[item]++;
    
    // Atualiza o número na tela do usuário
    document.getElementById(`qtd-${item}`).innerText = quantidades[item];
}

// Função opcional para zerar todos os contadores
function resetar() {
    for (let item in quantidades) {
        quantidades[item] = 0;
        document.getElementById(`qtd-${item}`).innerText = 0;
    }
}