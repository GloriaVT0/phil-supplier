# Phil-supplier — Cyber Digital

Site estático (HTML, CSS e JavaScript puros). Não precisa de instalação nem de build.

## Estrutura

```
phil-supplier/
├── index.html          → estrutura e textos do site
├── favicon.ico         → ícone da página (separador do navegador)
├── css/
│   └── style.css       → cores, tamanhos e aspeto (design)
├── js/
│   ├── config.js       → PREÇOS, SERVIÇOS, horário e número de WhatsApp
│   ├── main.js         → menu, lista de serviços, pedido, horários, ficheiros
│   └── assistente.js   → chatbot (respostas sobre a Phil-supplier)
└── images/
    ├── logo.png        → logótipo do cabeçalho
    ├── favicon-32.png / favicon-192.png / apple-touch-icon.png → ícones da página
    └── hero.svg        → ilustração do topo
```

## O que editar para cada mudança

| Quero mudar... | Ficheiro |
|---|---|
| Um preço, adicionar ou tirar um serviço | `js/config.js` (lista `SERV`) |
| Número de WhatsApp, dias e horas de atendimento | `js/config.js` (`CFG`) |
| Cores, tamanhos, espaçamentos | `css/style.css` |
| Textos, secção "Sobre nós", contactos | `index.html` |
| Respostas do chatbot | `js/assistente.js` |
| Logótipo | substituir `images/logo.png` (mesmo nome) |
| Ícone da página (favicon) | substituir `favicon.ico` e os PNG em `images/` (mesmos nomes) |

## Publicar
Cada alteração enviada para o GitHub (ramo `main`) é publicada automaticamente pela Cloudflare Pages.
Na Cloudflare: Build command vazio, Build output directory `/`.
