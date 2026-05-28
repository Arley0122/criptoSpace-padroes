class CryptoSpaceFacade {
  constructor() {
    this.carteiraPadrao = new CarteiraInvestimento("Carteira Padrão", [
      { simbolo: "BTC", origem: "padrao" },
      { simbolo: "ETH", origem: "padrao" },
    ]);
    this.carteiraInvestidor = this.carteiraPadrao.clonar("Carteira do Investidor");
    this.historicoComandos = [];
    this.proximoId = 1;
  }

  comprar(valor, tipoRede) {
    const taxaStrategy = this.criarStrategyPorRede(tipoRede);
    const ordem = new OrdemCompraCommand({
      id: `OC-${String(this.proximoId).padStart(3, "0")}`,
      valor,
      nomeRede: tipoRede === "blockchain" ? "Blockchain" : "Transferência Interna",
      taxaStrategy,
      carteiraInvestidor: this.carteiraInvestidor,
      ativoComprado: tipoRede === "blockchain" ? "SOL" : "USDC",
    });

    this.proximoId += 1;
    const resultado = ordem.executar();
    this.historicoComandos.push(ordem);

    return resultado;
  }

  desfazerUltima() {
    const ultimaOrdem = this.historicoComandos.pop();

    if (!ultimaOrdem) {
      return {
        tipo: "vazio",
        mensagem: "Não há operação para desfazer.",
      };
    }

    return ultimaOrdem.desfazer();
  }

  obterResumoCarteiras() {
    return {
      padrao: `${this.carteiraPadrao.nome}: ${this.carteiraPadrao.listarAtivos()}`,
      investidor: `${this.carteiraInvestidor.nome}: ${this.carteiraInvestidor.listarAtivos()}`,
      comandosPendentesUndo: this.historicoComandos.length,
    };
  }

  criarStrategyPorRede(tipoRede) {
    const strategies = {
      blockchain: new TaxaBlockchainStrategy(),
      interna: new TaxaTransferenciaInternaStrategy(),
    };

    return strategies[tipoRede];
  }
}
