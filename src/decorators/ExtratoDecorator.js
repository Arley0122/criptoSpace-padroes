class ExtratoDecorator {
  constructor(extrato) {
    this.extrato = extrato;
  }

  gerar() {
    return this.extrato.gerar();
  }
}
