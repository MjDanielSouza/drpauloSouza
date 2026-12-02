/* ==========================================================================
   Estudo de Caso & Análise de Mercado — Dr. Paulo Guimarães no YouTube (2026)
   Interactive Analytics, Market Benchmark, Cadence Simulator & Slide Deck
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Case Study Datasets (100% grounded in the study)
     ------------------------------------------------------------------------ */

  const REELS_DATA = [
    {
      id: 'obesidade-cancer',
      label: 'Estudo novo sobre tratamentos da obesidade e câncer de mama',
      tag: 'Ciência recente · Maior pico',
      views: 30.2,
      viewsLabel: '30,2 mil',
      type: 'high',
      group: 'top',
      ratio: '9,4× acima da mediana (3,2 mil)',
      epTitle: 'Novo estudo: tratamentos da obesidade e risco de câncer de mama',
      step1: 'Apresentar o desenho e o achado central do estudo recente em linguagem acessível, sem jargão hermético.',
      step2: 'Tratar a obesidade muda apenas o peso na balança ou reduz risco oncológico real?',
      step3: 'Explicação fisiológica (tecido adiposo, inflamação e eixo hormonal) e o que discutir com o médico.',
      note: '<strong>Leitura de mercado:</strong> ciência recente aplicada a um tema de alto interesse puxa o maior pico de alcance orgânico do perfil.'
    },
    {
      id: 'adesao',
      label: 'Adesão ao emagrecimento: saber o que fazer ≠ conseguir fazer',
      tag: 'Comportamento + Clínica',
      views: 30.1,
      viewsLabel: '30,1 mil',
      type: 'high',
      group: 'top',
      ratio: '9,4× acima da mediana (3,2 mil)',
      epTitle: 'Por que saber exatamente o que fazer não basta para emagrecer',
      step1: 'Evidências sobre regulação de apetite, adaptação metabólica e falha de dietas restritivas.',
      step2: 'Se quase todo mundo sabe o básico, por que a maioria abandona o plano nas primeiras semanas?',
      step3: 'Diferença entre força de vontade e fisiologia da adesão no tratamento clínico da obesidade.',
      note: '<strong>Leitura de mercado:</strong> valida diretamente o pilar "Emagrecimento sem mito" com altíssima identificação do público.'
    },
    {
      id: 'estresse-cancer',
      label: 'Estresse e câncer de mama',
      tag: 'Ciência + Prevenção',
      views: 20.5,
      viewsLabel: '20,5 mil',
      type: 'high',
      group: 'top',
      ratio: '6,4× acima da mediana (3,2 mil)',
      epTitle: 'Estresse crônico e câncer de mama: o que a fisiologia comprova',
      step1: 'Literatura recente ligando eixo HPA, cortisol sustentado e vigilância imunológica.',
      step2: 'O estresse "causa" câncer diretamente ou cria um ambiente biológico mais vulnerável?',
      step3: 'Separar alarmismo de mecanismo fisiológico real, com condutas práticas de sono e manejo.',
      note: '<strong>Leitura de mercado:</strong> confirma forte demanda por conexões claras entre estilo de vida, fisiologia e prevenção.'
    },
    {
      id: 'historias',
      label: 'Histórias de pacientes',
      tag: 'Humanização clínica (sigilo CFM)',
      views: 20.4,
      viewsLabel: '20,4 mil',
      type: 'story',
      group: 'top',
      ratio: '6,4× acima da mediana (3,2 mil)',
      epTitle: 'Bastidores clínicos: o ponto de virada em uma jornada real (com consentimento)',
      step1: 'Contextualizar o desafio inicial preservando sigilo e consentimento (Resolução CFM 2.336/2023).',
      step2: 'O que destravou a evolução clínica quando tentativas anteriores haviam falhado?',
      step3: 'Mostrar o raciocínio médico passo a passo, aproximando o espectador do consultório.',
      note: '<strong>Leitura de mercado:</strong> alimenta o pilar "Casos e bastidores clínicos" em Shorts e vlogs curtos.'
    },
    {
      id: 'bariatrica',
      label: 'Cirurgia bariátrica',
      tag: 'Passado cirúrgico',
      views: 12.5,
      viewsLabel: '12,5 mil',
      type: 'high',
      group: 'top',
      ratio: '3,9× acima da mediana (3,2 mil)',
      epTitle: 'A visão de quem já operou: quando a bariátrica faz sentido em 2026',
      step1: 'Comparativo baseado em evidências entre cirurgia bariátrica e terapias clínicas atuais.',
      step2: 'As novas canetas substituem a cirurgia ou cada abordagem tem indicação precisa?',
      step3: 'Autoridade rara do Dr. Paulo: quem veio da cirurgia e hoje trata obesidade com ciência fala sem viés.',
      note: '<strong>Leitura de mercado:</strong> sustenta exatamente o posicionamento proposto para o canal.'
    },
    {
      id: 'habitos',
      label: 'Exemplo dos hábitos do próprio médico',
      tag: 'Rotina real & Consistência',
      views: 11.4,
      viewsLabel: '11,4 mil',
      type: 'story',
      group: 'top',
      ratio: '3,6× acima da mediana (3,2 mil)',
      epTitle: 'Como um médico PhD em Fisiologia organiza treino, alimentação e longevidade',
      step1: 'Princípios fisiológicos que norteiam escolhas cotidianas (massa magra, proteína, sono).',
      step2: 'O que um especialista realmente pratica na rotina — e o que ele dispensa?',
      step3: 'Exemplo real sem radicalismo constrói confiança antes mesmo da primeira consulta.',
      note: '<strong>Leitura de mercado:</strong> ótimo combustível para Shorts recorrentes com baixo custo de produção.'
    },
    {
      id: 'media',
      label: 'Média geral dos 25 Reels analisados',
      tag: 'Referência da amostra',
      views: 6.9,
      viewsLabel: '6,9 mil',
      type: 'ref',
      group: 'contrast',
      ratio: 'Mais que o dobro da mediana (3,2 mil)',
      epTitle: 'Distribuição dos 25 Reels analisados',
      step1: 'A média (6,9 mil) é puxada para cima pelos vídeos de ciência recente e histórias humanas.',
      step2: 'O que acontece ao focar 100% da grade do YouTube nos temas acima da média?',
      step3: 'O canal já estreia com piso temático validado pela audiência atual.',
      note: '<strong>Leitura de mercado:</strong> usar os dados do Instagram reduz drasticamente o risco de testar temas no escuro.'
    },
    {
      id: 'mediana',
      label: 'Mediana dos 25 Reels analisados (~5% dos seguidores)',
      tag: 'Linha de base orgânica',
      views: 3.2,
      viewsLabel: '3,2 mil',
      type: 'ref',
      group: 'contrast',
      ratio: '5% da base de 60,2 mil seguidores',
      epTitle: 'Ponte entre o Instagram e o YouTube',
      step1: 'Metade dos Reels fica acima de 3,2 mil visualizações e metade abaixo.',
      step2: 'Como converter parte dessa audiência para episódios de 10 a 15 minutos?',
      step3: '1 carrossel de estudo no Instagram + 1–2 Shorts semanais apontando para o vídeo longo.',
      note: '<strong>Leitura de mercado:</strong> o Instagram atua como acelerador inicial de audiência qualificada no Ano 1.'
    },
    {
      id: 'motivacional',
      label: 'Frases motivacionais em texto sobre o vídeo, sem tema médico',
      tag: 'O que menos funcionou',
      views: 0.567,
      viewsLabel: '242 a 567',
      type: 'low',
      group: 'contrast',
      ratio: '53× a 125× abaixo do pico científico',
      epTitle: 'O que eliminar da estratégia no YouTube',
      step1: 'Posts motivacionais genéricos sem tema médico despencam para 242–567 views.',
      step2: 'Por que a audiência ignora? Porque segue o Dr. Paulo pela autoridade médica.',
      step3: 'Regra de ouro: todo vídeo (longo ou Short) precisa ter âncora científica ou clínica clara.',
      note: '<strong>Leitura de mercado:</strong> cortar conteúdo genérico mantém o posicionamento médico forte e atrai pacientes ideais.'
    }
  ];

  const BENCHMARK_CHANNELS = [
    { name: 'Dr. Marco Túlio Cavalcanti', region: 'BR', subsNum: 1180000, subsLabel: '1,18 mi', why: 'Médico brasileiro com alto retorno por vídeo (~131 mil views em média); mistura Shorts e longos.', url: 'https://www.youtube.com/@drmarcotuliocavalcanti' },
    { name: 'Planeta Intestino', region: 'BR', subsNum: 7330000, subsLabel: '7,33 mi', why: 'Domínio de um único tema no Brasil.', url: 'https://www.youtube.com/@planeta_intestino' },
    { name: 'FoundMyFitness', region: 'EN', subsNum: 710000, subsLabel: '710 mil', why: 'PhD, ciência e longevidade; Shorts divulgam os episódios longos.', url: 'https://www.youtube.com/@FoundMyFitness' },
    { name: 'Peter Attia MD', region: 'EN', subsNum: 1040000, subsLabel: '1,04 mi', why: 'Healthspan e longevidade em vídeos longos (~30 min).', url: 'https://www.youtube.com/c/peterattiamd' },
    { name: 'Vida Potencial', region: 'ES', subsNum: 1250000, subsLabel: '1,25 mi', why: '152 vídeos, entrevistas longas, ~161 mil views por vídeo.', url: 'https://www.youtube.com/@VidaPotencial' },
    { name: 'Dr. Hernández', region: 'ES', subsNum: 931000, subsLabel: '931 mil', why: 'Modelo Shorts em primeiro lugar (37 de 48 uploads recentes).', url: 'https://www.youtube.com/@dr.ahernandez' },
    { name: "The Doctor's Kitchen", region: 'EN', subsNum: 813000, subsLabel: '813 mil', why: 'Médico que traduz nutrição em prática.', url: 'https://www.youtube.com/@doctors_kitchen' },
    { name: 'Barbell Medicine', region: 'EN', subsNum: 76000, subsLabel: '76 mil', why: 'Evidência e fisiologia do exercício, próximo do PhD dele.', url: 'https://www.youtube.com/@BarbellMedicine' }
  ];

  const YT_2026 = {
    engines: {
      kicker: '01 · Algoritmo & Distribuição',
      title: 'Shorts e longos operam em motores separados',
      body: 'Um Short com desempenho fraco não prejudica o próximo vídeo longo. Uma análise da AIR com 18 mil canais sugere manter entre 25% e 40% de Shorts nos uploads totais para combinar descoberta rápida e construção de autoridade.',
      visual: `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.73rem;color:var(--text-secondary);">
          <span>Análise AIR (18 mil canais)</span>
          <strong>25% a 40% Shorts</strong>
        </div>
        <div class="ratio-bar">
          <div class="ratio-long">Longos · 60%–75%</div>
          <div class="ratio-short">Shorts · 25%–40%</div>
        </div>
      `,
      takeaway: '<strong>Aplicação na proposta:</strong> 1 longo por semana + 1 a 2 Shorts (recortes do episódio ou bastidores), sem receio de prejudicar o alcance dos longos.'
    },
    madeon: {
      kicker: '02 · Made on YouTube (set. 2026)',
      title: 'Novos recursos nativos favorecem séries médicas semanais',
      body: 'As atualizações anunciadas em setembro de 2026 reduzem o esforço de produção e trazem ferramentas diretas de otimização e proteção para médicos:',
      visual: `
        <ul style="margin:0;padding-left:18px;display:grid;gap:7px;font-size:0.86rem;color:var(--text-secondary);">
          <li><strong>Edição assistida por IA:</strong> acelera cortes limpos e adaptação de trechos para Shorts.</li>
          <li><strong>Testes A/B no YouTube Studio:</strong> valida títulos e miniaturas com dados reais desde o 1º episódio.</li>
          <li><strong>Proteção de imagem e voz:</strong> defesa adicional contra uso indevido da imagem do médico.</li>
          <li><strong>Shorts em temporadas e episódios:</strong> organiza séries semanais de forma estruturada.</li>
        </ul>
      `,
      takeaway: '<strong>Aplicação na proposta:</strong> ativar Testes A/B no Studio desde o lançamento e estruturar séries em temporadas.'
    },
    tvpodcast: {
      kicker: '03 · Hábito de Consumo',
      title: 'Podcast e TV: conversas longas em ascensão',
      body: 'O consumo do YouTube migra fortemente para a TV da sala e para conversas longas. Entrevistas estruturadas e aprofundamentos clínicos são os formatos que mais crescem.',
      visual: `
        <div class="stat-pair">
          <div class="mini-stat"><span>Fase 1 · Longo semanal</span><strong>10 a 15 min</strong></div>
          <div class="mini-stat"><span>Fase 2 · Podcast / Entrevistas</span><strong>40 a 60 min</strong></div>
        </div>
      `,
      takeaway: '<strong>Aplicação na proposta:</strong> consolidar o ritmo de 10–15 min na Fase 1 e evoluir para entrevistas longas (modelo Vida Potencial) na Fase 2.'
    },
    trust: {
      kicker: '04 · Credibilidade em Saúde',
      title: 'Programa de Fontes de Saúde & vantagem do CRM real',
      body: 'Canais de saúde no Brasil podem se candidatar como fonte nos recursos oficiais de saúde do YouTube. Em setembro de 2026, o governo notificou o YouTube sobre perfis que simulam médicos com IA — ampliando a vantagem competitiva de um médico real com CRM, RQE e PhD.',
      visual: `
        <div class="stat-pair">
          <div class="mini-stat"><span>YouTube Saúde Brasil</span><strong>Candidatura no Dia 1</strong></div>
          <div class="mini-stat"><span>Notificação set. 2026</span><strong>CRM real = diferencial</strong></div>
        </div>
      `,
      takeaway: '<strong>Aplicação na proposta:</strong> candidatar o canal ao programa de Fontes de Saúde desde o início e destacar credenciais verificáveis.'
    },
    monetization: {
      kicker: '05 · Modelo de Retorno (Ano 1)',
      title: 'Monetização por anúncios ficou mais exigente para canais novos',
      body: 'A regra de monetização subiu para 8.000 horas de exibição ou 20 milhões de views em Shorts (mantendo 1.000 inscritos). Isso reforça a decisão estratégica de não depender de AdSense no primeiro ano.',
      visual: `
        <div class="stat-pair">
          <div class="mini-stat"><span>Nova barra · Horas exibidas</span><strong class="tabular-nums">8.000 horas</strong></div>
          <div class="mini-stat"><span>Nova barra · Shorts (+1.000 insc.)</span><strong class="tabular-nums">20 milhões</strong></div>
        </div>
      `,
      takeaway: '<strong>Aplicação na proposta:</strong> medir sucesso nos primeiros 12 meses por autoridade clínica e captação de pacientes.'
    }
  };

  const PILLARS = [
    {
      id: 'estudo',
      tag: 'Pilar 01 · Fase 1',
      title: 'Estudo da semana',
      format: 'Longo de 10 a 15 min + Short',
      base: 'Base: Reels de estudos (até 30,2 mil views)',
      desc: 'Traduz um estudo científico recente em linguagem clara, explicando método, limitações e o que muda na prática clínica.',
      example: 'Ex.: "Novo estudo sobre tratamentos da obesidade e câncer de mama: o que a fisiologia explica"'
    },
    {
      id: 'emagrecimento',
      tag: 'Pilar 02 · Fase 1',
      title: 'Emagrecimento sem mito',
      format: 'Longo explicativo (adesão, canetas e massa magra, gordura abdominal)',
      base: 'Base: Adesão (30,1 mil views)',
      desc: 'Aborda os temas mais buscados sobre obesidade com rigor científico — adesão, preservação muscular com canetas, gordura visceral e bariátrica.',
      example: 'Ex.: "Adesão ao emagrecimento: por que saber o que fazer não significa conseguir fazer"'
    },
    {
      id: 'longevidade',
      tag: 'Pilar 03 · Fase 1',
      title: 'Longevidade e performance',
      format: 'Série em temporadas',
      base: 'Base: Alinha com Peter Attia e FoundMyFitness',
      desc: 'Conteúdo seriado em temporadas (aproveitando o novo recurso de temporadas/episódios) focado em healthspan, exercício e metabolismo.',
      example: 'Ex.: "Temporada 1 · Pilares fisiológicos da longevidade e preservação de massa magra"'
    },
    {
      id: 'casos',
      tag: 'Pilar 04 · Fase 1',
      title: 'Casos e bastidores clínicos',
      format: 'Shorts e vlog curto',
      base: 'Base: Histórias de pacientes e hábitos (11,4k a 20,4k)',
      desc: 'Humanização com ética CFM: rotina do médico, hábitos reais e aprendizados clínicos (sempre com consentimento e sigilo).',
      example: 'Ex.: "Bastidores do consultório e hábitos diários de um médico PhD em Fisiologia"'
    },
    {
      id: 'entrevistas',
      tag: 'Pilar 05 · Fase 2',
      title: 'Entrevistas (Fase 2)',
      format: 'Podcast de 40 a 60 min',
      base: 'Base: Modelo Vida Potencial (~161 mil views/vídeo)',
      desc: 'Conversas aprofundadas com médicos e pesquisadores após consolidar a rotina semanal da Fase 1, pensadas para TV e cortes em Shorts.',
      example: 'Ex.: "Conversa de 50 min sobre metabolismo e prevenção + 1–2 Shorts de divulgação"'
    }
  ];

  const CADENCE = {
    weekly: {
      flow: [
        { k: 'Principal', t: '1 Vídeo Longo', d: '10–15 min (Estudo da semana ou Emagrecimento sem mito).' },
        { k: 'Descoberta', t: '1 a 2 Shorts', d: 'Corte forte do episódio longo ou bastidores clínicos.' },
        { k: 'Instagram', t: '1 Carrossel de Estudo', d: 'Resumo no @drpaulosfguimaraes puxando audiência para o YouTube.' },
        { k: 'Otimização', t: 'Teste A/B + Saúde', d: 'Testar títulos/miniaturas no Studio e candidatar a Fontes de Saúde.' }
      ],
      proj: [['52', 'Vídeos longos / ano'], ['78–104', 'Shorts / ano'], ['52', 'Carrosséis IG / ano']],
      note: 'Ritmo inicial recomendado: cria um acervo expressivo de autoridade em 12 meses e acelera o aprendizado nos testes A/B.'
    },
    biweekly: {
      flow: [
        { k: 'A cada 14 dias', t: '1 Vídeo Longo', d: '10–15 min com gravação em lote para preservar agenda clínica.' },
        { k: 'Semanal', t: '1 Short', d: 'Mantém constância semanal no motor separado de Shorts.' },
        { k: 'A cada 14 dias', t: '1 Carrossel de Estudo', d: 'Sincronizado com a estreia de cada vídeo longo no Instagram.' },
        { k: 'Otimização', t: 'Teste A/B + Saúde', d: 'Iteração quinzenal de títulos/miniaturas no YouTube Studio.' }
      ],
      proj: [['26', 'Vídeos longos / ano'], ['52', 'Shorts / ano'], ['26', 'Carrosséis IG / ano']],
      note: 'Alternativa sustentável caso a agenda médica exija menos volume no início — consistência real supera picos esporádicos.'
    }
  };

  const DECISIONS = [
    { id: 'dec-1', text: 'Confirmar o posicionamento e o nome do canal', ph: 'Ex.: Dr. Paulo Guimarães · Ciência, Emagrecimento e Longevidade' },
    { id: 'dec-2', text: 'Escolher o ritmo: 1 longo por semana ou quinzenal', ph: 'Ex.: Semanal (1 longo + 1–2 Shorts) a partir de...' },
    { id: 'dec-3', text: 'Definir quem edita e quem cuida de miniaturas e títulos', ph: 'Ex.: Responsável pela edição, thumbnails e testes A/B...' },
    { id: 'dec-4', text: 'Listar os 10 primeiros temas, partindo dos Reels que mais funcionaram', ph: 'Ex.: Obesidade e câncer de mama, adesão, estresse, bariátrica...' },
    { id: 'dec-5', text: 'Candidatar o canal ao programa de fontes de saúde do YouTube', ph: 'Ex.: Documentação CRM/RQE e site oficial...' },
    { id: 'dec-6', text: 'Validar com os 3 canais brasileiros os vídeos de melhor desempenho (benchmark detalhado)', ph: 'Ex.: Top vídeos de Dr. Marco Túlio, Planeta Intestino + 3º BR...' }
  ];

  /* ------------------------------------------------------------------------
     2. Reels Chart & Translator
     ------------------------------------------------------------------------ */

  let reelFilter = 'all';
  let selectedReel = REELS_DATA[0].id;

  function renderReels() {
    const container = document.getElementById('reel-bars');
    if (!container) return;

    const list = REELS_DATA.filter((r) => {
      if (reelFilter === 'all') return true;
      if (reelFilter === 'top') return r.group === 'top';
      return r.group === 'contrast' || r.id === 'obesidade-cancer' || r.id === 'adesao';
    });

    if (!list.some((r) => r.id === selectedReel)) selectedReel = list[0].id;
    container.innerHTML = '';

    list.forEach((r) => {
      const pct = Math.max(2.2, (r.views / 30.2) * 100);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `reel-row${r.id === selectedReel ? ' is-selected' : ''}`;
      btn.innerHTML = `
        <div class="reel-row-top">
          <span>
            <span class="reel-title">${r.label}</span>
            <span class="reel-tag">${r.tag}</span>
          </span>
          <span class="reel-views tabular-nums">${r.viewsLabel}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill bar-fill--${r.type}" style="width:${pct.toFixed(1)}%"></div>
        </div>
      `;
      btn.addEventListener('click', () => {
        selectedReel = r.id;
        renderReels();
      });
      container.appendChild(btn);
    });

    const cur = REELS_DATA.find((r) => r.id === selectedReel) || list[0];
    document.getElementById('anatomy-title').textContent = cur.epTitle;
    document.getElementById('anatomy-metric').textContent = `${cur.viewsLabel} views no Instagram · ${cur.ratio}`;
    document.getElementById('anatomy-steps').innerHTML = `
      <div class="anatomy-step"><span>1. Um estudo / evidência</span><p>${cur.step1}</p></div>
      <div class="anatomy-step"><span>2. Uma pergunta forte</span><p>${cur.step2}</p></div>
      <div class="anatomy-step"><span>3. Uma explicação clínica</span><p>${cur.step3}</p></div>
    `;
    document.getElementById('anatomy-note').innerHTML = cur.note;
  }

  /* ------------------------------------------------------------------------
     3. Benchmark Table
     ------------------------------------------------------------------------ */

  let benchRegion = 'all';
  let benchSort = 'default';

  function renderBenchmark() {
    const tbody = document.getElementById('bench-tbody');
    if (!tbody) return;

    let rows = BENCHMARK_CHANNELS.filter((c) => benchRegion === 'all' || c.region === benchRegion);
    if (benchSort === 'desc') rows = [...rows].sort((a, b) => b.subsNum - a.subsNum);
    if (benchSort === 'asc') rows = [...rows].sort((a, b) => a.subsNum - b.subsNum);

    const maxLog = Math.log10(7330000);
    const minLog = Math.log10(50000);

    tbody.innerHTML = rows
      .map((c) => {
        const pct = Math.max(8, Math.min(100, ((Math.log10(c.subsNum) - minLog) / (maxLog - minLog)) * 100));
        return `
          <tr>
            <td>
              <a class="channel-link" href="${c.url}" target="_blank" rel="noopener noreferrer">${c.name} ↗</a>
              <span class="region-tag region-tag--${c.region.toLowerCase()}">${c.region}</span>
            </td>
            <td>
              <strong class="tabular-nums" style="font-family:var(--font-mono);font-size:0.84rem;">${c.subsLabel}</strong>
              <div class="subs-bar-track"><div class="subs-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
            </td>
            <td style="color:var(--text-secondary);">${c.why}</td>
          </tr>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     4. YouTube 2026 Dossier
     ------------------------------------------------------------------------ */

  function renderYt2026(key) {
    const d = YT_2026[key];
    const box = document.getElementById('yt-dossier-detail');
    if (!d || !box) return;
    box.innerHTML = `
      <div>
        <div class="dossier-detail-kicker">${d.kicker}</div>
        <h3>${d.title}</h3>
        <p>${d.body}</p>
        <div class="dossier-visual">${d.visual}</div>
      </div>
      <div class="dossier-takeaway">${d.takeaway}</div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Pillars & Cadence Simulator
     ------------------------------------------------------------------------ */

  let selectedPillar = PILLARS[0].id;

  function renderPillars() {
    const grid = document.getElementById('pillars-grid');
    const bar = document.getElementById('pillar-detail-bar');
    if (!grid || !bar) return;

    grid.innerHTML = '';
    PILLARS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pillar-card${p.id === selectedPillar ? ' is-selected' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(p.id === selectedPillar));
      btn.innerHTML = `
        <div>
          <span class="pillar-tag">${p.tag}</span>
          <h3>${p.title}</h3>
          <p>${p.format}</p>
        </div>
        <div class="pillar-evidence">${p.base}</div>
      `;
      btn.addEventListener('click', () => {
        selectedPillar = p.id;
        renderPillars();
      });
      grid.appendChild(btn);
    });

    const cur = PILLARS.find((p) => p.id === selectedPillar) || PILLARS[0];
    bar.innerHTML = `
      <div>
        <h4>${cur.title} · ${cur.format}</h4>
        <p>${cur.desc}</p>
      </div>
      <div class="pillar-example-box">
        <span>Exemplo de pauta alinhada ao estudo</span>
        <strong>${cur.example}</strong>
      </div>
    `;
  }

  function renderCadence(mode) {
    const cfg = CADENCE[mode];
    if (!cfg) return;
    document.getElementById('cadence-flow').innerHTML = cfg.flow
      .map((s) => `<div class="flow-step"><span>${s.k}</span><strong>${s.t}</strong><p>${s.d}</p></div>`)
      .join('');
    document.getElementById('cadence-proj').innerHTML = cfg.proj
      .map(([n, l]) => `<div class="proj-box"><strong class="tabular-nums">${n}</strong><span>${l}</span></div>`)
      .join('');
    document.getElementById('cadence-note').textContent = cfg.note;
  }

  /* ------------------------------------------------------------------------
     6. CFM Checklist & Meeting Decisions
     ------------------------------------------------------------------------ */

  function initCfm() {
    const chks = Array.from(document.querySelectorAll('.cfm-chk'));
    const status = document.getElementById('cfm-status');
    const txt = document.getElementById('cfm-txt');
    const badge = document.getElementById('cfm-badge');
    const update = () => {
      const done = chks.filter((c) => c.checked).length;
      const ok = done === chks.length;
      txt.textContent = `${done} de ${chks.length} itens verificados`;
      badge.textContent = ok ? 'Apto CFM ✓' : 'Em revisão';
      status.classList.toggle('is-ready', ok);
    };
    chks.forEach((c) => c.addEventListener('change', update));
    update();
  }

  const STORAGE_KEY = 'drpaulo_estudo_decisoes_v3';

  function loadDec() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveDec(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function renderDecisions() {
    const grid = document.getElementById('decisions-grid');
    if (!grid) return;
    const state = loadDec();
    grid.innerHTML = '';

    DECISIONS.forEach((d, idx) => {
      const entry = state[d.id] || { done: false, note: '' };
      const card = document.createElement('div');
      card.className = `decision-card${entry.done ? ' is-done' : ''}`;

      const top = document.createElement('div');
      top.className = 'decision-top';
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.id = d.id;
      chk.checked = Boolean(entry.done);
      const lbl = document.createElement('label');
      lbl.htmlFor = d.id;
      lbl.textContent = `0${idx + 1}. ${d.text}`;
      top.append(chk, lbl);

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'decision-input';
      input.placeholder = d.ph;
      input.value = entry.note || '';

      chk.addEventListener('change', () => {
        const cur = loadDec();
        cur[d.id] = { done: chk.checked, note: input.value };
        saveDec(cur);
        card.classList.toggle('is-done', chk.checked);
        updateDecProgress();
      });

      input.addEventListener('input', () => {
        const cur = loadDec();
        cur[d.id] = { done: chk.checked, note: input.value };
        saveDec(cur);
      });

      card.append(top, input);
      grid.appendChild(card);
    });
    updateDecProgress();
  }

  function updateDecProgress() {
    const state = loadDec();
    const done = DECISIONS.filter((d) => state[d.id]?.done).length;
    document.getElementById('dec-count').textContent = `${done} de ${DECISIONS.length} decisões alinhadas`;
    document.getElementById('dec-fill').style.width = `${(done / DECISIONS.length) * 100}%`;
  }

  /* ------------------------------------------------------------------------
     7. Theme, Scroll Spy & Presentation Slide Mode
     ------------------------------------------------------------------------ */

  const sections = Array.from(document.querySelectorAll('.report-section'));
  const navLinks = Array.from(document.querySelectorAll('.chapter-link'));
  let isPresentation = false;
  let slideIdx = 0;

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('icon-moon').style.display = theme === 'dark' ? 'none' : 'block';
    document.getElementById('icon-sun').style.display = theme === 'dark' ? 'block' : 'none';
    try {
      localStorage.setItem('drpaulo_report_theme', theme);
    } catch {}
  }

  function updateProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;
    if (isPresentation) {
      bar.style.width = `${((slideIdx + 1) / sections.length) * 100}%`;
      return;
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? `${Math.min(100, Math.max(0, (window.scrollY / max) * 100))}%` : '0%';
  }

  function showSlide(idx) {
    slideIdx = Math.max(0, Math.min(sections.length - 1, idx));
    sections.forEach((s, i) => s.classList.toggle('is-current-slide', i === slideIdx));
    const main = document.getElementById('report-main');
    if (main) main.scrollTop = 0;

    document.getElementById('deck-prev').disabled = slideIdx === 0;
    document.getElementById('deck-next').disabled = slideIdx === sections.length - 1;
    const title = (sections[slideIdx].dataset.slideTitle || '').replace(/^\d+\s*·\s*/, '');
    document.getElementById('deck-counter').textContent = `0${slideIdx + 1} / 0${sections.length} · ${title}`;
    document.querySelectorAll('.deck-dot').forEach((d, i) => d.classList.toggle('is-active', i === slideIdx));
    updateProgress();
  }

  function setPresentation(enabled) {
    isPresentation = enabled;
    document.body.classList.toggle('presentation-mode', enabled);
    document.getElementById('btn-presentation').setAttribute('aria-pressed', String(enabled));
    document.getElementById('pres-label').textContent = enabled ? 'Modo Leitura' : 'Apresentar';

    if (enabled) {
      const activeIdx = navLinks.findIndex((l) => l.classList.contains('is-active'));
      showSlide(activeIdx >= 0 ? activeIdx : 0);
    } else {
      sections.forEach((s) => s.classList.remove('is-current-slide'));
      sections[0]?.classList.add('is-current-slide');
      sections[slideIdx]?.scrollIntoView({ behavior: 'auto', block: 'start' });
      updateProgress();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    let savedTheme = 'light';
    try {
      savedTheme = localStorage.getItem('drpaulo_report_theme') || 'light';
    } catch {}
    setTheme(savedTheme);

    renderReels();
    renderBenchmark();
    renderYt2026('engines');
    renderPillars();
    renderCadence('weekly');
    initCfm();
    renderDecisions();

    // Render slide dots
    const dotsEl = document.getElementById('deck-dots');
    sections.forEach((sec, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `deck-dot${idx === 0 ? ' is-active' : ''}`;
      dot.title = sec.dataset.slideTitle || `Slide ${idx + 1}`;
      dot.setAttribute('aria-label', `Ir para ${dot.title}`);
      dot.addEventListener('click', () => showSlide(idx));
      dotsEl.appendChild(dot);
    });

    // Reel filters
    document.querySelectorAll('[data-reel-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        reelFilter = b.dataset.reelFilter;
        document.querySelectorAll('[data-reel-filter]').forEach((x) => {
          x.classList.toggle('is-active', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        renderReels();
      });
    });

    // Benchmark region + sort
    document.querySelectorAll('[data-region]').forEach((b) => {
      b.addEventListener('click', () => {
        benchRegion = b.dataset.region;
        document.querySelectorAll('[data-region]').forEach((x) => {
          x.classList.toggle('is-active', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        renderBenchmark();
      });
    });
    document.getElementById('bench-sort')?.addEventListener('change', (e) => {
      benchSort = e.target.value;
      renderBenchmark();
    });

    // YouTube 2026 tabs
    document.querySelectorAll('[data-yt]').forEach((t) => {
      t.addEventListener('click', () => {
        document.querySelectorAll('[data-yt]').forEach((x) => {
          x.classList.toggle('is-active', x === t);
          x.setAttribute('aria-selected', String(x === t));
        });
        renderYt2026(t.dataset.yt);
      });
    });

    // Cadence chips
    document.querySelectorAll('[data-cadence]').forEach((c) => {
      c.addEventListener('click', () => {
        document.querySelectorAll('[data-cadence]').forEach((x) => {
          x.classList.toggle('is-active', x === c);
          x.setAttribute('aria-selected', String(x === c));
        });
        renderCadence(c.dataset.cadence);
      });
    });

    // Decision buttons
    document.getElementById('btn-copy-decisions')?.addEventListener('click', async () => {
      const state = loadDec();
      const lines = ['Resumo de Decisões — Estudo de Caso: Dr. Paulo Guimarães no YouTube (2026)', ''];
      DECISIONS.forEach((d, i) => {
        const e = state[d.id] || { done: false, note: '' };
        lines.push(`${e.done ? '[x]' : '[ ]'} ${i + 1}. ${d.text}${e.note?.trim() ? ' — ' + e.note.trim() : ''}`);
      });
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        const fb = document.getElementById('copy-feedback');
        fb?.classList.add('is-visible');
        setTimeout(() => fb?.classList.remove('is-visible'), 2200);
      } catch {
        window.prompt('Copie o resumo abaixo:', lines.join('\n'));
      }
    });
    document.getElementById('btn-reset-decisions')?.addEventListener('click', () => {
      saveDec({});
      renderDecisions();
    });

    // Header actions
    document.getElementById('btn-theme')?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
    document.getElementById('btn-print')?.addEventListener('click', () => window.print());
    document.getElementById('btn-presentation')?.addEventListener('click', () => setPresentation(!isPresentation));
    document.getElementById('deck-prev')?.addEventListener('click', () => showSlide(slideIdx - 1));
    document.getElementById('deck-next')?.addEventListener('click', () => showSlide(slideIdx + 1));
    document.getElementById('deck-exit')?.addEventListener('click', () => setPresentation(false));

    // Scroll spy
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (isPresentation) return;
          entries.forEach((en) => {
            if (en.isIntersecting) {
              navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === en.target.id));
            }
          });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
      );
      sections.forEach((s) => obs.observe(s));
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setPresentation(!isPresentation);
      } else if (isPresentation) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); showSlide(slideIdx + 1); }
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); showSlide(slideIdx - 1); }
        if (e.key === 'Escape') { e.preventDefault(); setPresentation(false); }
      }
    });

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  });
})();
