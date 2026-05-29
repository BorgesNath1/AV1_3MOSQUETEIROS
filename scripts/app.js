import { estado, TAMANHO } from './estado.js';
import * as condicaoDeVitoria from './vitoria.js';
import * as movimentacao from './movimentacao.js';

//INICIALIZAR TABULEIRO

let celulas = [];

function inicializarTabuleiro() {
  for (let i = 0; i < TAMANHO; i++) {
    for (let j = 0; j < TAMANHO; j++) {
      estado.tabuleiro[i][j] = 'G';
    }
  }
  estado.tabuleiro[0][4] = 'M';
  estado.tabuleiro[4][0] = 'M';
  estado.tabuleiro[2][2] = 'M';

  estado.turno = 'mosqueteiro';
  estado.vencedor = null;
  estado.pecaSelecionada = null;
}

function criarTabuleiroDOM() {
  const container = document.getElementById('tabuleiro');
  container.innerHTML = '';
  celulas = [];

  for (let i = 0; i < TAMANHO; i++) {
    celulas[i] = [];
    for (let j = 0; j < TAMANHO; j++) {
      const cel = document.createElement('div');
      cel.className = 'celula';
      cel.dataset.linha = i;
      cel.dataset.coluna = j;
      cel.addEventListener('click', () => aoClicarCelula(i, j));
      container.appendChild(cel);
      celulas[i][j] = cel;
    }
  }
}

function atualizarInterface() {
  for (let i = 0; i < TAMANHO; i++) {
    for (let j = 0; j < TAMANHO; j++) {
      const cel = celulas[i][j];
      cel.classList.remove('mosqueteiro', 'guarda', 'selecionada', 'movimento-valido');
      const peca = estado.tabuleiro[i][j];
      if (peca === 'M') {
        cel.classList.add('mosqueteiro');
        cel.textContent = 'M';
      } else if (peca === 'G') {
        cel.classList.add('guarda');
        cel.textContent = 'G';
      } else {
        cel.textContent = '';
      }
    }
  }

  // GERÊNCIA DO DOM

  if (estado.pecaSelecionada && !estado.vencedor) {
    const [si, sj] = estado.pecaSelecionada;
    celulas[si][sj].classList.add('selecionada');
    const validos = movimentacao.obterMovimentosValidos(si, sj);
    validos.forEach(([vi, vj]) => celulas[vi][vj].classList.add('movimento-valido'));
  }

  const turnoEl = document.getElementById('turno');
  const mensagemEl = document.getElementById('mensagem');

  if (estado.vencedor) {
    turnoEl.textContent = estado.vencedor === 'mosqueteiro' ? ' Vitória dos Mosqueteiros!' : ' Vitória dos Guardas!';
    mensagemEl.textContent = estado.vencedor === 'mosqueteiro' ?
      'Os mosqueteiros não podem se mover.' :
      'Os mosqueteiros foram alinhados.';
  } else {
    turnoEl.textContent = estado.turno === 'mosqueteiro' ? ' Turno dos Mosqueteiros' : ' Turno dos Guardas';
    mensagemEl.textContent = estado.turno === 'mosqueteiro' ?
      'Clique em um mosqueteiro para capturar um guarda.' :
      'Clique em um guarda e depois em uma casa vazia.';
  }
}

function aoClicarCelula(linha, coluna) {
  if (estado.vencedor) return;

  const pecaClicada = estado.tabuleiro[linha][coluna];
  const pecaTurno = estado.turno === 'mosqueteiro' ? 'M' : 'G';

  if (!estado.pecaSelecionada) {
    if (pecaClicada === pecaTurno) {
      estado.pecaSelecionada = [linha, coluna];
    }
    atualizarInterface();
    return;
  }

  const [selLinha, selColuna] = estado.pecaSelecionada;

  if (selLinha === linha && selColuna === coluna) {
    estado.pecaSelecionada = null;
    atualizarInterface();
    return;
  }

  if (pecaClicada === pecaTurno && pecaClicada === estado.tabuleiro[selLinha][selColuna]) {
    estado.pecaSelecionada = [linha, coluna];
    atualizarInterface();
    return;
  }

  const sucesso = movimentacao.executarMovimento(selLinha, selColuna, linha, coluna);
  if (sucesso) {
    atualizarInterface();
  } else {
    estado.pecaSelecionada = null;
    atualizarInterface();
  }
}

function reiniciarJogo() {
  inicializarTabuleiro();
  atualizarInterface();
}

function iniciar() {
  criarTabuleiroDOM();
  inicializarTabuleiro();
  atualizarInterface();
  document.getElementById('reiniciar').addEventListener('click', reiniciarJogo);
}

window.addEventListener('DOMContentLoaded', iniciar);