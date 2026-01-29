function resetar(){
    let contador = document.getElementById('cont');
    contador.textContent = "0";
}
function incrementar(){
    let contador = document.getElementById('cont');
    contador.textContent = parseInt(contador.textContent) + 1;
}
function decrementar(){
    let contador = document.getElementById('cont');
    contador.textContent = parseInt(contador.textContent) - 1;
}