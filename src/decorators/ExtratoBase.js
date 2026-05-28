class ExtratoBase {
  constructor(ordem) {
    this.ordem = ordem;
  }

  gerar() {
    return [
      "Comprovante CryptoSpace",
      `Ordem: ${this.ordem.id}`,
      `Rede: ${this.ordem.nomeRede}`,
      `Valor solicitado: ${formatarMoeda(this.ordem.valor)}`,
      `Taxa aplicada: ${formatarMoeda(this.ordem.taxa)}`,
      `Total debitado: ${formatarMoeda(this.ordem.total)}`,
    ].join("\n");
  }
}
