export const TAMANHO = 5;

export const DIRECOES = [
  [1, 0],   // baixo
  [-1, 0],  // cima
  [0, 1],   // direita
  [0, -1]   // esquerda
];

export const estado = {
  tabuleiro: Array(TAMANHO).fill().map(() => Array(TAMANHO).fill(null)),
  turno: 'mosqueteiro',
  vencedor: null,
  pecaSelecionada: null,
};