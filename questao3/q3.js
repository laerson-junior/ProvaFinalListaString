// essa Funçao  foi criada para calcular a soma de todos os elementos desse vetor
function somaVetor(vetor) {
    let soma = 0; // Inicia  uma variável 'soma' com 0
    // itera cada valor do vetor e acumula nessa variável 'soma'
    for (const val of vetor) {
        soma += val; // Adiciona o valor atualizado  pra soma
    };
    return soma; // Retorna o valor total da soma
};

// essa Função calcula a soma apenas dos números ímpares desse vetor
function somaDeImparesVetor(vetor) {
    let soma = 0; // Inicia a variável 'soma' com 0
    // itera cada valor do vetor
    for (const val of vetor) {
        if (val % 2 != 0) { // Verifica se o número é ímpar (divisão por 2 resto diferente de 0)
            soma += val; // Se for ímpar, adiciona a soma
        };
    };
    return soma; // Retorna o valor total da soma dos ímpares
};

// essa Funçao  calcula o produto de todos os elementos do vetor
function vetorProduct(vetor) {
    let product = 1; // Inicia a variável  com 1 produto 
    // itera cada valor do vetor e multiplica 
    for (const val of vetor) {
        product = product * val; // Multiplica o valor atual pelo produto
    };
    return product; // Retorna o produto total de todos os valor
}

// essa Funcao para realizar todas as operações sobre o vetor (soma, soma de ímpares e produto)
function operacaoVetores(vetor) {
    // Chama as funções para realizar as operações 
    let resultadoSoma = somaVetor(vetor);
    let resultadoSomaImpares = somaDeImparesVetor(vetor);
    let resultadoProduct = vetorProduct(vetor);
    // Retorna os resultados em um array
    return [resultadoSoma, resultadoSomaImpares, resultadoProduct];
};

// exemplo  o vetor da entrada
let valores = [1, 2, 3];

// Chama a função -->operacaoVetores<-- passando o vetor 'valores' e armazena o resultado dentro
let vetor = operacaoVetores(valores);

// Cria um objeto para armazenar os resultados com as chaves
let resultadosVetor = {
    "somaDoVetor": vetor[0], // Soma de todos os valores
    "somaDosImparesDoVetor": vetor[1], // Soma dos  ímpares
    "productDoVetor": vetor[2] // Produto de todos os valores
};

// mostra o objeto com os resultados no console
console.log(resultadosVetor);