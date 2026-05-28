class ExtratoComCriptografia extends ExtratoDecorator {
  gerar() {
    return `[CRIPTO]\n${super.gerar()}\n[/CRIPTO]`;
  }
}
