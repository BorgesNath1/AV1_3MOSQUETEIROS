import { estado, TAMANHO, DIRECOES } from './estado.js';

export function encontrarMosqueteiros() {
  const posicoes = [];
  for (let i = 0; i < TAMANHO; i++) {
    for (let j = 0; j < TAMANHO; j++) {
      if (estado.tabuleiro[i][j] === 'M') {
        posicoes.push([i, j]);
      }
    }
  }
  return posicoes;
}

export function mosqueteirosAlinhados() {
  const [a, b, c] = encontrarMosqueteiros();
  return (a[0] === b[0] && b[0] === c[0]) || (a[1] === b[1] && b[1] === c[1]);
}

export function mosqueteiroTemCaptura(linha, coluna) {
  return DIRECOES.some(([dx, dy]) => {
    const nx = linha + dx, ny = coluna + dy;
    return nx >= 0 && nx < TAMANHO && ny >= 0 && ny < TAMANHO && estado.tabuleiro[nx][ny] === 'G';
  });
}

export function todosMosqueteirosBloqueados() {
  return encontrarMosqueteiros().every(([i, j]) => !mosqueteiroTemCaptura(i, j));
}

export function verificarFimDeJogo() {
  if (mosqueteirosAlinhados()) {
    estado.vencedor = 'guarda';
    return true;
  }
  if (estado.turno === 'mosqueteiro' && todosMosqueteirosBloqueados()) {
    estado.vencedor = 'mosqueteiro';
    return true;
  }
  return false;
}
