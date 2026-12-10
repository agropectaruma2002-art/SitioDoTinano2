// Todas as conservas usam a mesma tabela
const PESOS_CONSERVAS = [
  { peso: '350g', preco: 10 },
  { peso: '500g', preco: 12 },
  { peso: '800g', preco: 18 },
  { peso: '1kg',  preco: 20 }
]

const PESOS_FRUTAS = [
  { peso: '450g', preco: 10 },
  { peso: '1kg',  preco: 20 }
]

const PESOS_DOCES = [
  { peso: 'Unidade', preco: 10 }
]

const conservas = [
  {
    id: 1,
    nome: 'Cebola Picante',
    categoria: 'conservas',
    marca: 'Conserva',
    descricao: 'Cebola em conserva com pimenta, para quem gosta de um toque ardido. Combina com carnes, lanches e petiscos.',
    opcoes: PESOS_CONSERVAS,
    imagem: 'images/cebola-picante.jpeg'
  },
  {
    id: 2,
    nome: 'Pepinos Clássicos',
    categoria: 'conservas',
    marca: 'Conserva',
    descricao: 'Pepinos crocantes na conserva tradicional. Ótimos em hambúrgueres, sanduíches e tábuas de frios.',
    opcoes: PESOS_CONSERVAS,
    imagem: 'images/pepinos-classicos.jpeg'
  },
  {
    id: 3,
    nome: 'Cebola com Ervas',
    categoria: 'conservas',
    marca: 'Conserva',
    descricao: 'Cebola em conserva temperada com ervas aromáticas. Sabor suave e perfumado.',
    opcoes: PESOS_CONSERVAS,
    imagem: 'images/cebola-ervas.jpeg'
  },
  {
    id: 4,
    nome: 'Cebola Agridoce',
    categoria: 'conservas',
    marca: 'Conserva',
    descricao: 'Equilíbrio entre o doce e o azedinho. Vai bem com carnes, queijos e saladas.',
    opcoes: PESOS_CONSERVAS,
    imagem: 'images/cebola-agridoce.jpeg'
  },
  {
    id: 5,
    nome: 'Cebola Azeda',
    categoria: 'conservas',
    marca: 'Conserva',
    descricao: 'Cebola em conserva com sabor azedo e marcante. Perfeita para quem gosta de acidez.',
    opcoes: PESOS_CONSERVAS,
    imagem: 'images/cebola-azeda.jpeg'
  }
]

// ============================================================
// DOCES (exemplos — troque pelos seus doces reais)
// ============================================================
const doces = [
  {
    id: 20,
    nome: 'Doce de Pessego',
    categoria: 'doces',
    marca: 'Doce',
    descricao: 'Doce de Pessego extremamente saboroso.',
    opcoes: PESOS_DOCES,
    imagem: 'images/doce de pessego.jpeg'
  }
]

// ============================================================
// FRUTAS CONGELADAS
// ============================================================
const frutas = [
  {
    id: 40,
    nome: 'Pêssego Congelado',
    categoria: 'frutas',
    marca: 'Fruta congelada',
    descricao: 'Pêssego congelado, pronto para sucos, sobremesas e vitaminas.',
    opcoes: PESOS_FRUTAS,
    imagem: 'images/pessego-congelado.jpeg'
  }
]

// ============================================================
// CATEGORIAS
// ============================================================
const categorias = {
  'conservas': { titulo: 'Conservas', produtos: conservas },
  'doces':     { titulo: 'Doces',     produtos: doces },
  'frutas':    { titulo: 'Frutas',    produtos: frutas }
}

const todosOsProdutos = [
  ...conservas,
  ...doces,
  ...frutas
]

function buscarProdutoPorId(id) {
  return todosOsProdutos.find(p => p.id === Number(id))
}

function formatarPreco(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',')
}

function textoPrecoCard(produto) {
  const menor = Math.min(...produto.opcoes.map(o => o.preco))
  return produto.opcoes.length > 1
    ? `A partir de ${formatarPreco(menor)}`
    : formatarPreco(menor)
}

function criarCard(produto) {
  const card = document.createElement('a')
  card.href = `produto.html?id=${produto.id}`
  card.className = 'card'
  card.innerHTML = `
    <div class="imagem-container">
      <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.style.visibility='hidden'">
    </div>
    <div class="informacoes">
      <h2>${produto.nome}</h2>
      <p class="preco">${textoPrecoCard(produto)}</p>
    </div>
  `
  return card
}
