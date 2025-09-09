// essa Funçao criada  faz  a citação normal (nome completo + sobrenome maiusculo)
function formatoNormal(nome) {
  let partes = nome.split(' ');  // Divide o nome completo em partes 

  let nomeFinal = partes.pop();  // O último nome (sobrenome) é retirado 
  // Junta o nome completo (menos o sobrenome) e adiciona o sobrenome em maiusculo
  return partes.join(' ') + '; ' + nomeFinal.toUpperCase(); // Formata:"Nome completo; pra SOBRENOME"
} 

// essa Função para abrevia (sobrenome e iniciais))
function formatoCompacto(nome) {
  let partes = nome.split(' ');  // Divide o nome completo --> (pa la vr as) <--

  let sobrenome = partes.pop();  // O último nome --> (sobrenome)<-- é retirado 

  // filtra os nomes anteriores (menos o sobrenome) pega as iniciais em maiúsculas e adicionar ponto
  let iniciais = partes.map(p => p[0].toUpperCase() + '.').join(' ');  // Formato: "L. M. B. D."

  // volta o sobrenome em maiúsculas seguido das iniciais
  return sobrenome.toUpperCase() + ', ' + iniciais;  // --> "SOBRENOME, I. N."<---
}

// Exemplo  "Laerson Mendes Barbosa de Lima Junior"
console.log(formatoNormal("Laerson Mendes Barbosa de Lima Junior"));   //resultado --> Laerson Mendes Barbosa de Lima; JUNIOR <--
console.log(formatoCompacto("Laerson Mendes Barbosa de Lima Junior")); //  resultado-->JUNIOR, L. M. B. D. L.<--