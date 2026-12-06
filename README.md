# Portfólio — Marcus Vinicius

Feito com React + Vite, CSS puro (sem bibliotecas extras).

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar (Netlify, Vercel, GitHub Pages)
```

## Onde editar

| O que | Arquivo |
|---|---|
| Nome, textos, WhatsApp, habilidades | `src/data/profile.js` |
| Projetos (adicionar/remover) | `src/data/projects.js` |
| Cores e visual | `src/styles.css` (variáveis no topo) |
| Imagens | `public/img/` |

## Regra dos projetos

- Se o projeto tem `demo` (link publicado), o card inteiro abre o site.
- Se não tem, o card não é clicável e mostra só o botão **Código** (GitHub).
