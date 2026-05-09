const container = id('drag-container');
let draggingElement = null;

function id(name) { return document.getElementById(name); }

container.addEventListener('dragstart', (e) => {
    draggingElement = e.target;
    e.target.classList.add('dragging');
});

container.addEventListener('dragend', (e) => {
    e.target.classList.remove('dragging');
});

container.addEventListener('dragover', (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(container, e.clientY);
    if (afterElement == null) {
        container.appendChild(draggingElement);
    } else {
        container.insertBefore(draggingElement, afterElement);
    }
});

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.boot-card:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}


const btnSalvar = document.getElementById('btn-salvar');
const modalConfirm = document.getElementById('modal-confirm');
const modalSuccess = document.getElementById('modal-success');
const btnSim = document.getElementById('confirm-sim');
const btnNao = document.getElementById('confirm-nao');
const btnOk = document.getElementById('success-ok');


btnSalvar.addEventListener('click', () => {
    modalConfirm.style.display = 'flex';
});


btnNao.addEventListener('click', () => {
    modalConfirm.style.display = 'none';
});


btnSim.addEventListener('click', () => {
    modalConfirm.style.display = 'none';
    modalSuccess.style.display = 'flex';
});


btnOk.addEventListener('click', () => {
    modalSuccess.style.display = 'none';
});