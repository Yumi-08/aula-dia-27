function calcular(){
const nota1 = parseInt(document.getElementById('nota1').value);
const nota2 = parseInt(document.getElementById('nota2').value);
const nota3 = parseInt(document.getElementById('nota3').value);
let soma = (nota1 + nota2 + nota3) / 3;

alert("A média das notas é: " + soma);
}

function multiplicar(){
    const valorReal = parseFloat(document.getElementById('valorReal').value);
    const valorTaxa = parseFloat(document.getElementById("valorTaxa").value);
    let mult = (valorReal / valorTaxa);

    alert ("O valor em reais equivale " + mult + " dólares");
}

function area(){
    const base = parseInt(document.getElementById('base').value);
    const altura = parseInt(document.getElementById('altura').value);
    let multiplicar = (base * altura );

    alert ("A área do seu triângulo é: " + multiplicar);
}

function idade(){
    const anoNasc = parseInt(document.getElementById('anoNasc').value);
    const anoAtual = parseInt(document.getElementById('anoAtual').value);
    let subtrair = (anoAtual - anoNasc);

    alert ("Você tem ou vai fazer " + subtrair + " anos esse ano");
}