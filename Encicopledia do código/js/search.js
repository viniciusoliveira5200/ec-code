const barraDeBusca = document.getElementById('search-input');

barraDeBusca.addEventListener('keydown', function(evento) {
    if (evento.key === 'Enter'){
        
const textoDigitado = evento.target.value.toLowerCase();
console.log("Usuário apertou Enter! Buscando por: ", textoDigitado);
if(textoDigitado === 'html'){
    window.location.href = 'pages/html.html';
}
else if(textoDigitado === 'css'){
    window.location.href = 'pages/css.html';
}

else if (textoDigitado === 'javascript' || textoDigitado === 'js') {
            window.location.href = 'pages/javascript.html';
        }
else{alert('Ainda não temos uma postagem sobre:"'+textoDigitado+'" no EC Code!');}


}});