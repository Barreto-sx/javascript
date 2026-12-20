var dono = {
    nome: "bruno" , profissao : "estudante", idade: "17" , trabalhando: true,
};

console.log(dono);

console.log(typeof dono);

console.log(dono.nome)
console.log(dono.idade)
console.log(dono.profissao)

var frase = ("Meu nome é " + dono.nome + ", sou " + dono.profissao + " e tenho " + dono.idade + " anos.")

console.log(frase)

dono.idade = 18;
dono.profissao = "vagabundo";
var frase = ("Meu nome é " + dono.nome + ", sou " + dono.profissao + " e tenho " + dono.idade + " anos.")
dono.passou = true;

console.log(dono)
console.log(frase)