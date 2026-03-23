// Definição de números e soma e subtração.
let number = 67;
let number2 = 670;
let soma = number + number2;
let sub = number - number2;

let mensagem = 'tua soma deu {soma}, tua subtração deu {sub},'
  .replace('{soma}', soma)
  .replace('{sub}', sub);
console.log(mensagem);

let verificarSoma =
  soma >= 100 ? 'A soma é maior que 100' : 'a soma é menor que 100';
let verificarSub =
  sub <= 0 ? 'A sua subtração é menor que 0' : 'A sua subtração é maior que 0';
console.log(verificarSoma);
console.log(verificarSub);
