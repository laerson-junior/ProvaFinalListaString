// // a Função (cacalcular o valor total do carrinho e os subtotalde cada produto
function calculaCarrinho(Carrinho) {
  let totalCarrinho = 0;  //  o total do carrinho (0)
  
  //  verifica cada item no carrinho e calcula seu subtotal
  itensNoCarrinho.forEach(item => {
    // Se o item tiver quantidade maior que 0,  calcula o subtotal (preço x quantidade)
    // senao, o subtotal vai ser 0 pois o item não foi comprado
    item.subtotal = item.quantidade > 0 ? item.precoUnitario * item.quantidade : 0;
    
    // Agora somamos o subtotal do item ao total geral do carrinho
    totalCarrinho += item.subtotal;
  });

  // No final, retornamos o valor total do carrinho e a lista de itens com seus respectivos subtotais
  return { totalCarrinho,Carrinho };
}

// Exemplo de lista de produtos no carrinho identicaçao (id, preço e quantidade)
const itensNoCarrinho = [
{ idProduto: 1, precoUnitario: 10.00, quantidade: 2 }, 
{ idProduto: 2, precoUnitario: 10.00, quantidade: 2 }, 
{ idProduto: 3, precoUnitario: 10.00, quantidade: 2 }, 
{ idProduto: 4, precoUnitario: 10.00, quantidade: 0 }  // Produto com quantidade = 0 (não é contado)
];

//função para calcular o valor total do carrinho e os subtotais dos itens
const resultadoCarrinho = calculaCarrinho(itensNoCarrinho);

//mostra o total do carrinho formatado em dinheiro $
console.log("Valor total do carrinho: R$", resultadoCarrinho.totalCarrinho.toFixed(2));  // Exibe o total final

// mostra os itens do carrinho com os subtotais de cada produto comprado
console.log("Detalhes dos itens:", resultadoCarrinho.itensNoCarrinho);