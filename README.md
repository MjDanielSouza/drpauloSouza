# Estudo de Caso — Dr. Paulo Guimarães no YouTube (2026)

Página web interativa e apresentação visual do estudo de caso estratégico para o lançamento do canal de YouTube do **Dr. Paulo S. F. Guimarães** ([@drpaulosfguimaraes](https://www.instagram.com/drpaulosfguimaraes/)).

## O que está incluído

- **Modo Leitura Editorial + Modo Apresentação (`P`)**: navegue em rolagem contínua ou apresente em reunião slide a slide com as setas `←` / `→` e `Esc`.
- **Diagnóstico Interativo do Instagram**: gráfico dos 25 Reels analisados conectado a um tradutor **Reel → Episódio de YouTube** (estudo, pergunta forte e explicação clínica).
- **Explorador de Canais de Referência**: tabela filtrável por mercado (`BR`, `ES`, `EN`) e ordenável por inscritos (vidIQ, out./nov. 2026), com links verificados para os canais e vídeos de exemplo.
- **Dossiê YouTube 2026**: 5 pontos-chave sobre motores separados de Shorts/Longos, Made on YouTube (set. 2026), consumo em TV/podcast, vantagem de confiança do CRM real e novas regras de monetização.
- **Proposta Estratégica & Simulador de Cadência**: posicionamento, 5 pilares editoriais e comparativo de acervo em 12 meses (**Semanal** vs. **Quinzenal**).
- **Conformidade CFM (Resolução 2.336/2023)**: diretrizes médicas e checklist pré-publicação interativo.
- **Painel de Decisões & Próximos Passos**: marcação de decisões e anotações salvas em `localStorage`, com exportação em um clique para copiar a ata da reunião e folha de estilos para impressão/PDF.

## Estrutura

```text
.
├── index.html          # Estrutura semântica e capítulos do estudo de caso
├── styles.css          # Sistema visual editorial responsivo + modo apresentação + print
├── app.js              # Interatividade, filtros, simulador e persistência local
└── assets/
    └── hero-studio.jpg # Visual editorial da capa
```

## Como abrir ou publicar

O projeto usa apenas HTML, CSS e JavaScript puros (sem etapa de build):

- **Localmente**: abra `index.html` ou rode `python3 -m http.server 8000` na raiz do repositório.
- **GitHub Pages**: em *Settings → Pages*, selecione a branch `main` e a pasta `/ (root)`.
