# ⚡ NEXUS — AI Launcher

Dashboard de lançador de IAs com estética **glassmorphism + brutalismo suave**, aurora animada, grid bento e microinterações com física spring. 100% estático — abra `index.html` no navegador e pronto.

![NEXUS](nexus-preview.png)

## ✨ Features

| Área | Detalhe |
|---|---|
| **Catálogo** | 34 IAs pré-carregadas (ChatGPT, Claude, Gemini, Cursor, Midjourney…) com logos SVG inline |
| **Sidebar** | Navegação por 7 categorias + Favoritas, com **contadores ao vivo** e **sliding pill** que desliza entre itens ativos |
| **Dock sticky** | Barra permanente de favoritos no topo; chips clicáveis que lançam a IA |
| **Grid bento** | Cards assimétricos (`feature` 2×2, `wide` 2×1) com entrada escalonada (fade-up + delay progressivo) |
| **Command palette** | `Ctrl+K` estilo Raycast: busca fuzzy, highlight do termo, navegação por setas, ações do sistema |
| **CRUD completo** | Criar/editar/excluir via modal com scale-in elástico; tudo persistido em `localStorage` |
| **Filtros** | "Nunca usei" toggle + timestamp relativo de último uso ("há 2h", "há 3d") |
| **Densidade** | Compacto / Normal / Espaçoso (segmented control) |
| **Atalhos** | `Ctrl/⌘+K` buscar · `/` buscar · `N` nova IA · `D` ciclar densidade · `Esc` fechar · `Enter` abrir card |

## 🎭 Microinterações

- **Spotlight**: radial-gradient que segue o cursor dentro de cada card (`--mx/--my`)
- **Ripple** material design nascendo do ponto exato do clique
- **Hover**: card eleva `-6px`, borda acende violeta, logo rotaciona `-4deg` + escala `1.08`
- **Star pop**: favoritar dispara `scale(1.3) + rotate(20deg)` com spring
- **Action bar** "Acessar →" desliza de baixo no hover
- **Status Online** com pulse ring, toasts com bounce, badges de contagem com bump

## 🎨 Sistema visual

- Fundo `#0a0a0f` + aurora animada (4 blobs com blur 90px, blend screen)
- Grid overlay com máscara radial + noise texture (`feTurbulence`)
- Spring global: `cubic-bezier(0.34, 1.56, 0.64, 1)`
- Inter (UI) + JetBrains Mono (dados/badges); labels uppercase tracking-wide
- Sombras em camadas `sm/md/lg/glow`, scrollbar minimalista, `prefers-reduced-motion` respeitado

## ▶️ Rodar

```bash
# opção 1: abrir direto
open index.html          # macOS
xdg-open index.html      # Linux

# opção 2: servidor local
python3 -m http.server 8080
```

## 🧪 Testes

```bash
npm install    # puppeteer (dev)
node test-e2e.js
```

Coberto por E2E: render dos 34 cards, spotlight, Ctrl+K + busca fuzzy, favoritar→dock, CRUD create, densidade, filtro nunca-usei, sliding pill, ripple, registro de uso e persistência pós-reload.

## 📁 Arquivos

```
index.html   # estrutura (sidebar, dock, bento, palette, modal, toasts)
styles.css   # design system completo
app.js       # dados (34 IAs), estado, render e interações
test-e2e.js  # suite puppeteer
```
