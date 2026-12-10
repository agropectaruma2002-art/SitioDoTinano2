// ============================================================
// PEGA O SLUG DA URL
// ============================================================
const params = new URLSearchParams(window.location.search)
const slug = params.get('slug')

const categoria = categorias[slug]
const catalogo = document.getElementById('catalogo')
const titulo = document.getElementById('titulo-categoria')

// ============================================================
// TÍTULO E ABA ATIVA NO MENU
// ============================================================
document.querySelectorAll('#menu a[data-slug]').forEach(link => {
  if (link.dataset.slug === slug) link.classList.add('ativo')
})

if (categoria) {
  titulo.textContent = categoria.titulo
  document.title = `${categoria.titulo} - Sabor Artesanal`
} else {
  titulo.textContent = 'Categoria não encontrada'
}

// ============================================================
// RENDERIZA OS CARDS
// ============================================================
if (categoria) {
  categoria.produtos.forEach(produto => {
    catalogo.appendChild(criarCard(produto))
  })
} else {
  catalogo.innerHTML = `
    <div class="nao-encontrado" style="grid-column: 1 / -1;">
      <h1>Categoria não encontrada 😢</h1>
      <a href="index.html" class="voltar">Voltar para a Home</a>
    </div>
  `
}
