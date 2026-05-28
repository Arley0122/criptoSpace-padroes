const facade = new CryptoSpaceFacade();

const elementos = {
  valor: document.querySelector("#valorTransacao"),
  btnBlockchain: document.querySelector("#btnBlockchain"),
  btnInterna: document.querySelector("#btnInterna"),
  btnDesfazer: document.querySelector("#btnDesfazer"),
  btnLimpar: document.querySelector("#btnLimpar"),
  log: document.querySelector("#log"),
  carteiraPadrao: document.querySelector("#carteiraPadrao"),
  carteiraInvestidor: document.querySelector("#carteiraInvestidor"),
  statusCarteira: document.querySelector("#statusCarteira"),
};

function comprar(tipoRede) {
  const valor = Number(elementos.valor.value);

  if (!Number.isFinite(valor) || valor <= 0) {
    registrarLog("Valor invalido. Informe um numero maior que zero.");
    return;
  }

  const resultado = facade.comprar(valor, tipoRede);
  registrarLog(`${resultado.mensagem}\n\n${resultado.extrato}`);
  atualizarCarteiras();
}

function desfazerUltima() {
  const resultado = facade.desfazerUltima();
  const detalhe = resultado.extrato ? `\n\n${resultado.extrato}` : "";

  registrarLog(`${resultado.mensagem}${detalhe}`);
  atualizarCarteiras();
}

function registrarLog(texto) {
  const entrada = document.createElement("pre");
  entrada.className = "log-entry";
  entrada.textContent = `[${new Date().toLocaleTimeString("pt-BR")}]\n${texto}`;
  elementos.log.prepend(entrada);
}

function atualizarCarteiras() {
  const resumo = facade.obterResumoCarteiras();

  elementos.carteiraPadrao.textContent = resumo.padrao;
  elementos.carteiraInvestidor.textContent = resumo.investidor;
  const totalOperacoes = resumo.comandosPendentesUndo;
  const palavraOperacao = totalOperacoes === 1 ? "operação" : "operações";

  elementos.statusCarteira.textContent = `${totalOperacoes} ${palavraOperacao} no histórico`;
}

elementos.btnBlockchain.addEventListener("click", () => comprar("blockchain"));
elementos.btnInterna.addEventListener("click", () => comprar("interna"));
elementos.btnDesfazer.addEventListener("click", desfazerUltima);
elementos.btnLimpar.addEventListener("click", () => {
  elementos.log.innerHTML = "";
  registrarLog("Console limpo. Sistema pronto para novas operacoes.");
});

atualizarCarteiras();
registrarLog("Sistema iniciado. Carteira do investidor foi clonada da carteira padrão por Prototype.");
