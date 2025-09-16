let amigos = [];

function adicionarAmigo() {
    let nomeAmigoInput = document.getElementById('nome-amigo');
    let nomeAmigo = nomeAmigoInput.value.trim();

    if (nomeAmigo === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }

    if (amigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado!');
        nomeAmigoInput.value = '';
        return;
    }

    amigos.push(nomeAmigo);
    exibirLista();
    nomeAmigoInput.value = '';
}

function exibirLista() {
    let listaAmigosElemento = document.getElementById('lista-amigos');
    listaAmigosElemento.innerHTML = '';
    
    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigosElemento.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos dois amigos para fazer o sorteio!');
        return;
    }

    let indiceSorteado = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceSorteado];

    document.getElementById('resultado-sorteio').textContent = `O amigo sorteado é: ${amigoSorteado}!`;
}