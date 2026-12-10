const catalogo = document.getElementById('catalogo')

todosOsProdutos.forEach(produto => {
  catalogo.appendChild(criarCard(produto))
})
