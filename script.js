
let cargaAtual = 0;
const LIMITE_CARGA = 400;

const displayPeso = document.getElementById('peso-atual');
const alertaSobrecarga = document.getElementById('alerta-sobrecarga');
const btnAdicionar = document.getElementById('btn-adicionar');


function atualizarPainel() {
    displayPeso.textContent = cargaAtual;

    
    if (cargaAtual >= LIMITE_CARGA) {
        alertaSobrecarga.classList.remove('hidden'); // Exibe alerta visual
        btnAdicionar.disabled = true;                // Trava física (desabilita botão)
    } else {
        alertaSobrecarga.classList.add('hidden');    // Oculta alerta
        btnAdicionar.disabled = false;               // Libera o botão
    }
}

function adicionarCarga() {
    if (cargaAtual < LIMITE_CARGA) {
        cargaAtual += 100;
        atualizarPainel();
    }
}

function resetarElevador() {
    cargaAtual = 0;
    atualizarPainel();
}