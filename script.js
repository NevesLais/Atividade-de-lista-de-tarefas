const form = document.getElementById('form-tarefa');
const input = document.getElementById('input-tarefa');
const lista = document.getElementById('lista-tarefas');
const contagemTotal = document.getElementById('contagem-total');
const contagemConcluidos = document.getElementById('contagem-concluidos');


 

function atualizarContadores() {
    const itens = lista.querySelectorAll('.item');
    const concluidos = lista.querySelectorAll('.item-concluido');
    contagemTotal.textContent = itens.length;
    contagemConcluidos.textContent = concluidos.length;

}


form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = input.value.trim();
    if (!texto) return;

    const li = document.createElement('li');
    li.classList.add('item');

    const span = document.createElement('span');
    span.classList.add('texto');
    span.textContent = texto;

    const acoes = document.createElement('div');
    acoes.classList.add('acoes');


    const btnConcluir = document.createElement('button');
    btnConcluir.classList.add('btn');
    btnConcluir.textContent = 'Concluir';
    btnConcluir.dataset.acao = 'concluir';

    const btnRemover = document.createElement('button');
    btnRemover.classList.add('btn');
    btnRemover.textContent = 'Remover';
    btnRemover.dataset.acao = 'remover';

    acoes.appendChild(btnConcluir);
    acoes.appendChild(btnRemover);

    li.appendChild(span);
    li.appendChild(acoes);
    lista.appendChild(li);
    input.value = ''
    atualizarContadores()

})


 

lista.addEventListener('click', (e) => {
    const botao = e.target.closest('button');
    if (!botao) return;

    const acao = botao.dataset.acao;
    const item = botao.closest('.item');

    if(acao === 'concluir') {
        item.classList.toggle('concluido');
    } else if(acao === 'remover') {
        item.remove();
    }
    atualizarContadores();

})