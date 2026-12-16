const PRECO_POR_MOEDA = 1;
const MINIMO = 1;
const MAXIMO = 150;
let quantidade = 1;
const moeda = valor => valor.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const quantidadeEl = document.getElementById('quantidade');
const controle = document.getElementById('controle');
function atualizarValores(){
  quantidadeEl.textContent = quantidade;
  controle.value = quantidade;
  document.getElementById('total').textContent = moeda(quantidade * PRECO_POR_MOEDA);
  document.getElementById('resumoMoedas').textContent = quantidade === 1 ? '1 moeda' : `${quantidade} moedas`;
  document.getElementById('resumoTotal').textContent = moeda(quantidade * PRECO_POR_MOEDA);
}
document.getElementById('diminuir').addEventListener('click', () => { quantidade = Math.max(MINIMO, quantidade - 1); atualizarValores(); });
document.getElementById('aumentar').addEventListener('click', () => { quantidade = Math.min(MAXIMO, quantidade + 1); atualizarValores(); });
controle.addEventListener('input', () => { quantidade = Number(controle.value); atualizarValores(); });
document.getElementById('continuar').addEventListener('click', () => {
  const area = document.getElementById('areaPix');
  area.hidden = false;
  area.scrollIntoView({behavior:'smooth'});
});
document.getElementById('copiarPix').addEventListener('click', async () => {
  const chave = document.getElementById('chavePix').textContent.trim();
  const retorno = document.getElementById('retorno');
  try { await navigator.clipboard.writeText(chave); retorno.textContent = 'Chave PIX copiada!'; }
  catch { retorno.textContent = 'Não foi possível copiar automaticamente. Selecione e copie a chave.'; }
});
document.getElementById('jaPaguei').addEventListener('click', () => {
  const nome = document.getElementById('nome').value.trim();
  const situacao = document.getElementById('situacao');
  situacao.hidden = false;
  if (!nome) { situacao.textContent = 'Digite seu nome para identificar o pedido.'; return; }
  situacao.textContent = `Pedido anotado neste aparelho para ${nome}: ${quantidade} ${quantidade === 1 ? 'moeda' : 'moedas'}, total de ${moeda(quantidade)}. Situação: aguardando conferência do vendedor. Este botão não confirma o pagamento nem envia o pedido a um servidor.`;
});
atualizarValores();