# Jogo da Velha

Projeto desenvolvido com Next.js, React, TypeScript e TailwindCSS com o objetivo de praticar gerenciamento de estado, renderização condicional e implementação de regras de jogo utilizando conceitos fundamentais do React.

## Descrição

Este projeto consiste em um jogo da velha para dois jogadores, onde cada participante realiza suas jogadas alternadamente até que um deles complete uma combinação vencedora ou a partida termine em empate.

Toda a lógica do jogo foi construída utilizando estados do React, permitindo controlar as jogadas, identificar o vencedor, destacar as casas vencedoras e reiniciar automaticamente a partida ao seu término.

## Tecnologias Utilizadas

- Next.js
- React
- TypeScript
- TailwindCSS
- Tabler Icons
- HTML
- CSS

## Funcionalidades

- Tabuleiro 3x3 totalmente interativo.
- Alternância automática entre os jogadores.
- Impedimento de jogadas em casas já ocupadas.
- Verificação automática de vitória.
- Identificação de empate.
- Destaque visual das casas vencedoras.
- Reinício automático após vitória ou empate.
- Exibição dos símbolos X e O utilizando ícones.

## Estrutura do Projeto

Estrutura baseada nos arquivos informados:

```bash
.
├── app
│   └── page.tsx
└── components
    └── Main.tsx
```

### `page.tsx`

Responsável por renderizar o título da aplicação e o componente principal do jogo.

### `Main.tsx`

Responsável por toda a lógica da aplicação, incluindo:

- Controle do estado do tabuleiro.
- Controle do jogador da vez.
- Verificação das combinações vencedoras.
- Destaque das casas vencedoras.
- Reinício da partida.
- Renderização dinâmica do tabuleiro.
- Exibição dos símbolos de cada jogador.

## Lógica do Jogo

As combinações vencedoras são armazenadas em um array contendo todas as possibilidades de vitória.

```ts
const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
```

Sempre que o estado do tabuleiro é atualizado, um `useEffect` verifica se alguma dessas combinações foi alcançada por um dos jogadores.

Caso exista um vencedor:

- As casas da combinação são destacadas.
- Uma mensagem informa o vencedor.
- O tabuleiro é reiniciado.

Se todas as casas forem preenchidas sem vencedor, a partida termina em empate.

## Boas Práticas Aplicadas

- Componentização da interface.
- Uso da diretiva `"use client"` para permitir interatividade.
- Tipagem com TypeScript.
- Organização das regras do jogo em uma constante separada.
- Atualização imutável do estado do tabuleiro.
- Renderização dinâmica utilizando `map`.
- Renderização condicional dos ícones.
- Separação entre estado do jogo e estado das células vencedoras.
- Utilização do `useEffect` para monitorar alterações do tabuleiro.
- Feedback visual para o usuário destacando a combinação vencedora.
- Interface construída utilizando TailwindCSS.
- Utilização de componentes da biblioteca Tabler Icons.

## Aprendizados

Durante o desenvolvimento deste projeto foram praticados conceitos importantes como:

- Manipulação de arrays no React.
- Gerenciamento de múltiplos estados.
- Implementação de regras de negócio utilizando TypeScript.
- Uso do `useEffect` para responder a mudanças de estado.
- Renderização condicional de componentes.
- Atualização imutável de dados.
- Organização da lógica de uma aplicação interativa.
- Construção de interfaces responsivas utilizando TailwindCSS.
- Desenvolvimento de algoritmos para verificação de vitória.

## Autor

Desenvolvido por Felipe de Lima Passarelli.
