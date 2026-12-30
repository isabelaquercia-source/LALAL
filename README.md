# LALAL
Livro Interativo Férias Filha

---

# 🌑 Hellscape Academy

Guia interativo completo para aprender **Massive Darkness 2: Hellscape** — o jogo de tabuleiro cooperativo de dungeon crawl para 1–6 jogadores.

Feito em React + TypeScript + Tailwind CSS (Vite), 100% front-end, sem backend.

## ✨ O que o app inclui

| Seção | Conteúdo |
|---|---|
| 🏠 Início | Visão geral, atalhos para o Guia e para a mesa, imagens dos componentes |
| 🧭 Guia passo a passo | 16 etapas com objetivo, ações na mesa, possibilidades, avisos, imagens e progresso salvo |
| 🎮 Mesa interativa | Masmorra de 9 zonas, 1–6 heróis, Modo Solo, Desafio Infernal, ações, combate, inimigos, níveis, Escuridão e Modo Mestre |
| 📜 A História | Lore em linha do tempo interativa e ilustrações do manual |
| 🧩 Componentes | Dados, tabuleiros, cartas, tesouros, inimigos e mapas em abas com figuras ampliáveis |
| 📋 Preparação | Checklist interativo de montagem em 10 passos, com progresso salvo no navegador |
| 🔄 Como Jogar | As 4 fases, as 5 ações, tabelas de EXP e walkthrough de uma rodada |
| 🎲 Combate & Simulador | Alcances, campo de visão, resolução de combate e simulador de dados |
| 🦸 Classes de Herói | As 6 classes com mecânica, preparação, dicas e imagem do componente de classe |
| 🌑 Regras Avançadas | Sombra/Luz, Chefes, Fogo/Gelo, marcadores especiais, Modo Solo, vitória e derrota |
| 🗺️ Missões | As 11 missões com objetivos, regras especiais, imagens e tracker de progresso |
| 🧠 Quiz | 20 perguntas com explicações, placar ao vivo e revisão final |
| 📖 Glossário | Referência rápida com busca instantânea |

## 🖼️ Imagens e diagramas

As figuras em `public/manual/` foram extraídas do PDF fornecido para este projeto. Cada uma tem texto alternativo, legenda, página de referência e visualização ampliada. Os diagramas SVG em `src/components/Diagrams.tsx` explicam rodada, alcances e anatomia das zonas sem depender de imagens externas.

## 🎮 Escopo do simulador de mesa

A mesa é uma ferramenta didática, não um motor completo do jogo. Ela cobre as principais decisões de uma rodada e permite editar terreno, marcadores e inimigos no Modo Mestre. Valores de Vida, o mapa de treino, algumas habilidades de classe e as distribuições de faces dos dados são simplificados. As cartas, talentos, exceções e objetivos específicos das missões físicas sempre prevalecem sobre a simulação.

## 🚀 Como rodar

```bash
npm install
npm run dev          # ambiente de desenvolvimento
npm run build        # verificação TypeScript + build de produção
npm run lint         # análise estática com oxlint
npm run preview      # servir o build localmente
npm run build:single # gera hellscape-academy.html autocontido
```

O arquivo `hellscape-academy.html` já está incluído na raiz. Ele embute CSS, JavaScript e as imagens em base64; basta baixar e abrir em um navegador moderno, sem servidor ou internet.

## 📚 Fonte do conteúdo

Conteúdo baseado no *Livro de Regras e Missões* de Massive Darkness 2: Hellscape (CMON), fornecido pelo usuário. Este é um projeto de fã para estudo — sempre consulte o manual oficial durante as partidas. Massive Darkness é marca da CMON.

## 🧪 Verificações realizadas

- `npm run build` — TypeScript estrito e Vite sem erros.
- `npm run lint` — 0 avisos e 0 erros.
- Testes diretos da lógica da mesa com rolagens controladas: configuração, PM, portas, diagonal, Dano de Reação, alvos, Servos/Líder, 💀, fases, nível obrigatório, Escuridão, objetivo Tutorial, Portador da Vida e Modo Mestre.
- `npm run build:single` — HTML único gerado e validado com `node --check` e resposta HTTP 200.

Em um projeto com suite de interface, os próximos testes seriam React Testing Library para os fluxos de clique, persistência de localStorage e larguras de 375, 390, 430, 768, 1024 e 1440 px.
