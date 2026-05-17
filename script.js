let tela = document.getElementById('tela');
let operacaoatual = '';
let numeroAnterior = '';
let operador = '';

function adicionarnumero(numero) {
operacaoatual += numero;
tela.value = operacaoatual;

}

function operacao(op) {
if (operacaoatual === '') return;
if (numeroAnterior ==='') {
numeroAnterior = operacaoatual;
} else {
    calcularparcial();
}
operador = op;
operacaoatual = '';

}

function calcular() {
if (operador === '' || operacaoatual === '' ) return;

let num1 = parseFloat(numeroAnterior);
let num2 = parseFloat(operacaoatual);
let resultado = 0;

if (operador ==='+') resultado = num1 + num2;
if (operador ==='-') resultado = num1 - num2;
if (operador ==='*') resultado = num1 * num2;
if (operador ==='/') resultado = num1 / num2;

tela.value = resultado;
operacaoatual = resultado;
numeroAnterior = '';
operador = '';

}

function calcularparcial() {
let num1 = parseFloat(numeroAnterior);
let num2 = parseFloat(operacaoatual);
let resultado = 0;

if (operador ==='+') resultado = num1 + num2;
if(operador ==='-') resultado = num1 - num2;
if(operador ==='*') resultado = num1 * num2;
if (operador ==='/') resultado = num1 / num2;

operacaoatual = resultado;
numeroAnterior = resultado;
operador = '';

}

function limpar() {
tela.value = '';
operacaoatual = '';
numeroAnterior ='';
operador = '';
}