// ============================================================
// PEGA O ID DA URL
// ============================================================
const params = new URLSearchParams(window.location.search)
const id = params.get('id')

const produto = buscarProdutoPorId(id)
const container = document.getElementById('produto-container')

// ============================================================
// SE NÃO ACHAR
// ============================================================
if (!produto) {
  container.innerHTML = `
    <div class="nao-encontrado">
      <h1>Produto não encontrado 😢</h1>
      <a href="index.html" class="voltar">Voltar para a Home</a>
    </div>
  `
} else {
  document.title = `${produto.nome} - Sabor Artesanal`

  // Botão "Voltar" leva para a categoria do produto
  document.getElementById('voltar').href = `categoria.html?slug=${produto.categoria}`

  // TROQUE PELO SEU NÚMERO: 55 + DDD + número (sem espaços ou traços)
  const NUMERO_WHATSAPP = '554299979770'

  let opcaoSelecionada = produto.opcoes[0]
  let quantidade = 1

  const temVariosPesos = produto.opcoes.length > 1

  const botoesPeso = produto.opcoes.map((o, i) => `
    <button type="button" class="botao-peso ${i === 0 ? 'selecionado' : ''}" data-indice="${i}">
      ${o.peso}
    </button>
  `).join('')

  container.innerHTML = `
    <div class="produto">
      <div class="foto-grande">
        <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.style.visibility='hidden'">
      </div>
      <div class="info">
        <p class="marca">${produto.marca}</p>
        <h1>${produto.nome}</h1>
        <p class="descricao">${produto.descricao}</p>

        ${temVariosPesos ? `
          <p class="rotulo-peso">Escolha o peso</p>
          <div class="pesos" id="pesos">${botoesPeso}</div>
        ` : `
          <p class="volume">${produto.opcoes[0].peso}</p>
        `}

        <p class="rotulo-peso">Quantidade</p>
        <div class="quantidade">
          <button type="button" class="botao-qtd" id="menos" aria-label="Diminuir quantidade">−</button>
          <input type="number" id="qtd" value="1" min="1" max="999" inputmode="numeric" aria-label="Quantidade">
          <button type="button" class="botao-qtd" id="mais" aria-label="Aumentar quantidade">+</button>
        </div>

        <p class="preco" id="preco">${formatarPreco(opcaoSelecionada.preco)}</p>
        <p class="detalhe-total" id="detalhe-total"></p>

        <a href="#" target="_blank" rel="noopener" class="botao-whatsapp" id="botao-whatsapp">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Fazer pedido via WhatsApp
        </a>
      </div>
    </div>
  `

  const precoEl = document.getElementById('preco')
  const detalheEl = document.getElementById('detalhe-total')
  const qtdInput = document.getElementById('qtd')
  const botaoWhats = document.getElementById('botao-whatsapp')

  // Atualiza total e link do WhatsApp conforme peso e quantidade
  function atualizar() {
    const total = opcaoSelecionada.preco * quantidade

    precoEl.textContent = formatarPreco(total)
    detalheEl.textContent = quantidade > 1
      ? `${quantidade} × ${formatarPreco(opcaoSelecionada.preco)}`
      : ''

    const texto = encodeURIComponent(
      `Olá! Quero pedir:\n` +
      `${quantidade}x ${produto.nome} - ${opcaoSelecionada.peso} (${formatarPreco(opcaoSelecionada.preco)} cada)\n` +
      `Total: ${formatarPreco(total)}`
    )
    botaoWhats.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${texto}`
  }

  function definirQuantidade(valor) {
    const n = Math.floor(Number(valor))
    quantidade = Math.min(999, Math.max(1, Number.isFinite(n) ? n : 1))
    qtdInput.value = quantidade
    atualizar()
  }

  document.getElementById('menos').addEventListener('click', () => definirQuantidade(quantidade - 1))
  document.getElementById('mais').addEventListener('click', () => definirQuantidade(quantidade + 1))
  qtdInput.addEventListener('change', () => definirQuantidade(qtdInput.value))

  document.querySelectorAll('.botao-peso').forEach(botao => {
    botao.addEventListener('click', () => {
      document.querySelectorAll('.botao-peso').forEach(b => b.classList.remove('selecionado'))
      botao.classList.add('selecionado')
      opcaoSelecionada = produto.opcoes[Number(botao.dataset.indice)]
      atualizar()
    })
  })

  atualizar()
}
