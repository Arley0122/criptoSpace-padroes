class ExtratoComNotificacao extends ExtratoDecorator {
  gerar() {
    return `${super.gerar()}\nAlerta push enviado ao dispositivo móvel.`;
  }
}
