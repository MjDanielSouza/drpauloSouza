# Dr. Paulo Guimarães — Apresentação em Identidade Visual de Canal YouTube (2026)

Site interativo de apresentação desenhado como um **protótipo real do canal do YouTube** do **Dr. Paulo S. F. Guimarães** ([@drpaulosfguimaraes](https://www.instagram.com/drpaulosfguimaraes/)), utilizando suas fotos e logotipos oficiais públicos ([drpaulosfguimaraes.com.br](https://drpaulosfguimaraes.com.br/)).

## Recursos da apresentação

- **Identidade de Canal YouTube (Claro e Escuro `#0F0F0F`)**: topbar com busca funcional (`/`), barra lateral retrátil, arte do canal com logotipo oficial branco e foto real em jaleco, avatar circular oficial, selo verificado, barra **Fonte de Saúde · Médico licenciado no Brasil** e botão interativo **Inscrever-se**.
- **7 Abas Nativas + Modo Apresentação (`P`)**: `Início`, `Vídeos`, `Shorts`, `Playlists`, `Referências`, `ID Visual, 2026 & CFM` e `Decisões`, navegáveis por clique ou setas `←` / `→`.
- **Simulador de Teste A/B (YouTube Studio 2026)**: clique em qualquer episódio ou Short para abrir o modal de prévia, alternar entre **Versão A** e **Versão B** de título/miniatura e inspecionar a estrutura do roteiro (`Estudo → Pergunta Forte → Explicação Clínica`) com selo CFM.
- **Shorts em Temporadas (`9:16`)**: prateleira vertical demonstrando a organização em temporadas/episódios (*Made on YouTube set. 2026*) e a faixa recomendada pela AIR (`25% a 40%` de Shorts).
- **Diagnóstico do Instagram**: gráfico interativo dos 25 Reels analisados (11k–30,2k vs. 242–567 views) com tradutor direto para episódios longos.
- **Playlists & Simulador de Cadência**: os 5 pilares editoriais + comparativo de acervo em 12 meses (**Semanal** vs. **Quinzenal**).
- **Benchmark vidIQ (out./nov. 2026)**: 8 canais filtráveis (`BR`, `ES`, `EN`), ordenáveis por inscritos, com links verificados e os 3 vídeos de exemplo.
- **ID Visual, YouTube 2026, CFM 2.336/2023 & Decisões**: manual visual com logotipo oficial, checklist pré-publicação CFM e ata interativa de decisões com salvamento em `localStorage`, exportação para área de transferência e suporte a PDF (`window.print()`).

## Estrutura

```text
.
├── index.html
├── styles.css
├── app.js
└── assets/
    ├── dr-paulo-avatar.jpg       # Foto oficial do Dr. Paulo (avatar do canal)
    ├── dr-paulo-jaleco.jpg       # Foto oficial em jaleco médico (banner e Shorts)
    ├── dr-paulo-thumb-jaleco.jpg # Recorte 16:9 oficial em jaleco (trailer e episódios)
    ├── dr-paulo-thumb-mesa.jpg   # Recorte 16:9 oficial no consultório
    ├── dr-paulo-consultorio.jpg  # Retrato vertical oficial no consultório (Shorts)
    ├── logo-branca.png           # Logotipo oficial branco
    ├── logo-marrom.png           # Logotipo oficial marrom
    └── thumb-*.jpg / hero-studio.jpg
```

## Publicação

Sem dependências ou etapa de build:
- **GitHub Pages**: em *Settings → Pages*, selecione a branch `main` e a pasta `/ (root)`.
