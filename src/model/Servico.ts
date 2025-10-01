export class Servico {
    constructor(
      private id: String,
      private nome: String,
      private preco: Number,
      private tempoEstimado: Number,
  ){
    if(!nome) throw new Error("nome obrigatório");
    if (preco === undefined || preco === null) throw new Error("preco obrigatório");
    if (!tempoEstimado === undefined || preco === null) throw new Error("tempoEstimado obrigatório");  }

  
    if (nome.length <3) throw new Error("nome muito curto");
    if (preco <= 0) throw new Error("preco deve ser maior que 0");
    if (tempoEstimado <= 0) throw new Error("tempoEstimado deve ser maior que 0");
  }
static create(nome: String, preco: Number, tempoEstimado: Number) {
   const id = crypto.randomUUID();
   return new Servico(id, nome, tempoEstimado);
  }

  getID(): String {
    return this.ID
  }

  get
   gettempoEstimado(): Number {
    return this.tempoEstimado;
  }

}
