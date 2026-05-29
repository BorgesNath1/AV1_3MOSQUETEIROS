import { estado, TAMANHO, DIRECOES } from './estado.js';
import { verificarFimDeJogo } from './vitoria.js';

export function obterMovimentosValidos(linha, coluna) {
  const peca = estado.tabuleiro[linha][coluna];
  if (!peca) return [];

  if (estado.turno === 'mosqueteiro' && peca === 'M') {
    return DIRECOES
      .map(([dx, dy]) => [linha + dx, coluna + dy])
      .filter(([x, y]) => x >= 0 && x < TAMANHO && y >= 0 && y < TAMANHO && estado.tabuleiro[x][y] === 'G');
  } else if (estado.turno === 'guarda' && peca === 'G') {
    return DIRECOES
      .map(([dx, dy]) => [linha + dx, coluna + dy])
      .filter(([x, y]) => x >= 0 && x < TAMANHO && y >= 0 && y < TAMANHO && estado.tabuleiro[x][y] === null);
  }
  return [];
}

export function executarMovimento(deLinha, deColuna, paraLinha, paraColuna) {
  if (estado.vencedor) return false;

  const movimentos = obterMovimentosValidos(deLinha, deColuna);
  const destinoValido = movimentos.some(([x, y]) => x === paraLinha && y === paraColuna);
  if (!destinoValido) return false;

  const peca = estado.tabuleiro[deLinha][deColuna];

  if (peca === 'M') {
    estado.tabuleiro[paraLinha][paraColuna] = 'M';
    estado.tabuleiro[deLinha][deColuna] = null;
    estado.turno = 'guarda';
  } else if (peca === 'G') {
    estado.tabuleiro[paraLinha][paraColuna] = 'G';
    estado.tabuleiro[deLinha][deColuna] = null;
    estado.turno = 'mosqueteiro';
  }

  estado.pecaSelecionada = null;
  verificarFimDeJogo();
  return true;
}