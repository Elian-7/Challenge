let listaAmigos = [];

function actualizarLista() {
    let listaParaMostrar = document.getElementById('listaAmigos');
    listaParaMostrar.innerHTML = ''; 

    let i = 0;
    while (i < listaAmigos.length) {
        listaParaMostrar.innerHTML += `<li>${listaAmigos[i]}</li>`; 
        i++;
    }
}

function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value;

    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido');
        return;
    }

    listaAmigos.push(nombre);
    input.value = '';
    actualizarLista();

    document.getElementById('resultado').innerHTML = '';
}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('No hay nombres para sortear');
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    let amigoSorteado = listaAmigos[indiceAleatorio];

    let resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}