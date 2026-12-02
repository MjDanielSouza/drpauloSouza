/* ==========================================================================
   Dr. Paulo Guimarães — Estudo de Caso YouTube (2026)
   Interactive Presentation & Case Study Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Structured Case Study Datasets (100% grounded in the study)
     ------------------------------------------------------------------------ */

  const REELS_DATA = [
    {
      id: 'obesidade-cancer',
      label: 'Estudo novo: tratamentos da obesidade e câncer de mama',
      category: 'Ciência recente',
      views: 30.2,
      viewsLabel: '30,2 mil',
      type: 'high',
      group: 'top',
      ratioNote: '9,4× acima da mediana (3,2 mil)',
      episodeTitle: 'O que o novo estudo sobre obesidade e câncer de mama muda na prática clínica',
      step1: 'Apresentar o desenho do estudo recente e o dado central em linguagem acessível (sem jargão hermético).',
      step2: 'Tratar obesidade reduz apenas o peso na balança ou altera o risco oncológico real?',
      step3: 'Explicação fisiológica (tecido adiposo, inflamação, eixo hormonal) e o que o paciente deve discutir com seu médico.',
      insight: 'Maior pico entre os 25 Reels analisados: prova que ciência recente aplicada a um tema de alto interesse gera alcance orgânico muito acima da média.'
    },
    {
      id: 'adesao-emagrecimento',
      label: 'Adesão ao emagrecimento: saber o que fazer ≠ conseguir fazer',
      category: 'Comportamento + Clínica',
      views: 30.1,
      viewsLabel: '30,1 mil',
      type: 'high',
      group: 'top',
      ratioNote: '9,4× acima da mediana (3,2 mil)',
      episodeTitle: 'Por que saber exatamente o que comer não basta para emagrecer (visão fisiológica)',
      step1: 'Evidências sobre regulação de apetite, adaptação metabólica e falha de dietas restritivas.',
      step2: 'Se quase todo mundo sabe o básico, por que a maioria abandona o plano nas primeiras semanas?',
      step3: 'Diferença entre força de vontade e fisiologia da adesão — e como estruturar um plano sustentável no consultório.',
      insight: 'Base direta do pilar "Emagrecimento sem mito". Empatia clínica + fisiologia gera identificação imediata e alta retenção.'
    },
    {
      id: 'estresse-cancer',
      label: 'Estresse e câncer de mama',
      category: 'Ciência + Prevenção',
      views: 20.5,
      viewsLabel: '20,5 mil',
      type: 'high',
      group: 'top',
      ratioNote: '6,4× acima da mediana (3,2 mil)',
      episodeTitle: 'Estresse crônico e risco de câncer de mama: o que a fisiologia comprova',
      step1: 'Resumo claro da literatura recente ligando eixo HPA, cortisol crônico e vigilância imunológica.',
      step2: 'O estresse "causa" câncer ou cria um ambiente biológico mais vulnerável?',
      step3: 'Separação entre mito alarmista e mecanismo real, com condutas práticas de proteção metabólica e sono.',
      insight: 'Confirma o forte apetite da audiência por conexões entre estilo de vida, fisiologia e prevenção de doenças graves.'
    },
    {
      id: 'historias-pacientes',
      label: 'Histórias reais de pacientes',
      category: 'Humanização clínica',
      views: 20.4,
      viewsLabel: '20,4 mil',
      type: 'story',
      group: 'top',
      ratioNote: '6,4× acima da mediana (3,2 mil)',
      episodeTitle: 'Bastidores clínicos: o ponto de virada na jornada de um paciente (com sigilo e consentimento)',
      step1: 'Contextualizar o desafio inicial (sem promessa de resultado e preservando sigilo conforme CFM).',
      step2: 'O que realmente destravou a evolução clínica quando dietas anteriores haviam falhado?',
      step3: 'Mostrar o raciocínio médico por trás das decisões — transformando uma história humana em aula clínica.',
      insight: 'Alimenta diretamente o pilar "Casos e bastidores clínicos" em Shorts e vlogs curtos, aproximando o espectador do consultório.'
    },
    {
      id: 'cirurgia-bariatrica',
      label: 'Cirurgia bariátrica',
      category: 'Passado cirúrgico',
      views: 12.5,
      viewsLabel: '12,5 mil',
      type: 'high',
      group: 'top',
      ratioNote: '3,9× acima da mediana (3,2 mil)',
      episodeTitle: 'Visão de quem já operou: quando a bariátrica faz sentido e quando o tratamento clínico basta',
      step1: 'Comparação baseada em evidências entre cirurgia bariátrica, farmacoterapia moderna e mudança de estilo de vida.',
      step2: 'As novas canetas substituem a cirurgia bariátrica ou cada abordagem tem indicação precisa?',
      step3: 'Autoridade rara do Dr. Paulo: quem veio da cirurgia e hoje trata obesidade com nutrologia e fisiologia fala sem viés.',
      insight: 'Valida o posicionamento sugerido: "o médico que operou, fez PhD em fisiologia e agora trata obesidade com ciência".'
    },
    {
      id: 'habitos-medico',
      label: 'Exemplo dos hábitos do próprio médico',
      category: 'Bastidores & Rotina',
      views: 11.4,
      viewsLabel: '11,4 mil',
      type: 'story',
      group: 'top',
      ratioNote: '3,6× acima da mediana (3,2 mil)',
      episodeTitle: 'Como um médico PhD em Fisiologia organiza treino, alimentação e longevidade na rotina real',
      step1: 'Princípios fisiológicos que guiam escolhas diárias (massa magra, VO2, proteína, sono).',
      step2: 'O que um médico de longevidade realmente faz no dia a dia — e o que ele dispensa?',
      step3: 'Praticidade sem radicalismo: exemplo real constrói confiança antes mesmo da primeira consulta.',
      insight: 'Excelente formato para Shorts recorrentes e séries de bastidores com baixo custo de gravação.'
    },
    {
      id: 'media-25',
      label: 'Média geral dos 25 Reels analisados',
      category: 'Referência da amostra',
      views: 6.9,
      viewsLabel: '6,9 mil',
      type: 'ref',
      group: 'contrast',
      ratioNote: 'Puxada para cima pelos temas de ciência e histórias (11k–30k)',
      episodeTitle: 'Leitura estatística da amostra (25 Reels)',
      step1: 'A média (6,9 mil) é mais que o dobro da mediana (3,2 mil), mostrando distribuição assimétrica.',
      step2: 'O que puxa a curva para cima? Temas médicos concretos, estudos recentes e histórias reais.',
      step3: 'No YouTube, concentrar 100% da grade nesses temas eleva o piso de desempenho desde os primeiros vídeos.',
      insight: 'Usar a média e a mediana do Instagram como filtro editorial evita desperdiçar tempo de gravação em temas de baixo retorno.'
    },
    {
      id: 'mediana-25',
      label: 'Mediana dos 25 Reels analisados (~5% dos seguidores)',
      category: 'Linha de base',
      views: 3.2,
      viewsLabel: '3,2 mil',
      type: 'ref',
      group: 'contrast',
      ratioNote: '5% da base atual de 60,2 mil seguidores',
      episodeTitle: 'Linha de base orgânica atual do perfil',
      step1: 'Metade dos Reels fica acima de 3,2 mil views e metade abaixo.',
      step2: 'Como levar esse público qualificado do feed rápido para vídeos de 10–15 minutos?',
      step3: 'Publicar 1 carrossel de estudo no Instagram e Shorts apontando diretamente para o episódio longo da semana.',
      insight: 'O Instagram funciona como acelerador inicial de audiência qualificada para os primeiros 12 meses do canal.'
    },
    {
      id: 'motivacional-generico',
      label: 'Frases motivacionais em texto sobre o vídeo, sem tema médico',
      category: 'O que menos funcionou',
      views: 0.567,
      viewsLabel: '242 a 567',
      type: 'low',
      group: 'contrast',
      ratioNote: '53× a 125× menor que o pico científico',
      episodeTitle: 'O que cortar da estratégia no YouTube',
      step1: 'Posts genéricos sem gancho médico ou evidência caem para 242–567 views.',
      step2: 'Por que a audiência ignora? Porque segue o Dr. Paulo pela autoridade médica, não por frases prontas.',
      step3: 'Regra editorial clara: todo vídeo — longo ou Short — precisa ancorar em fisiologia, estudo ou prática clínica.',
      insight: 'Evitar conteúdo genérico protege o posicionamento de autoridade e mantém o algoritmo calibrado para pacientes ideais.'
    }
  ];

  const BENCHMARK_CHANNELS = [
    {
      name: 'Dr. Marco Túlio Cavalcanti',
      region: 'BR',
      subsNum: 1180000,
      subsLabel: '1,18 mi',
      why: 'Médico brasileiro com alto retorno por vídeo (~131 mil views em média); mistura Shorts e longos.',
      url: 'https://www.youtube.com/@drmarcotuliocavalcanti'
    },
    {
      name: 'Planeta Intestino',
      region: 'BR',
      subsNum: 7330000,
      subsLabel: '7,33 mi',
      why: 'Domínio absoluto de um único tema de saúde no Brasil.',
      url: 'https://www.youtube.com/@planeta_intestino'
    },
    {
      name: 'FoundMyFitness',
      region: 'EN',
      subsNum: 710000,
      subsLabel: '710 mil',
      why: 'PhD, ciência e longevidade; Shorts divulgam diretamente os episódios longos.',
      url: 'https://www.youtube.com/@FoundMyFitness'
    },
    {
      name: 'Peter Attia MD',
      region: 'EN',
      subsNum: 1040000,
      subsLabel: '1,04 mi',
      why: 'Healthspan e longevidade em vídeos longos (~30 min) com rigor fisiológico.',
      url: 'https://www.youtube.com/c/peterattiamd'
    },
    {
      name: 'Vida Potencial',
      region: 'ES',
      subsNum: 1250000,
      subsLabel: '1,25 mi',
      why: '152 vídeos, entrevistas longas, ~161 mil views por vídeo. Referência direta para a Fase 2.',
      url: 'https://www.youtube.com/@VidaPotencial'
    },
    {
      name: 'Dr. Hernández',
      region: 'ES',
      subsNum: 931000,
      subsLabel: '931 mil',
      why: 'Modelo Shorts em primeiro lugar (37 de 48 uploads recentes em formato curto).',
      url: 'https://www.youtube.com/@dr.ahernandez'
    },
    {
      name: "The Doctor's Kitchen",
      region: 'EN',
      subsNum: 813000,
      subsLabel: '813 mil',
      why: 'Médico que traduz nutrição baseada em evidência em prática cotidiana.',
      url: 'https://www.youtube.com/@doctors_kitchen'
    },
    {
      name: 'Barbell Medicine',
      region: 'EN',
      subsNum: 76000,
      subsLabel: '76 mil',
      why: 'Evidência e fisiologia do exercício, muito próximo do PhD do Dr. Paulo.',
      url: 'https://www.youtube.com/@BarbellMedicine'
    }
  ];

  const YT_2026_TOPICS = {
    engines: {
      tag: '01 · Algoritmo & Distribuição',
      title: 'Shorts e vídeos longos operam em motores separados',
      body: 'Um Short com desempenho fraco não prejudica a entrega do próximo vídeo longo. Os dois formatos trabalham de forma complementar: Shorts ampliam descoberta no topo de funil, enquanto os longos constroem profundidade e confiança clínica.',
      visualHtml: `
        <div class="ratio-bar-label">
          <span>Análise AIR (18 mil canais) · Proporção sugerida nos uploads</span>
          <strong>25% a 40% Shorts</strong>
        </div>
        <div class="ratio-track" role="img" aria-label="Proporção sugerida: cerca de 65% vídeos longos e 35% Shorts">
          <div class="ratio-long">Longos · 60%–75%</div>
          <div class="ratio-shorts">Shorts · 25%–40%</div>
        </div>
      `,
      takeaway: '<strong>Na prática para o Dr. Paulo:</strong> publicar 1 longo por semana + 1 a 2 Shorts (recortes do episódio ou pílulas de bastidores) sem medo de "sujar" o canal.'
    },
    madeon: {
      tag: '02 · Ferramentas (Made on YouTube · set. 2026)',
      title: 'Novos recursos nativos aceleram produção e retenção',
      body: 'O pacote de novidades anunciado no Made on YouTube em setembro de 2026 reduz atrito operacional para criadores médicos ocupados e favorece a serialização de conteúdos.',
      visualHtml: `
        <ul class="feature-bullet-list">
          <li><strong>Edição assistida por IA:</strong> agiliza cortes limpos e adaptação de trechos longos para Shorts.</li>
          <li><strong>Testes A/B no YouTube Studio:</strong> permite validar títulos e miniaturas com dados reais desde o primeiro upload.</li>
          <li><strong>Proteção de imagem e voz:</strong> camada de segurança contra uso indevido da imagem do médico por terceiros.</li>
          <li><strong>Shorts em temporadas e episódios:</strong> organiza séries semanais (ideal para "Estudo da semana" ou "Longevidade").</li>
        </ul>
      `,
      takeaway: '<strong>Na prática para o Dr. Paulo:</strong> ativar testes A/B de título/miniatura desde o início e estruturar séries temáticas em temporadas.'
    },
    tvpodcast: {
      tag: '03 · Hábito de Consumo',
      title: 'Consumo migra para a TV e favorece conversas longas',
      body: 'O YouTube consolida-se na tela da sala. Entrevistas estruturadas, podcasts em vídeo e aprofundamentos de 15 a 60 minutos ganham tempo de tela e atenção qualificada — exatamente o terreno onde um médico PhD se diferencia de dancinhas e dicas rasas.',
      visualHtml: `
        <div class="stat-pair-grid">
          <div class="mini-stat-box">
            <span>Fase 1 · Base semanal</span>
            <strong>10 a 15 min</strong>
          </div>
          <div class="mini-stat-box">
            <span>Fase 2 · Podcast / Entrevistas</span>
            <strong>40 a 60 min</strong>
          </div>
        </div>
      `,
      takeaway: '<strong>Na prática para o Dr. Paulo:</strong> cuidar de áudio limpo, enquadramento sereno e ritmo de fala claro para quem assiste na TV.'
    },
    trust: {
      tag: '04 · Credibilidade & Regulação',
      title: 'Confiança em saúde: vantagem real para médico com CRM',
      body: 'Canais de saúde no Brasil podem se candidatar como fonte verificada nos recursos de saúde do YouTube. Além disso, em setembro de 2026, o governo notificou o YouTube sobre perfis que simulam médicos com inteligência artificial — elevando o valor de profissionais reais com CRM e RQE comprováveis.',
      visualHtml: `
        <div class="stat-pair-grid">
          <div class="mini-stat-box">
            <span>Programa YouTube Saúde BR</span>
            <strong>Fonte Verificada</strong>
          </div>
          <div class="mini-stat-box">
            <span>Cenário set. 2026</span>
            <strong>CRM real = diferencial</strong>
          </div>
        </div>
      `,
      takeaway: '<strong>Na prática para o Dr. Paulo:</strong> candidatar o canal ao programa de Fontes de Saúde do YouTube logo na estreia e destacar CRM/RQE e PhD.'
    },
    monetization: {
      tag: '05 · Modelo de Negócio',
      title: 'Monetização por anúncios ficou mais exigente para canais novos',
      body: 'Em 2026, o requisito para monetização no Programa de Parcerias subiu para 8.000 horas de exibição ou 20 milhões de views em Shorts (mantendo 1.000 inscritos). Para um médico especialista, perseguir AdSense no primeiro ano distorce a linha editorial e atrasa o retorno real.',
      visualHtml: `
        <div class="stat-pair-grid">
          <div class="mini-stat-box">
            <span>Nova barra · Vídeos longos</span>
            <strong class="tabular-nums">8.000 horas</strong>
          </div>
          <div class="mini-stat-box">
            <span>Nova barra · Shorts (+1.000 inscritos)</span>
            <strong class="tabular-nums">20 milhões</strong>
          </div>
        </div>
      `,
      takeaway: '<strong>Na prática para o Dr. Paulo:</strong> medir sucesso dos primeiros 12 meses por autoridade percebida e consultas qualificadas — não por receita de anúncios.'
    }
  };

  const PILLARS_DATA = [
    {
      id: 'estudo',
      phase: 'Pilar 01 · Fase 1',
      title: 'Estudo da semana',
      format: 'Longo de 10 a 15 min + Short',
      evidence: 'Base: Reels de estudos (até 30,2 mil views)',
      description: 'Um estudo recente de alto impacto traduzido com clareza clínica: o que foi medido, limitações reais e o que muda na rotina do paciente.',
      sample: 'Ex.: "Novo estudo liga tratamento da obesidade à redução de risco no câncer de mama — o que a fisiologia explica"'
    },
    {
      id: 'emagrecimento',
      phase: 'Pilar 02 · Fase 1',
      title: 'Emagrecimento sem mito',
      format: 'Longo explicativo (adesão, canetas e massa magra, gordura abdominal)',
      evidence: 'Base: Reel de adesão (30,1 mil views)',
      description: 'Desmistifica crenças populares sobre obesidade e metabolismo com base científica — cobrindo adesão, preservação de massa magra com canetas e gordura visceral.',
      sample: 'Ex.: "Canetas emagrecedoras e perda de massa magra: como proteger o músculo durante o tratamento"'
    },
    {
      id: 'longevidade',
      phase: 'Pilar 03 · Fase 1',
      title: 'Longevidade e performance',
      format: 'Série em temporadas',
      evidence: 'Base: Alinha com Peter Attia e FoundMyFitness',
      description: 'Séries estruturadas em temporadas (aproveitando o novo recurso de temporadas/episódios) sobre healthspan, fisiologia do exercício, sono e prevenção metabólica.',
      sample: 'Ex.: "Temporada 1 · Pilares da Longevidade: por que sua massa muscular aos 50 define sua autonomia aos 80"'
    },
    {
      id: 'casos',
      phase: 'Pilar 04 · Fase 1',
      title: 'Casos e bastidores clínicos',
      format: 'Shorts e vlog curto',
      evidence: 'Base: Histórias e hábitos (11,4 mil a 20,4 mil)',
      description: 'Humanização com rigor ético: bastidores da rotina do médico, hábitos pessoais e aprendizados de casos clínicos (com consentimento e sigilo CFM).',
      sample: 'Ex.: "O erro mais comum que vejo no consultório em quem treina todo dia mas não reduz gordura abdominal"'
    },
    {
      id: 'entrevistas',
      phase: 'Pilar 05 · Fase 2',
      title: 'Entrevistas (Fase 2)',
      format: 'Podcast de 40 a 60 min',
      evidence: 'Base: Modelo Vida Potencial (~161 mil views/vídeo)',
      description: 'Após consolidar a rotina da Fase 1, introduzir conversas profundas com médicos, pesquisadores e atletas — pensadas para consumo em TV e cortes em Shorts.',
      sample: 'Ex.: "Conversa de 50 min com oncologista ou pesquisador de fisiologia do exercício + 2 Shorts de divulgação"'
    }
  ];

  const CADENCE_CONFIG = {
    weekly: {
      heading: 'Acervo projetado em 12 meses (ritmo semanal)',
      flow: [
        { day: 'Publicação Principal', title: '1 Vídeo Longo', desc: '10–15 min (Estudo da semana ou Emagrecimento sem mito).' },
        { day: 'Descoberta & Recorte', title: '1 a 2 Shorts', desc: 'Gancho forte do episódio longo ou bastidores clínicos.' },
        { day: 'Ponte Instagram', title: '1 Carrossel de Estudo', desc: 'Resumo visual no @drpaulosfguimaraes puxando para o YouTube.' },
        { day: 'Otimização Studio', title: 'Teste A/B Nativo', desc: 'Testar títulos e miniaturas sem promessas sensacionalistas.' }
      ],
      metrics: [
        { num: '52', label: 'Vídeos longos' },
        { num: '78–104', label: 'Shorts no ano' },
        { num: '52', label: 'Carrosséis IG' }
      ],
      note: 'Ritmo recomendado: constrói uma biblioteca robusta de autoridade em 12 meses e acelera o aprendizado dos testes A/B no YouTube Studio.'
    },
    biweekly: {
      heading: 'Acervo projetado em 12 meses (ritmo quinzenal)',
      flow: [
        { day: 'A cada 14 dias', title: '1 Vídeo Longo', desc: '10–15 min com pesquisa aprofundada e roteiro enxuto.' },
        { day: 'Toda semana', title: '1 Short', desc: 'Mantém frequência semanal no algoritmo de descoberta.' },
        { day: 'A cada 14 dias', title: '1 Carrossel de Estudo', desc: 'Sincronizado com a estreia do vídeo longo no Instagram.' },
        { day: 'Otimização Studio', title: 'Teste A/B Nativo', desc: 'Iteração quinzenal de títulos e miniaturas.' }
      ],
      metrics: [
        { num: '26', label: 'Vídeos longos' },
        { num: '52', label: 'Shorts no ano' },
        { num: '26', label: 'Carrosséis IG' }
      ],
      note: 'Alternativa viável caso a agenda cirúrgica/clínica esteja apertada no início — priorize consistência real antes de aumentar o volume.'
    }
  };

  const DECISIONS_ITEMS = [
    {
      id: 'dec-1',
      label: 'Confirmar o posicionamento e o nome do canal',
      placeholder: 'Ex.: Dr. Paulo Guimarães · Ciência, Emagrecimento e Longevidade'
    },
    {
      id: 'dec-2',
      label: 'Escolher o ritmo: 1 longo por semana ou quinzenal',
      placeholder: 'Ex.: Semanal (1 longo + 1–2 Shorts) a partir de...'
    },
    {
      id: 'dec-3',
      label: 'Definir quem edita e quem cuida de miniaturas e títulos',
      placeholder: 'Ex.: Responsável por edição, thumbnails e teste A/B...'
    },
    {
      id: 'dec-4',
      label: 'Listar os 10 primeiros temas, partindo dos Reels que mais funcionaram',
      placeholder: 'Ex.: 1) Obesidade e câncer de mama, 2) Adesão ao emagrecimento...'
    },
    {
      id: 'dec-5',
      label: 'Candidatar o canal ao programa de fontes de saúde do YouTube',
      placeholder: 'Ex.: Documentação CRM/RQE e link do perfil oficial...'
    },
    {
      id: 'dec-6',
      label: 'Validar com os 3 canais brasileiros os vídeos de melhor desempenho (benchmark detalhado)',
      placeholder: 'Ex.: Analisar top 5 vídeos de Dr. Marco Túlio, Planeta Intestino + 3º canal BR...'
    }
  ];

  /* ------------------------------------------------------------------------
     2. Reels Diagnostic Chart & Episode Anatomy Translator
     ------------------------------------------------------------------------ */

  let activeReelFilter = 'all';
  let selectedReelId = REELS_DATA[0].id;

  function renderReelsChart() {
    const container = document.getElementById('reel-bars-container');
    if (!container) return;

    const maxViews = 30.2;
    const items = REELS_DATA.filter((item) => {
      if (activeReelFilter === 'all') return true;
      if (activeReelFilter === 'top') return item.group === 'top';
      return item.group === 'contrast' || item.id === 'obesidade-cancer' || item.id === 'adesao-emagrecimento';
    });

    if (!items.some((i) => i.id === selectedReelId)) {
      selectedReelId = items[0].id;
    }

    container.innerHTML = '';

    items.forEach((item) => {
      const pct = Math.max((item.views / maxViews) * 100, 2.2);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `reel-row${item.id === selectedReelId ? ' is-selected' : ''}`;
      btn.dataset.reelId = item.id;
      btn.setAttribute('aria-pressed', String(item.id === selectedReelId));

      btn.innerHTML = `
        <div class="reel-row-top">
          <span>
            <span class="reel-label">${item.label}</span>
            <span class="reel-category">${item.category}</span>
          </span>
          <span class="reel-views tabular-nums">${item.viewsLabel}</span>
        </div>
        <div class="reel-track">
          <div class="reel-fill reel-fill--${item.type}" style="width: ${pct.toFixed(1)}%"></div>
        </div>
      `;

      btn.addEventListener('click', () => {
        selectedReelId = item.id;
        renderReelsChart();
        renderAnatomyCard(item);
      });

      container.appendChild(btn);
    });

    const current = REELS_DATA.find((i) => i.id === selectedReelId) || items[0];
    renderAnatomyCard(current);
  }

  function renderAnatomyCard(item) {
    const titleEl = document.getElementById('anatomy-title');
    const metricEl = document.getElementById('anatomy-metric');
    const stepsEl = document.getElementById('anatomy-steps');
    const insightEl = document.getElementById('anatomy-insight');
    if (!titleEl || !stepsEl) return;

    titleEl.textContent = item.episodeTitle;
    metricEl.textContent = `${item.viewsLabel} views no Instagram · ${item.ratioNote}`;
    stepsEl.innerHTML = `
      <div class="anatomy-step">
        <span class="anatomy-step-label">1. Estudo / Evidência</span>
        <p>${item.step1}</p>
      </div>
      <div class="anatomy-step">
        <span class="anatomy-step-label">2. Pergunta Forte (Gancho)</span>
        <p>${item.step2}</p>
      </div>
      <div class="anatomy-step">
        <span class="anatomy-step-label">3. Explicação Clínica</span>
        <p>${item.step3}</p>
      </div>
    `;
    insightEl.innerHTML = `<strong>Leitura estratégica:</strong> ${item.insight}`;
  }

  function initReelFilters() {
    document.querySelectorAll('[data-reel-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeReelFilter = btn.dataset.reelFilter;
        document.querySelectorAll('[data-reel-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderReelsChart();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Benchmark Channels Table (Filter + Sort + Log-scaled Visual Bar)
     ------------------------------------------------------------------------ */

  let activeRegion = 'all';
  let activeSort = 'default';

  function renderBenchmarkTable() {
    const tbody = document.getElementById('benchmark-tbody');
    if (!tbody) return;

    let list = BENCHMARK_CHANNELS.filter((c) => activeRegion === 'all' || c.region === activeRegion);

    if (activeSort === 'desc') {
      list = [...list].sort((a, b) => b.subsNum - a.subsNum);
    } else if (activeSort === 'asc') {
      list = [...list].sort((a, b) => a.subsNum - b.subsNum);
    }

    // Logarithmic visual bar so both 76k and 7.33M compare cleanly
    const maxLog = Math.log10(7330000);
    const minLog = Math.log10(50000);

    tbody.innerHTML = '';

    list.forEach((ch) => {
      const pct = Math.max(8, Math.min(100, ((Math.log10(ch.subsNum) - minLog) / (maxLog - minLog)) * 100));
      const tr = document.createElement('tr');
      const regionClass = ch.region.toLowerCase();

      tr.innerHTML = `
        <td>
          <div class="channel-name-wrap">
            <a class="channel-link" href="${ch.url}" target="_blank" rel="noopener noreferrer">${ch.name} ↗</a>
            <span class="region-tag region-tag--${regionClass}">${ch.region}</span>
          </div>
        </td>
        <td class="subs-cell">
          <span class="subs-number tabular-nums">${ch.subsLabel}</span>
          <div class="subs-bar-track" aria-hidden="true">
            <div class="subs-bar-fill" style="width: ${pct.toFixed(1)}%"></div>
          </div>
        </td>
        <td class="channel-note">${ch.why}</td>
      `;

      tbody.appendChild(tr);
    });
  }

  function initBenchmarkControls() {
    document.querySelectorAll('[data-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRegion = btn.dataset.region;
        document.querySelectorAll('[data-region]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderBenchmarkTable();
      });
    });

    const sortSelect = document.getElementById('benchmark-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        activeSort = e.target.value;
        renderBenchmarkTable();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. YouTube 2026 Interactive Dossier
     ------------------------------------------------------------------------ */

  function renderYtTopic(key) {
    const detail = document.getElementById('yt-dossier-detail');
    const data = YT_2026_TOPICS[key];
    if (!detail || !data) return;

    detail.innerHTML = `
      <div>
        <div class="dossier-detail-tag">${data.tag}</div>
        <h3>${data.title}</h3>
        <p>${data.body}</p>
        <div class="dossier-visual-box">${data.visualHtml}</div>
      </div>
      <div class="dossier-takeaway">${data.takeaway}</div>
    `;
  }

  function initYtDossier() {
    document.querySelectorAll('[data-yt-topic]').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-yt-topic]').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderYtTopic(tab.dataset.ytTopic);
      });
    });
    renderYtTopic('engines');
  }

  /* ------------------------------------------------------------------------
     5. Editorial Pillars & Cadence Simulator
     ------------------------------------------------------------------------ */

  let selectedPillarId = PILLARS_DATA[0].id;

  function renderPillars() {
    const grid = document.getElementById('pillars-grid');
    const detailBar = document.getElementById('pillar-detail-bar');
    if (!grid || !detailBar) return;

    grid.innerHTML = '';

    PILLARS_DATA.forEach((p) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `pillar-card${p.id === selectedPillarId ? ' is-selected' : ''}`;
      card.setAttribute('role', 'tab');
      card.setAttribute('aria-selected', String(p.id === selectedPillarId));

      card.innerHTML = `
        <div>
          <span class="pillar-phase">${p.phase}</span>
          <h3>${p.title}</h3>
          <p class="pillar-format">${p.format}</p>
        </div>
        <div class="pillar-evidence">${p.evidence}</div>
      `;

      card.addEventListener('click', () => {
        selectedPillarId = p.id;
        renderPillars();
      });

      grid.appendChild(card);
    });

    const current = PILLARS_DATA.find((p) => p.id === selectedPillarId) || PILLARS_DATA[0];
    detailBar.innerHTML = `
      <div>
        <h4>${current.title} · ${current.format}</h4>
        <p>${current.description}</p>
      </div>
      <div class="pillar-sample-box">
        <span>Enquadramento editorial sugerido</span>
        <strong>${current.sample}</strong>
      </div>
    `;
  }

  function renderCadence(mode) {
    const cfg = CADENCE_CONFIG[mode];
    const flowEl = document.getElementById('cadence-flow');
    const rowsEl = document.getElementById('projection-rows');
    const headingEl = document.getElementById('projection-heading');
    const noteEl = document.getElementById('cadence-note');
    if (!cfg || !flowEl || !rowsEl) return;

    headingEl.textContent = cfg.heading;
    noteEl.textContent = cfg.note;

    flowEl.innerHTML = cfg.flow
      .map(
        (step) => `
          <div class="flow-step">
            <span class="flow-day">${step.day}</span>
            <strong>${step.title}</strong>
            <p>${step.desc}</p>
          </div>
        `
      )
      .join('');

    rowsEl.innerHTML = cfg.metrics
      .map(
        (m) => `
          <div class="proj-metric">
            <span class="proj-num tabular-nums">${m.num}</span>
            <span class="proj-label">${m.label}</span>
          </div>
        `
      )
      .join('');
  }

  function initCadenceSimulator() {
    document.querySelectorAll('[data-cadence]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-cadence]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderCadence(btn.dataset.cadence);
      });
    });
    renderCadence('weekly');
  }

  /* ------------------------------------------------------------------------
     6. CFM Pre-Publish Checklist
     ------------------------------------------------------------------------ */

  function initCfmChecklist() {
    const checks = Array.from(document.querySelectorAll('.cfm-check'));
    const pill = document.getElementById('cfm-status-pill');
    const textEl = document.getElementById('cfm-status-text');
    const badgeEl = document.getElementById('cfm-status-badge');
    if (!checks.length || !pill) return;

    const update = () => {
      const done = checks.filter((c) => c.checked).length;
      const ready = done === checks.length;
      textEl.textContent = `${done} de ${checks.length} itens verificados`;
      badgeEl.textContent = ready ? 'Apto CFM ✓' : 'Em revisão';
      pill.classList.toggle('is-ready', ready);
    };

    checks.forEach((chk) => chk.addEventListener('change', update));
    update();
  }

  /* ------------------------------------------------------------------------
     7. Interactive Meeting Decisions Tracker (with localStorage + Copy)
     ------------------------------------------------------------------------ */

  const STORAGE_KEY = 'drpaulo_yt_decisions_v1';

  function loadDecisionsState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveDecisionsState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function renderDecisions() {
    const container = document.getElementById('decisions-list');
    if (!container) return;

    const state = loadDecisionsState();
    container.innerHTML = '';

    DECISIONS_ITEMS.forEach((item, index) => {
      const entry = state[item.id] || { done: false, note: '' };
      const card = document.createElement('div');
      card.className = `decision-item${entry.done ? ' is-done' : ''}`;

      const top = document.createElement('div');
      top.className = 'decision-top';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'decision-check';
      checkbox.id = item.id;
      checkbox.checked = Boolean(entry.done);

      const labelWrap = document.createElement('div');
      const numSpan = document.createElement('span');
      numSpan.className = 'decision-num';
      numSpan.textContent = `DECISÃO 0${index + 1}`;

      const label = document.createElement('label');
      label.className = 'decision-label';
      label.htmlFor = item.id;
      label.textContent = item.label;

      labelWrap.appendChild(numSpan);
      labelWrap.appendChild(label);
      top.appendChild(checkbox);
      top.appendChild(labelWrap);

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'decision-note-input';
      input.placeholder = item.placeholder;
      input.value = entry.note || '';
      input.setAttribute('aria-label', `Anotação para: ${item.label}`);

      checkbox.addEventListener('change', () => {
        const current = loadDecisionsState();
        current[item.id] = { done: checkbox.checked, note: input.value };
        saveDecisionsState(current);
        card.classList.toggle('is-done', checkbox.checked);
        updateDecisionsProgress();
      });

      input.addEventListener('input', () => {
        const current = loadDecisionsState();
        current[item.id] = { done: checkbox.checked, note: input.value };
        saveDecisionsState(current);
      });

      card.appendChild(top);
      card.appendChild(input);
      container.appendChild(card);
    });

    updateDecisionsProgress();
  }

  function updateDecisionsProgress() {
    const state = loadDecisionsState();
    const done = DECISIONS_ITEMS.filter((i) => state[i.id]?.done).length;
    const total = DECISIONS_ITEMS.length;
    const countEl = document.getElementById('decisions-count');
    const fillEl = document.getElementById('decisions-progress-fill');

    if (countEl) countEl.textContent = `${done} de ${total} decisões alinhadas`;
    if (fillEl) fillEl.style.width = `${(done / total) * 100}%`;
  }

  function initDecisionActions() {
    const copyBtn = document.getElementById('btn-copy-decisions');
    const resetBtn = document.getElementById('btn-reset-decisions');
    const feedback = document.getElementById('copy-feedback');

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const state = loadDecisionsState();
        const lines = [
          'Ata de Decisões — Dr. Paulo Guimarães no YouTube (Estudo de Caso 2026)',
          ''
        ];
        DECISIONS_ITEMS.forEach((item, idx) => {
          const entry = state[item.id] || { done: false, note: '' };
          const mark = entry.done ? '[x]' : '[ ]';
          const noteStr = entry.note?.trim() ? ` — ${entry.note.trim()}` : '';
          lines.push(`${mark} ${idx + 1}. ${item.label}${noteStr}`);
        });

        try {
          await navigator.clipboard.writeText(lines.join('\n'));
          if (feedback) {
            feedback.classList.add('is-visible');
            setTimeout(() => feedback.classList.remove('is-visible'), 2400);
          }
        } catch {
          window.prompt('Copie o resumo das decisões abaixo:', lines.join('\n'));
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        saveDecisionsState({});
        renderDecisions();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Scroll Spy, Reading Progress & Presentation Slide Deck Mode
     ------------------------------------------------------------------------ */

  const sections = Array.from(document.querySelectorAll('.editorial-section'));
  const navLinks = Array.from(document.querySelectorAll('.chapter-link'));
  let isPresentationMode = false;
  let currentSlideIdx = 0;

  function updateScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    if (isPresentationMode) {
      const pct = ((currentSlideIdx + 1) / sections.length) * 100;
      bar.style.width = `${pct}%`;
      return;
    }

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${pct}%`;
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isPresentationMode) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function renderDeckDots() {
    const dotsEl = document.getElementById('deck-dots');
    if (!dotsEl) return;

    dotsEl.innerHTML = '';
    sections.forEach((sec, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `deck-dot${idx === currentSlideIdx ? ' is-active' : ''}`;
      dot.title = sec.dataset.slideTitle || `Slide ${idx + 1}`;
      dot.setAttribute('aria-label', `Ir para ${dot.title}`);
      dot.addEventListener('click', () => showSlide(idx));
      dotsEl.appendChild(dot);
    });
  }

  function showSlide(index) {
    currentSlideIdx = Math.max(0, Math.min(sections.length - 1, index));

    sections.forEach((sec, idx) => {
      sec.classList.toggle('is-current-slide', idx === currentSlideIdx);
    });

    const mainEl = document.getElementById('case-main');
    if (mainEl) mainEl.scrollTop = 0;

    const prevBtn = document.getElementById('deck-prev');
    const nextBtn = document.getElementById('deck-next');
    const counterEl = document.getElementById('deck-counter');

    if (prevBtn) prevBtn.disabled = currentSlideIdx === 0;
    if (nextBtn) nextBtn.disabled = currentSlideIdx === sections.length - 1;
    if (counterEl) {
      const title = sections[currentSlideIdx].dataset.slideTitle || `0${currentSlideIdx + 1}`;
      counterEl.textContent = `${String(currentSlideIdx + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')} · ${title.replace(/^\d+\s*·\s*/, '')}`;
    }

    document.querySelectorAll('.deck-dot').forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentSlideIdx);
    });

    updateScrollProgress();
  }

  function setPresentationMode(enabled) {
    isPresentationMode = enabled;
    document.body.classList.toggle('presentation-mode', enabled);

    const btn = document.getElementById('btn-presentation');
    const label = document.getElementById('presentation-label');
    if (btn) btn.setAttribute('aria-pressed', String(enabled));
    if (label) label.textContent = enabled ? 'Modo Leitura' : 'Apresentar';

    if (enabled) {
      const activeNav = navLinks.findIndex((l) => l.classList.contains('is-active'));
      showSlide(activeNav >= 0 ? activeNav : 0);
    } else {
      sections.forEach((sec) => sec.classList.remove('is-current-slide'));
      sections[0]?.classList.add('is-current-slide');
      const target = sections[currentSlideIdx];
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      updateScrollProgress();
    }
  }

  function initPresentationControls() {
    renderDeckDots();
    const toggleBtn = document.getElementById('btn-presentation');
    const printBtn = document.getElementById('btn-print');
    const prevBtn = document.getElementById('deck-prev');
    const nextBtn = document.getElementById('deck-next');
    const exitBtn = document.getElementById('deck-exit');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => setPresentationMode(!isPresentationMode));
    }
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlideIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlideIdx + 1));
    if (exitBtn) exitBtn.addEventListener('click', () => setPresentationMode(false));

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setPresentationMode(!isPresentationMode);
      } else if (isPresentationMode) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          showSlide(currentSlideIdx + 1);
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          showSlide(currentSlideIdx - 1);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          setPresentationMode(false);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Initialize Everything
     ------------------------------------------------------------------------ */

  document.addEventListener('DOMContentLoaded', () => {
    renderReelsChart();
    initReelFilters();

    renderBenchmarkTable();
    initBenchmarkControls();

    initYtDossier();
    renderPillars();
    initCadenceSimulator();
    initCfmChecklist();

    renderDecisions();
    initDecisionActions();

    initScrollSpy();
    initPresentationControls();

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  });
})();
