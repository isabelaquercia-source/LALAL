/* ═══════════════════════════════════════════════════════════
   NEXUS · AI LAUNCHER — app.js
   34 IAs · favoritos · CRUD · command palette · ripple/spotlight
   ═══════════════════════════════════════════════════════════ */
"use strict";

/* ─────────────── LOGOS SVG (estilizados, mono-color via currentColor) ─────────────── */
const S = (inner, vb = "0 0 24 24") => `<svg viewBox="${vb}" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

const LOGOS = {
  openai:   S(`<path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.05 6.05 0 0 0 5.77-4.206 5.99 5.99 0 0 0 4-2.9 6.05 6.05 0 0 0-.749-7.07zM13.26 22.44a4.49 4.49 0 0 1-2.875-1.038c.13-.075.357-.2.425-.25a1.2 1.2 0 0 0 .5-.475 1.1 1.1 0 0 0 .15-.65v-.025a4.5 4.5 0 0 1 1.9 3.438zm2.4-1.563a1.1 1.1 0 0 0-.15-.625 4.5 4.5 0 0 0-5.9-.65 1.2 1.2 0 0 0-.4.5l-.025.013a4.47 4.47 0 0 1 6.5.762zm6.1-6.037a4.5 4.5 0 0 1-2.875 2.112 1.1 1.1 0 0 0-.325-.575 1.2 1.2 0 0 0-.2-.15l-.025-.012a4.5 4.5 0 0 0 1.7-6.4 1.2 1.2 0 0 0-.575-.325h-.037a4.49 4.49 0 0 1 2.362 5.35zM17.5 5a1.1 1.1 0 0 0 .025.662 4.5 4.5 0 0 0 1.725 6.175v.075a1.1 1.1 0 0 0 .4.475c.062.05.125.1.2.137A4.49 4.49 0 0 0 17.5 5zm-5.05 13.788a1.2 1.2 0 0 0 .7-.125l.025-.025a1.1 1.1 0 0 0 .275-.187 4.47 4.47 0 0 1 1.475-7.626 1.2 1.2 0 0 0-.075-.525 1.1 1.1 0 0 0-.15-.325l-.013-.025a4.5 4.5 0 0 0-8.1 3 1.1 1.1 0 0 0 .4.475l.025.013a4.47 4.47 0 0 1 5.438 4.9zm-.2-7.363a5.98 5.98 0 0 0-1.3 1.912 6.05 6.05 0 0 0 .788 6.825 5.98 5.98 0 0 0 1.912-1.3 6.05 6.05 0 0 0-.788-6.825zm7.7-2.95a1.1 1.1 0 0 0-.575.15 4.47 4.47 0 0 1-6.75-2.5 1.2 1.2 0 0 0-.375-.5 1.1 1.1 0 0 0-.325-.15l-.025-.025a4.5 4.5 0 0 0 1.1 8.675 1.2 1.2 0 0 0 .5-.112h.013a4.47 4.47 0 0 1 5.35-4.988zM8.3 19.075a1.1 1.1 0 0 0-.025-.675 4.5 4.5 0 0 0-1.7-6.175l-.025-.062a1.1 1.1 0 0 0-.4-.475c-.063-.05-.138-.088-.2-.125l-.025-.025a4.5 4.5 0 0 0 2.375 7.537zm5.075-14.6a1.2 1.2 0 0 0-.713.125l-.025.025a1.1 1.1 0 0 0-.262.187 4.47 4.47 0 0 1-1.475 7.626 1.2 1.2 0 0 0 .075.525 1.1 1.1 0 0 0 .15.338l.012.024a4.5 4.5 0 0 0 8.113-3 1.1 1.1 0 0 0-.4-.487l-.025-.013a4.47 4.47 0 0 1-5.45-4.9z" fill="currentColor"/>`),
  anthropic:S(`<path d="M13.6 2h3.1l4.5 7.6-4.5 7.6h-3.1L17.7 9.6 13.6 2z" fill="currentColor"/><path d="M7.3 2H10.4l8.7 15.2h-3.1L7.3 2z" fill="currentColor" opacity=".85"/><path d="M3.3 12.6l1.6-2.7 4.3 7.5v2.6H6.8l-3.5-7.4z" fill="currentColor" opacity=".7"/><path d="M2.5 14.9l1.6-2.7 4.3 7.5H6.1L2.5 14.9z" fill="currentColor" opacity=".55"/>`),
  gemini:   S(`<path d="M12 0c.7 6.5 4.8 11.3 12 12-7.2.7-11.3 5.5-12 12-.7-6.5-4.8-11.3-12-12C7.2 11.3 11.3 6.5 12 0z" fill="currentColor"/>`),
  xai:      S(`<path d="M3 3l7.5 9L3 21h3.4L12 14.6 17.6 21H21l-7.5-9L21 3h-3.4L12 9.4 6.4 3H3z" fill="currentColor"/>`),
  deepseek: S(`<path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8h-3.2c0-2.6-2.2-4.8-4.8-4.8S7.2 9.4 7.2 12s2.2 4.8 4.8 4.8c1.5 0 2.8-.7 3.7-1.8l2.5 2A7.9 7.9 0 0 1 12 20c-4.4 0-8-3.6-8-8z" fill="currentColor"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/>`),
  mistral:  S(`<path d="M2 6h4v12H2V6zm5 0h3v12H7V6zm4-3h4v15h-4V3zm5 3h3v12h-3V6zm4 0h4v12h-4V6z" fill="currentColor"/>`),
  llama:    S(`<path d="M5 20c0-6 2-11 5-14 1-1 2-1 2 .5 0 2-1 4-1 6.5 0 1.5 1 1 2.5-.5C16 10 18 8 19 8c1.5 0 1.5 2 0 4.5-1.5 2.5-2 4-2 7.5h-3c0-2 .3-3.5 1-5-1.5 1.5-3.5 3-5 3-1 0-1.5-.5-1.5-2 0-1 .3-2 .8-3.2C6.7 14.5 6.3 17 6.3 20H5z" fill="currentColor"/>`),
  cohere:   S(`<circle cx="9" cy="12" r="6.5" stroke="currentColor" stroke-width="2.6" fill="none"/><circle cx="15" cy="12" r="6.5" stroke="currentColor" stroke-width="2.6" fill="none" opacity=".6"/>`),
  perplexity:S(`<path d="M12 3l4 6.5-4 6.5-4-6.5L12 3z" fill="currentColor" opacity=".8"/><path d="M4 10l4 6.5L4 23l-4-6.5L4 10z" fill="currentColor" opacity=".55"/><path d="M20 10l4 6.5-4 6.5-4-6.5 4-6.5z" fill="currentColor" opacity=".55"/><path d="M12 3v17" stroke="currentColor" stroke-width="1.4" opacity=".4"/>`),
  groq:     S(`<path d="M15.5 3C19 3 21.5 6 21.5 10c0 3-1.5 5.5-4 6.8L22 21l-2.2 1.4-4.3-4.2c-.6.1-1.3.2-2 .2-5 0-8.5-3.5-8.5-8.4S8.5 3 13.5 3c.7 0 1.4 0 2 .3v-.3z" fill="currentColor"/><path d="M13.5 6.5c-3 0-5.5 2.2-5.5 5.5s2.2 5.4 5.5 5.4c1 0 2-.3 2.8-.8l-2-2c-.3.1-.5.1-.8.1-1.4 0-2.5-1.1-2.5-2.7s1.1-2.7 2.5-2.7c1.2 0 2.1.8 2.4 2l2.2 1.9c.2-.5.3-1.1.3-1.7 0-2.8-2.3-5-4.9-5z" fill="#0a0a0f"/>`),
  claude:   S(`<path d="M14.6 4.5h3.2l3.7 15h-3.1l-.7-3.1h-3.7l-.7 3.1h-3l4.3-15z" fill="currentColor"/><path d="M6.5 8.5l2.8-.9L12 19.5H9.2l-.6-2.6H6l-1.8 2.6H1.5L6.5 8.5z" fill="currentColor" opacity=".7"/>`),
  midjourney:S(`<path d="M3 3h5v5H3V3zm0 7h5v4H3v-4zm0 6h5v5H3v-5zm7-13h4v5h-4V3zm0 7h4v4h-4v-4zm0 6h4v5h-4v-5zm6-13h5v5h-5V3zm0 7h5v4h-5v-4zm0 6h5v5h-5v-5z" fill="currentColor" opacity=".9"/>`),
  dalle:    S(`<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M7 15c2-5 4-7 5-7s1 2 0 4c2-1 4-3 5-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`),
  runway:   S(`<path d="M4 18l4-12h3l-4 12H4zm6 0l4-12h3l-4 12h-3zm6 0l4-12h0v12h-4z" fill="currentColor"/><circle cx="19" cy="7" r="2" fill="currentColor"/>`),
  sora:     S(`<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M8 12c1.5-3 3.5-4 4.5-2.5S11 14 12.5 15.5 16 14 16.5 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`),
  suno:     S(`<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" stroke="currentColor" stroke-width="1.4" opacity=".7"/>`),
  elevenlabs:S(`<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`),
  heygen:   S(`<circle cx="12" cy="9" r="4" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M4.5 20c1.5-3.5 4.5-5 7.5-5s6 1.5 7.5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>`),
  synthesia:S(`<path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 8l3.5 2v4L12 16l-3.5-2v-4L12 8z" fill="currentColor"/>`),
  github:   S(`<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2z" fill="currentColor"/>`),
  copilot:  S(`<path d="M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-2.5L12 20.5 10.5 17H8a4 4 0 0 1-4-4V8z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="9.5" cy="10.5" r="1.4" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1.4" fill="currentColor"/>`),
  cursor:   S(`<path d="M4 3l14 10-6 .8 3.4 6.4-2.6 1.4L9.4 15 6 19V3z" fill="currentColor"/>`),
  replit:   S(`<path d="M6 4h4v7H6V4zm8 0h4v4h-4V4zM6 13h4v7H6v-7zm8 0h4v7h-4v-7z" fill="currentColor"/><path d="M14 8h4v2h-4V8z" fill="currentColor" opacity=".6"/>`),
  codeium:  S(`<path d="M9 4L4 12l5 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M15 4l5 8-5 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".65"/>`),
  stackblitz:S(`<path d="M13 2L5 13h5l-1 9 9-12h-5l1-8z" fill="currentColor"/>`),
  huggingface:S(`<circle cx="12" cy="12" r="9.2" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="8.6" cy="10" r="1.3" fill="currentColor"/><circle cx="15.4" cy="10" r="1.3" fill="currentColor"/><path d="M7.5 14.5c1.3 1.6 3 2.4 4.5 2.4s3.2-.8 4.5-2.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M4 6c1-1.5 2-2 2-2M20 6c-1-1.5-2-2-2-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`),
  notion:   S(`<path d="M5 3h11l3 3v15H8l-3-3V3z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9 7.5v9M9 7.5l6 9v-9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`),
  opus:     S(`<rect x="3" y="5" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="5" width="8" height="8" rx="2" fill="currentColor" opacity=".6"/><rect x="3" y="15" width="8" height="4" rx="2" fill="currentColor" opacity=".6"/><rect x="13" y="15" width="8" height="4" rx="2" fill="currentColor"/>`),
  canva:    S(`<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M15.5 9.5a4 4 0 1 0 0 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>`),
  figma:    S(`<path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5zM12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2zM12 8.5h3.5a3.25 3.25 0 1 1 0 6.5H12V8.5zM8.5 8.5H12v6.5H8.5a3.25 3.25 0 1 1 0-6.5zM8.5 15H12v3.5a3.25 3.25 0 1 1-3.5-3.5z" fill="currentColor"/>`),
  gamma:    S(`<path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7l4.5 2.5v5L12 17l-4.5-2.5v-5L12 7z" fill="currentColor" opacity=".75"/>`),
  grammarly:S(`<path d="M12 3c-3 3-5 5.5-5 8.5C7 15.5 9 18 12 21c3-3 5-5.5 5-9.5 0-3-2-5.5-5-8.5z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 8v8M9 11h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`),
  descript: S(`<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><path d="M10 8.5v7l6-3.5-6-3.5z" fill="currentColor"/>`),
  otter:    S(`<ellipse cx="12" cy="13" rx="7" ry="6" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="9.5" cy="11.5" r="1.1" fill="currentColor"/><circle cx="14.5" cy="11.5" r="1.1" fill="currentColor"/><path d="M10 15.5c1.2.8 2.8.8 4 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7 7c1-2 3-3 5-3s4 1 5 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`),
  fireflies:S(`<circle cx="8" cy="9" r="3" fill="currentColor"/><circle cx="15.5" cy="13" r="2.4" fill="currentColor" opacity=".7"/><circle cx="10" cy="17" r="1.8" fill="currentColor" opacity=".5"/><path d="M8 6V3M17.5 11l2.5-1.5M10 19l-1 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`),
  zapier:   S(`<path d="M13.5 2L5 13.5h5L9 22l8.5-11.5h-5L13.5 2z" fill="currentColor"/>`),
  make:     S(`<circle cx="12" cy="12" r="3.2" fill="currentColor"/><circle cx="12" cy="4.5" r="2" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="12" cy="19.5" r="2" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="5.5" cy="8" r="2" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="18.5" cy="16" r="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 6.5v2.3M12 15.2v2.3M7.2 9.2l2 1.2M14.8 13.6l2 1.2" stroke="currentColor" stroke-width="1.4"/>`),
  n8n:      S(`<circle cx="6" cy="12" r="2.6" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="18" cy="7" r="2.6" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="18" cy="17" r="2.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8.4 11l7.2-3.2M8.4 13l7.2 3.2" stroke="currentColor" stroke-width="1.6"/>`),
};

/* ─────────────── CATEGORIAS ─────────────── */
const CATS = {
  chat:      { label: "Chat & LLMs",     icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg>` },
  image:     { label: "Imagem & Vídeo",  icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 4.5-4.5L13 16l3-3 3.5 3.5"/></svg>` },
  audio:     { label: "Áudio & Voz",     icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/></svg>` },
  code:      { label: "Código",          icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 6-5 6 5 6M16 6l5 6-5 6"/></svg>` },
  prod:      { label: "Produtividade",   icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>` },
  data:      { label: "Dados & Dev",     icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/></svg>` },
  design:    { label: "Design",          icon: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/></svg>` },
};

/* ─────────────── 34 IAs PRÉ-CARREGADAS ─────────────── */
const SEED = [
  { id:"openai",      name:"ChatGPT",        logo:"openai",     color:"#10a37f", cat:"chat",   url:"https://chat.openai.com",       desc:"O assistente conversacional da OpenAI com GPT-4o e ferramentas.", size:"feature" },
  { id:"claude",      name:"Claude",         logo:"anthropic",  color:"#d97757", cat:"chat",   url:"https://claude.ai",             desc:"IA da Anthropic forte em raciocínio longo, código e escrita.", size:"wide" },
  { id:"gemini",      name:"Gemini",         logo:"gemini",     color:"#4285f4", cat:"chat",   url:"https://gemini.google.com",     desc:"Multimodal do Google com integração ao Workspace." },
  { id:"deepseek",    name:"DeepSeek",       logo:"deepseek",   color:"#4d6bfe", cat:"chat",   url:"https://chat.deepseek.com",     desc:"Modelos abertos chineses com custo agressivo." },
  { id:"mistral",     name:"Le Chat",        logo:"mistral",    color:"#ff7000", cat:"chat",   url:"https://chat.mistral.ai",       desc:"Chat da Mistral AI, rápido e europeu." },
  { id:"llama",       name:"Meta AI",        logo:"llama",      color:"#0064e0", cat:"chat",   url:"https://meta.ai",               desc:"Assistente baseado em Llama nos apps da Meta." },
  { id:"copilot",     name:"Copilot",        logo:"copilot",    color:"#8b5cf6", cat:"chat",   url:"https://copilot.microsoft.com", desc:"Companheiro de IA da Microsoft no Edge, Office e Windows." },
  { id:"perplexity",  name:"Perplexity",     logo:"perplexity", color:"#20b8cd", cat:"chat",   url:"https://perplexity.ai",         desc:"Busca com respostas citadas e navegação profunda." },
  { id:"poe",         name:"Poe",            logo:"notion",     color:"#ff55bb", cat:"chat",   url:"https://poe.com",               desc:"Agregador de dezenas de modelos num só lugar." },
  { id:"dalle",       name:"DALL·E",         logo:"dalle",      color:"#10a37f", cat:"image",  url:"https://openai.com/dall-e-3",   desc:"Geração de imagens por linguagem natural da OpenAI." },
  { id:"midjourney",  name:"Midjourney",     logo:"midjourney", color:"#c7d4ec", cat:"image",  url:"https://midjourney.com",        desc:"Estética artística líder em geração de imagens." },
  { id:"runway",      name:"Runway",         logo:"runway",     color:"#a78bfa", cat:"image",  url:"https://runwayml.com",          desc:"Vídeo generativo Gen-3 e suíte criativa para estúdios." },
  { id:"sora",        name:"Sora",           logo:"sora",       color:"#e5e7eb", cat:"image",  url:"https://sora.com",              desc:"Vídeos realistas de até minuto a partir de texto." },
  { id:"heygen",      name:"HeyGen",         logo:"heygen",     color:"#22d3ee", cat:"image",  url:"https://heygen.com",            desc:"Avatares falantes e tradução de vídeos com lip-sync." },
  { id:"synthesia",   name:"Synthesia",      logo:"synthesia",  color:"#0f6fff", cat:"image",  url:"https://synthesia.io",          desc:"Vídeos corporativos com avatares em 140 idiomas." },
  { id:"elevenlabs",  name:"ElevenLabs",     logo:"elevenlabs", color:"#ffffff", cat:"audio",  url:"https://elevenlabs.io",         desc:"Voz sintética ultrarrealista, clonagem e dublagem." },
  { id:"suno",        name:"Suno",           logo:"suno",       color:"#f472b6", cat:"audio",  url:"https://suno.com",              desc:"Música completa — letra, melodia e mix — via prompt." },
  { id:"cursor",      name:"Cursor",         logo:"cursor",     color:"#6ee7b7", cat:"code",   url:"https://cursor.com",            desc:"Editor de código com tab preditivo e agentes." },
  { id:"replit",      name:"Replit Agent",   logo:"replit",     color:"#f26207", cat:"code",   url:"https://replit.com",            desc:"Do prompt à app deployado, tudo no navegador." },
  { id:"windsurf",    name:"Windsurf",       logo:"codeium",    color:"#38bdf8", cat:"code",   url:"https://codeium.com/windsurf",  desc:"IDE agêntica da Codeium com fluxo Cascade." },
  { id:"bolt",        name:"Bolt.new",       logo:"stackblitz", color:"#ffd633", cat:"code",   url:"https://bolt.new",              desc:"Gera e roda apps full-stack no navegador via StackBlitz." },
  { id:"notion",      name:"Notion AI",      logo:"notion",     color:"#e5e5e5", cat:"prod",   url:"https://notion.so/product/ai",  desc:"Escrita, resumo e Q&A dentro do workspace Notion." },
  { id:"otter",       name:"Otter.ai",       logo:"otter",      color:"#3b82f6", cat:"prod",   url:"https://otter.ai",              desc:"Transcrição e resumo de reuniões em tempo real." },
  { id:"fireflies",   name:"Fireflies",      logo:"fireflies",  color:"#7dd3fc", cat:"prod",   url:"https://fireflies.ai",          desc:"Notas de calls, análise de conversas e CRM enriquecido." },
  { id:"gamma",       name:"Gamma",          logo:"gamma",      color:"#8b5cf6", cat:"prod",   url:"https://gamma.app",             desc:"Decks, docs e sites gerados automaticamente." },
  { id:"huggingface", name:"Hugging Face",   logo:"huggingface",color:"#ffb732", cat:"data",   url:"https://huggingface.co",        desc:"Hub de modelos, datasets e Spaces open-source." },
  { id:"cohere",      name:"Cohere",         logo:"cohere",     color:"#f7846e", cat:"data",   url:"https://cohere.com",            desc:"LLMs empresariais, embeddings e reranking." },
  { id:"groq",        name:"Groq",           logo:"groq",       color:"#f4511e", cat:"data",   url:"https://groq.com",              desc:"Inferência LPU absurdamente rápida e barata." },
  { id:"zapier",      name:"Zapier AI",      logo:"zapier",     color:"#ff4f00", cat:"data",   url:"https://zapier.com/ai",         desc:"Automatize 7000+ apps com agentes de IA." },
  { id:"make",        name:"Make",           logo:"make",       color:"#f4d03f", cat:"data",   url:"https://make.com",              desc:"Orquestração visual de cenários com módulos de IA." },
  { id:"n8n",         name:"n8n",            logo:"n8n",        color:"#ea4b71", cat:"data",   url:"https://n8n.io",                desc:"Workflows self-hosted com nós de IA e código." },
  { id:"canva",       name:"Canva Magic",    logo:"canva",      color:"#00c4cc", cat:"design", url:"https://canva.com",             desc:"Suíte mágica de design com geração de mídia." },
  { id:"figma",       name:"Figma AI",       logo:"figma",      color:"#a78bfa", cat:"design", url:"https://figma.com",             desc:"Naming automático, busca visual e First Draft." },
  { id:"opus",        name:"Opus Clip",      logo:"opus",       color:"#22d3ee", cat:"design", url:"https://opus.pro",              desc:"Transforma vídeos longos em virais curtos." },
];
// 34 IAs pré-carregadas
const SEED_34 = SEED;

/* ─────────────── ESTADO / PERSISTÊNCIA ─────────────── */
const LS_KEY = "nexus_ai_launcher_v1";
let state = {
  items: [],
  favs: [],
  used: {},          // id -> timestamp
  category: "all",
  density: "normal",
  filterUnused: false,
};

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      state = { ...state, ...saved };
      // garante que seeds novas existam sem duplicar
      const ids = new Set(state.items.map(i => i.id));
      SEED_34.forEach(s => { if (!ids.has(s.id)) state.items.push(s); });
      return;
    }
  } catch (e) { console.warn("load falhou", e); }
  state.items = SEED_34.map(s => ({ ...s }));
  state.favs = ["openai", "claude", "cursor"];
  save();
}
function save() { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
const byId = id => state.items.find(i => i.id === id);

/* ─────────────── HELPERS ─────────────── */
const $ = sel => document.querySelector(sel);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

function logoSvg(item) {
  const base = LOGOS[item.logo] || LOGOS.gemini;
  return base;
}
function timeAgo(ts) {
  if (!ts) return "nunca";
  const d = Date.now() - ts;
  const m = Math.floor(d / 6e4);
  if (m < 1) return "agora";
  if (m < 60) return `há ${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `há ${h}h`;
  const days = Math.floor(h / 24);
  if (days < 30) return `há ${days}d`;
  return new Date(ts).toLocaleDateString("pt-BR");
}
function safeHost(u) { try { return new URL(u).hostname; } catch { return u.replace(/^https?:\/\//,"").split("/")[0]; } }
function escapeHtml(s) { return String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c])); }

/* ─────────────── RIPPLE GLOBAL ─────────────── */
document.addEventListener("pointerdown", e => {
  const host = e.target.closest(".card, .btn, .dock-chip, .palette-item");
  if (!host) return;
  const r = host.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 1.2;
  const rip = el("span", "ripple");
  rip.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size/2}px;top:${e.clientY - r.top - size/2}px;`;
  host.appendChild(rip);
  setTimeout(() => rip.remove(), 700);
});

/* ─────────────── TOASTS ─────────────── */
function toast(msg, kind = "ok", icon) {
  const t = el("div", `toast ${kind}`);
  const icons = { ok: "✓", info: "⚡", warn: "★" };
  t.innerHTML = `<span class="t-icon">${icon || icons[kind]}</span><span>${escapeHtml(msg)}</span><span class="t-time">${new Date().toLocaleTimeString("pt-BR", {hour:"2-digit",minute:"2-digit"})}</span>`;
  $("#toastStack").appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 350); }, 2600);
}

/* ─────────────── SIDEBAR NAV + SLIDING PILL ─────────────── */
function buildNav() {
  const nav = $("#navCategories");
  const entries = [["all", "Todas as IAs", `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="11" width="7" height="10" rx="2"/><rect x="3" y="15" width="7" height="6" rx="2"/></svg>`],
    ["fav", "Favoritas", `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.1L12 17.1 6.4 20l1.2-6.1L3 9.6l6.3-.8L12 3z"/></svg>`]];
  nav.querySelectorAll(".nav-item").forEach(n => n.remove());
  entries.forEach(([key, label, icon]) => {
    const b = el("button", "nav-item" + (state.category === key ? " active" : ""));
    b.dataset.cat = key;
    b.innerHTML = `${icon}<span>${label}</span><span class="nav-count" data-count="${key}">0</span>`;
    nav.appendChild(b);
  });
  Object.entries(CATS).forEach(([key, c]) => {
    const b = el("button", "nav-item" + (state.category === key ? " active" : ""));
    b.dataset.cat = key;
    b.innerHTML = `${c.icon}<span>${c.label}</span><span class="nav-count" data-count="${key}">0</span>`;
    nav.appendChild(b);
  });
  updateCounts();
  movePill();
}
function movePill() {
  const pill = $("#slidingPill");
  const active = $("#navCategories .nav-item.active");
  if (!active) { pill.style.opacity = 0; return; }
  pill.style.opacity = 1;
  pill.style.transform = `translateY(${active.offsetTop}px)`;
  pill.style.height = active.offsetHeight + "px";
}
function updateCounts() {
  const counts = { all: state.items.length, fav: state.favs.length };
  for (const k of Object.keys(CATS)) counts[k] = state.items.filter(i => i.cat === k).length;
  document.querySelectorAll(".nav-count").forEach(c => {
    const v = counts[c.dataset.count] ?? 0;
    if (c.textContent !== String(v)) {
      c.textContent = v;
      c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    }
  });
  $("#statTotal").textContent = state.items.length;
  $("#statFavs").textContent = state.favs.length;
  $("#statUsed").textContent = Object.keys(state.used).length;
}
$("#navCategories").addEventListener("click", e => {
  const item = e.target.closest(".nav-item");
  if (!item) return;
  state.category = item.dataset.cat;
  document.querySelectorAll(".nav-item").forEach(n => n.classList.toggle("active", n === item));
  movePill();
  renderGrid();
  save();
});

/* ─────────────── FILTRO / DENSIDADE ─────────────── */
$("#filterUnused").addEventListener("change", e => {
  state.filterUnused = e.target.checked;
  renderGrid();
  save();
});
$("#densitySeg").addEventListener("click", e => {
  const b = e.target.closest("button[data-density]");
  if (!b) return;
  state.density = b.dataset.density;
  document.querySelectorAll("#densitySeg button").forEach(x => x.classList.toggle("active", x === b));
  $("#bentoGrid").dataset.density = state.density;
  save();
  toast(`densidade: ${b.title.toLowerCase()}`, "info");
});

/* ─────────────── RENDER DO GRID BENTO ─────────────── */
function visibleItems() {
  let list = state.items;
  if (state.category === "fav") list = list.filter(i => state.favs.includes(i.id));
  else if (state.category !== "all") list = list.filter(i => i.cat === state.category);
  if (state.filterUnused) list = list.filter(i => !state.used[i.id]);
  return list;
}
function cardEl(item, idx) {
  const isFav = state.favs.includes(item.id);
  const never = !state.used[item.id];
  const card = el("article", `card${item.size === "feature" && idx < 6 ? " card--feature" : item.size === "wide" && idx < 10 ? " card--wide" : ""}`);
  card.style.setProperty("--i", idx);
  card.style.setProperty("--accent", item.color);
  card.dataset.id = item.id;
  card.tabIndex = 0;
  card.innerHTML = `
    ${never ? `<span class="badge-new mono">NOVA P/ VOCÊ</span>` : ""}
    <button class="star-btn ${isFav ? "faved" : ""}" title="Favoritar" aria-label="favoritar">
      <svg viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.1L12 17.1 6.4 20l1.2-6.1L3 9.6l6.3-.8L12 3z"/></svg>
    </button>
    <button class="edit-btn" title="Editar" aria-label="editar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    </button>
    <div class="card-top">
      <div class="logo" style="color:${item.color}">${logoSvg(item)}</div>
      <div class="card-heads">
        <div class="card-name">${escapeHtml(item.name)}</div>
        <span class="card-cat">${CATS[item.cat]?.label || item.cat}</span>
      </div>
    </div>
    <p class="card-desc">${escapeHtml(item.desc || "")}</p>
    <div class="card-meta">
      <span class="status-online"><span class="dot"></span>Online</span>
      <span class="spacer"></span>
      <span>${never ? "nunca usada" : "último uso " + timeAgo(state.used[item.id])}</span>
    </div>
    <div class="action-bar"><span>Acessar →</span><span class="ab-hint">${escapeHtml(safeHost(item.url))}</span></div>
  `;
  // spotlight segue cursor
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  card.addEventListener("click", e => {
    if (e.target.closest(".star-btn")) return toggleFav(item.id, card);
    if (e.target.closest(".edit-btn")) return openModal(item.id);
    launch(item.id);
  });
  card.addEventListener("keydown", e => { if (e.key === "Enter") launch(item.id); });
  return card;
}
function renderGrid() {
  const grid = $("#bentoGrid");
  grid.dataset.density = state.density;
  grid.innerHTML = "";
  const list = visibleItems();
  list.forEach((item, i) => grid.appendChild(cardEl(item, i)));
  $("#emptyState").classList.toggle("hidden", list.length > 0);
  const titles = { all: "Todas as IAs", fav: "Favoritas" };
  $("#pageTitle").textContent = titles[state.category] || CATS[state.category]?.label || "IAs";
  $("#countBadge").textContent = `${list.length} ferramenta${list.length === 1 ? "" : "s"}`;
}

/* ─────────────── LAUNCH + FAV ─────────────── */
function launch(id) {
  const item = byId(id);
  if (!item) return;
  state.used[id] = Date.now();
  save();
  window.open(item.url, "_blank", "noopener");
  toast(`Abrindo ${item.name}…`, "info");
  renderGrid();
  updateCounts();
}
function toggleFav(id, card) {
  const i = state.favs.indexOf(id);
  const item = byId(id);
  if (i >= 0) { state.favs.splice(i, 1); toast(`${item.name} removida do dock`, "warn", "☆"); }
  else { state.favs.push(id); toast(`${item.name} fixada no dock ★`, "warn"); }
  save();
  const star = card?.querySelector(".star-btn");
  if (star) {
    const on = state.favs.includes(id);
    star.classList.toggle("faved", on);
    star.querySelector("svg").setAttribute("fill", on ? "currentColor" : "none");
    star.classList.remove("pop"); void star.offsetWidth; star.classList.add("pop");
  }
  renderDock(); updateCounts();
  if (state.category === "fav") renderGrid();
}

/* ─────────────── DOCK ─────────────── */
function renderDock() {
  const box = $("#dockItems");
  box.innerHTML = "";
  const favs = state.favs.map(byId).filter(Boolean);
  $("#dockEmpty").classList.toggle("hidden", favs.length > 0);
  favs.forEach(item => {
    const chip = el("button", "dock-chip");
    chip.innerHTML = `<span class="chip-logo" style="color:${item.color};background:${item.color}22">${logoSvg(item)}</span>${escapeHtml(item.name)}`;
    chip.querySelector(".chip-logo svg").style.cssText = "width:13px;height:13px";
    chip.addEventListener("click", () => launch(item.id));
    box.appendChild(chip);
  });
}

/* ─────────────── COMMAND PALETTE ─────────────── */
let palIdx = 0, palResults = [];
function openPalette() {
  $("#paletteBackdrop").classList.remove("hidden");
  $("#paletteInput").value = "";
  palIdx = 0;
  renderPalette("");
  setTimeout(() => $("#paletteInput").focus(), 30);
}
function closePalette() { $("#paletteBackdrop").classList.add("hidden"); }
function fuzzy(q, text) {
  q = q.toLowerCase(); text = text.toLowerCase();
  if (!q) return true;
  let i = 0;
  for (const ch of text) if (ch === q[i]) i++;
  return i === q.length;
}
function highlight(text, q) {
  if (!q) return escapeHtml(text);
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return escapeHtml(text);
  return escapeHtml(text.slice(0, i)) + "<mark>" + escapeHtml(text.slice(i, i + q.length)) + "</mark>" + escapeHtml(text.slice(i + q.length));
}
function renderPalette(q) {
  const list = $("#paletteList");
  list.innerHTML = "";
  const actions = [
    { type: "ação", name: "Adicionar nova IA", run: () => { closePalette(); openModal(); } },
    { type: "ação", name: "Alternar densidade", run: () => { closePalette(); cycleDensity(); } },
    { type: "ação", name: "Filtrar nunca usei", run: () => { closePalette(); $("#filterUnused").checked = !state.filterUnused; $("#filterUnused").dispatchEvent(new Event("change")); } },
  ].filter(a => fuzzy(q, a.name));
  const items = state.items.filter(i => fuzzy(q, i.name + " " + (i.desc || "")));
  palResults = [...items.map(i => ({ kind: "ai", item: i })), ...actions.map(a => ({ kind: "act", act: a }))].slice(0, 12);
  palResults.forEach((r, idx) => {
    let node;
    if (r.kind === "ai") {
      const i = r.item;
      node = el("div", "palette-item" + (idx === palIdx ? " selected" : ""));
      node.innerHTML = `<span class="p-logo" style="color:${i.color}">${logoSvg(i)}</span>
        <span><div class="p-name">${highlight(i.name, q)}</div><div class="p-desc">${escapeHtml((i.desc||"").slice(0,52))}</div></span>
        <span class="p-type">${state.favs.includes(i.id) ? "★ " : ""}${timeAgo(state.used[i.id])}</span>`;
      node.addEventListener("click", () => { closePalette(); launch(i.id); });
    } else {
      node = el("div", "palette-item" + (idx === palIdx ? " selected" : ""));
      node.innerHTML = `<span class="p-logo">⌘</span><span><div class="p-name">${highlight(r.act.name, q)}</div></span><span class="p-type">ação</span>`;
      node.addEventListener("click", r.act.run);
    }
    list.appendChild(node);
  });
}
function palMove(dir) {
  if (!palResults.length) return;
  palIdx = (palIdx + dir + palResults.length) % palResults.length;
  document.querySelectorAll(".palette-item").forEach((n, i) => n.classList.toggle("selected", i === palIdx));
  document.querySelectorAll(".palette-item")[palIdx]?.scrollIntoView({ block: "nearest" });
}
$("#paletteInput").addEventListener("input", e => { palIdx = 0; renderPalette(e.target.value); });
$("#paletteInput").addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); palMove(1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); palMove(-1); }
  else if (e.key === "Enter") { e.preventDefault(); palResults[palIdx]?.kind === "ai" ? (closePalette(), launch(palResults[palIdx].item.id)) : palResults[palIdx]?.act.run(); }
  else if (e.key === "Escape") closePalette();
});
$("#paletteBackdrop").addEventListener("click", e => { if (e.target === e.currentTarget) closePalette(); });
$("#searchTrigger").addEventListener("click", openPalette);
function cycleDensity() {
  const order = ["compact", "normal", "spacious"];
  const next = order[(order.indexOf(state.density) + 1) % 3];
  document.querySelector(`#densitySeg button[data-density="${next}"]`)?.click();
}

/* ─────────────── MODAL CRUD ─────────────── */
function fillCatSelect() {
  const sel = $("#fCat");
  sel.innerHTML = Object.entries(CATS).map(([k, c]) => `<option value="${k}">${c.label}</option>`).join("");
}
function updatePreview() {
  const name = $("#fName").value || "Nova IA";
  const color = $("#fColor").value;
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  $("#logoPreview").innerHTML = `<span class="lp-logo" style="background:${color}22;color:${color}">${LOGOS.gemini}</span><span>${escapeHtml(name)} · <span class="mono" style="font-size:10px;color:var(--ink-3)">${color}</span></span>`;
  const svg = $("#logoPreview svg"); if (svg) svg.style.cssText = "width:17px;height:17px";
}
function openModal(id) {
  fillCatSelect();
  $("#modalBackdrop").classList.remove("hidden");
  $("#btnDelete").classList.toggle("hidden", !id);
  const item = id ? byId(id) : null;
  $("#modalTitle").textContent = item ? `Editar · ${item.name}` : "Nova IA";
  $("#fId").value = item?.id || "";
  $("#fName").value = item?.name || "";
  $("#fDesc").value = item?.desc || "";
  $("#fUrl").value = item?.url || "https://";
  $("#fCat").value = item?.cat || "chat";
  $("#fColor").value = item?.color || "#a78bfa";
  updatePreview();
  setTimeout(() => $("#fName").focus(), 60);
}
function closeModal() { $("#modalBackdrop").classList.add("hidden"); }
$("#fName").addEventListener("input", updatePreview);
$("#fColor").addEventListener("input", updatePreview);
$("#modalClose").addEventListener("click", closeModal);
$("#btnCancel").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", e => { if (e.target === e.currentTarget) closeModal(); });
$("#btnAdd").addEventListener("click", () => openModal());
$("#btnAddEmpty").addEventListener("click", () => openModal());
$("#aiForm").addEventListener("submit", e => {
  e.preventDefault();
  const id = $("#fId").value;
  const data = {
    name: $("#fName").value.trim(),
    desc: $("#fDesc").value.trim(),
    url: $("#fUrl").value.trim(),
    cat: $("#fCat").value,
    color: $("#fColor").value,
  };
  if (!data.name || !data.url) return;
  if (id) {
    Object.assign(byId(id), data);
    toast(`${data.name} atualizada`, "ok");
  } else {
    const nid = "custom-" + Date.now().toString(36);
    state.items.push({ id: nid, logo: "gemini", size: "normal", ...data });
    toast(`${data.name} adicionada à coleção`, "ok");
  }
  save(); closeModal(); buildNav(); renderGrid(); renderDock();
});
$("#btnDelete").addEventListener("click", () => {
  const id = $("#fId").value;
  const item = byId(id);
  if (!item) return;
  state.items = state.items.filter(i => i.id !== id);
  state.favs = state.favs.filter(f => f !== id);
  delete state.used[id];
  save(); closeModal(); buildNav(); renderGrid(); renderDock(); updateCounts();
  toast(`${item.name} excluída`, "warn", "🗑");
});

/* ─────────────── ATALHOS GLOBAIS ─────────────── */
document.addEventListener("keydown", e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); return; }
  if (e.key === "Escape") { closePalette(); closeModal(); return; }
  if (!typing) {
    if (e.key === "/") { e.preventDefault(); openPalette(); }
    if (e.key === "n" || e.key === "N") openModal();
    if (e.key === "d" || e.key === "D") cycleDensity();
  }
});

/* ─────────────── RELÓGIO ─────────────── */
setInterval(() => { $("#clock").textContent = new Date().toLocaleTimeString("pt-BR"); }, 1000);

/* ─────────────── BOOT ─────────────── */
load();
$("#filterUnused").checked = state.filterUnused;
document.querySelectorAll("#densitySeg button").forEach(x => x.classList.toggle("active", x.dataset.density === state.density));
buildNav();
renderDock();
renderGrid();
updateCounts();
setTimeout(() => toast("NEXUS pronto · Ctrl+K para buscar", "info"), 700);

window.addEventListener("resize", movePill);
