# LALAL
Livro Interativo Férias Filha

---

# 🌑 Hellscape Academy

Guia interativo completo para aprender **Massive Darkness 2: Hellscape** — o jogo de tabuleiro cooperativo de dungeon crawl para 1–6 jogadores.

Feito em React + TypeScript + Tailwind CSS (Vite), 100% front-end, sem backend.

## ✨ O que o app inclui

| Seção | Conteúdo |
|---|---|
| 🏠 Início | Visão geral do jogo e trilha de aprendizado sugerida |
| 📜 A História | Lore em linha do tempo interativa: a Companhia dos Portadores da Luz, a conjunção dos reinos e o retorno da Escuridão |
| 🧩 Componentes | Dados (5 tipos), tabuleiro de herói, cartas, Bolsa de Tesouros, inimigos e mapas — em abas |
| 📋 Preparação | Checklist interativo de montagem em 10 passos, com progresso salvo no navegador (localStorage) |
| 🔄 Como Jogar | As 4 fases da rodada, as 5 ações do herói, tabela de EXP e walkthrough interativo de uma rodada completa |
| 🎲 Combate & Simulador | Tipos de ataque, resolução de combate passo a passo e **simulador de dados** com cálculo de dano em tempo real |
| 🦸 Classes de Herói | As 6 classes (Mago, Paladino, Berserker, Ladino, Xamã, Patrulheiro) com preparação, mecânica e dicas |
| 🌑 Regras Avançadas | Sombra/Luz, Chefes, Fogo/Gelo, marcadores especiais, Modo Solo, Desafio Infernal, vitória e derrota |
| 🗺️ Missões | As 11 missões da campanha com objetivos, regras especiais e **tracker de progresso** (localStorage) |
| 🧠 Quiz | 20 perguntas com explicações, placar ao vivo e revisão final das respostas |
| 📖 Glossário | Referência rápida com busca instantânea de todos os termos do jogo |

## 🚀 Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção (tsc + vite)
npm run preview  # servir o build localmente
```

## 📚 Fonte do conteúdo

Conteúdo baseado no *Livro de Regras e Missões* de Massive Darkness 2: Hellscape (CMON).
Este é um projeto de fã para estudo — sempre consulte o manual oficial durante as partidas.
Massive Darkness é marca da CMON.

## 🧪 Testes

Projeto validado com `tsc -b` (TypeScript estrito) e `vite build`. Em um projeto completo, seriam adicionados:
- Testes unitários do simulador de dados (distribuição de faces, cálculo de dano líquido, limites de dados por cor);
- Testes de componente com React Testing Library (fluxo do quiz, checklist de preparação, tracker de missões);
- Testes de persistência do localStorage.
