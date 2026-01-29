function calcular(){
const nota1 = document.getElementById('nota1','nota2','nota3').value;
let soma = parseInt((nota1) + (nota2) + (nota3)) ;

    alert(soma);
}
function multiplicar(){
    const valorReal = document.getElementById('valorReal', 'valorTaxa').value;
    let multiplicar = parseInt((valorReal) * (valorTaxa));

    alert (multiplicar);
}
function area(){
    const base = document.getElementById('base','altura').value;
    let multiplicar = parseInt((base)*(altura));

    alert (multiplicar);
}
function idade(){
    const ano = document.getElementById('ano').value;
    let subtrair = parseInt(2025 - (ano));

    alert (subtrair);
}