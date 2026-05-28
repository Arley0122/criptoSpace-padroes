class CarteiraInvestimento {
  constructor(nome, ativos = []) {
    this.nome = nome;
    this.ativos = ativos.map((ativo) => ({ ...ativo }));
  }

  clonar(novoNome) {
    return new CarteiraInvestimento(novoNome, this.ativos);
  }

  adicionarAtivo(simbolo, origem) {
    this.ativos.push({ simbolo, origem });
  }

  listarAtivos() {
    return this.ativos.map((ativo) => ativo.simbolo).join(", ");
  }
}
