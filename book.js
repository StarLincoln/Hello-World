let itens = [];


function atualizarLista() {
    let lista = document.getElementById('lista');

    if (itens.length === 0) {
        lista.innerHTML = '<p class="vazio">Nenhum item ainda. Adicione um acima!</p>';
    } else {
        let html = '';
        for (let i = 0; i < itens.length; i++) {
            html += `
                <div class="item">
                    <span>${i + 1}. ${itens[i]}</span>
                    <button onclick="removerPorIndice(${i})">
                        Remover
                    </button>
                </div>
            `;
        }
        lista.innerHTML = html;
    }
    document.getElementById('lenght').innerHTML = itens.length;
    atualizarInfo();
}

function removerPorIndice(indice) {
    let item = itens[indice];
    itens.splice(indice, 1);
    console.log('✗ Item removido:', item);
    atualizarLista();
}

let push = document.getElementById('push')
push.addEventListener('click', function(){
    let input = document.getElementById('inputItem');
    let item = input.value.trim();

    if (item === '') {
        alert('Digite um item!');
        return;
    }

    itens.push(item);
    console.log('✓ Item adicionado:', item);
    console.log('Array agora:', itens);

    input.value = '';
    input.focus();

    atualizarLista();
})

let pop = document.getElementById('pop')
pop.addEventListener('click', function() {
    if (itens.length === 0) {
        alert('A lista está vazia!');
        return;
    }

    let removido = itens.pop();
    console.log('✗ Item removido do final:', removido);
    console.log('Array agora:', itens);

    atualizarLista();
})

let shift = document.getElementById('shift')
shift.addEventListener('click', function(){
    if (itens.length === 0) {
        alert('A lista está vazia!');
        return;
    }

    let removido = itens.shift();
    console.log('✗ Item removido do início:', removido);
    console.log('Array agora:', itens);

    atualizarLista();
});

let includes = document.getElementById('includes')
includes.addEventListener('click', function() {
    let busca = prompt('Digite o item que deseja buscar:');

    if (busca === null) return;

    busca = busca.trim();

    let existe = itens.includes(busca);

    if (existe) {
        console.log('✓ Item encontrado:', busca);
        alert('✓ Item encontrado na lista!');
    } else {
        console.log('✗ Item não encontrado:', busca);
        alert('✗ Item não encontrado na lista!');
    }
})

function atualizarInfo() {
    document.getElementById('total').textContent = itens.length;

    if (itens.length > 0) {
        document.getElementById('primeiro').textContent = itens[0];
    } else {
        document.getElementById('primeiro').textContent = '-';
    }

    if (itens.length > 0) {
        document.getElementById('ultimo').textContent = itens[itens.length - 1];
    } else {
        document.getElementById('ultimo').textContent = '-';
    }

    console.log('Total de itens:', itens.length);
}

window.onload = function() {
    console.log('=== LISTA DE COMPRAS ===');
    console.log('Aprenda sobre arrays em JavaScript!');
    console.log('');
    console.log('Métodos de array que vamos usar:');
    console.log('- push(): adiciona ao final');
    console.log('- pop(): remove do final');
    console.log('- shift(): remove do início');
    console.log('- includes(): verifica se existe');
    console.log('- filter(): filtra elementos');
    console.log('- length: conta elementos');
    console.log('');
    atualizarLista();
};
