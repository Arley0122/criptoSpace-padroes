class OrdemCompraCommand {
  constructor({ id, valor, nomeRede, taxaStrategy, carteiraInvestidor, ativoComprado }) {
    this.id = id;
    this.valor = valor;
    this.nomeRede = nomeRede;
    this.taxaStrategy = taxaStrategy;
    this.carteiraInvestidor = carteiraInvestidor;
    this.ativoComprado = ativoComprado;
    this.executada = false;
    this.taxa = 0;
    this.total = 0;
  }

  executar() {
    this.taxa = this.taxaStrategy.calcular(this.valor);
    this.total = this.valor + this.taxa;
    this.carteiraInvestidor.adicionarAtivo(this.ativoComprado, this.nomeRede);
    this.executada = true;

    return {
      tipo: "execucao",
      mensagem: `Ordem ${this.id} executada usando ${this.taxaStrategy.descrever()}.`,
      extrato: this.gerarExtratoDecorado(),
    };
  }

  desfazer() {
    if (!this.executada) {
      return {
        tipo: "estorno",
        mensagem: `Ordem ${this.id} já estava sem efeito.`,
      };
    }

    const indiceAtivo = this.carteiraInvestidor.ativos.findLastIndex(
      (ativo) => ativo.simbolo === this.ativoComprado && ativo.origem === this.nomeRede
    );

    if (indiceAtivo >= 0) {
      this.carteiraInvestidor.ativos.splice(indiceAtivo, 1);
    }

    this.executada = false;

    return {
      tipo: "estorno",
      mensagem: `Undo aplicado: ordem ${this.id} estornada em ordem LIFO.`,
      extrato: `Estorno confirmado\nValor devolvido: ${formatarMoeda(this.total)}\nAtivo removido: ${this.ativoComprado}`,
    };
  }

  gerarExtratoDecorado() {
    const extratoBase = new ExtratoBase(this);
    const extratoCriptografado = new ExtratoComCriptografia(extratoBase);
    const extratoComNotificacao = new ExtratoComNotificacao(extratoCriptografado);

    return extratoComNotificacao.gerar();
  }
}
