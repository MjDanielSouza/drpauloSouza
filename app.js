/* ==========================================================================
   Dr. Paulo Guimarães — Protótipo de Canal YouTube & Estudo de Caso (2026)
   Interactive Channel Experience, Studio A/B Modal, Search & Presentation
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Case Study & Channel Mockup Data
     ------------------------------------------------------------------------ */

  const TABS_ORDER = ['inicio', 'videos', 'shorts', 'playlists', 'referencias', 'sobre', 'decisoes'];

  const EPISODES_DATA = [
    {
      id: 'ep-trailer',
      featuredOnHome: false,
      pillar: 'Emagrecimento sem mito',
      duration: '12:40',
      img: './assets/dr-paulo-thumb-jaleco.jpg',
      lightOverlay: true,
      origin: 'Posicionamento sugerido · Trailer do Canal',
      titleA: 'Da sala de cirurgia ao PhD em Fisiologia: como a ciência trata a obesidade hoje',
      thumbA: 'Da sala de cirurgia ao PhD em Fisiologia: obesidade com ciência',
      titleB: 'O que um ex-cirurgião PhD em Fisiologia vê diferente no emagrecimento?',
      thumbB: 'Cirurgia, PhD e Nutrologia: o que realmente funciona',
      step1: 'Apresentar a trajetória clínica real (UFPR, PUC-PR, Cirurgia e Nutrologia RQE 2451) como credencial científica.',
      step2: 'Por que tantos pacientes fazem tudo "certo" na teoria e continuam travados na prática?',
      step3: 'Explicar a filosofia do canal: 1 vídeo longo/semana traduzindo estudos recentes em conduta médica responsável.',
      cfm: 'CRM/RQE visíveis na tela e descrição · Zero promessa de resultado · Caráter estritamente educativo.'
    },
    {
      id: 'ep-obesidade-mama',
      featuredOnHome: true,
      pillar: 'Estudo da semana',
      duration: '13:45',
      img: './assets/dr-paulo-thumb-jaleco.jpg',
      lightOverlay: true,
      origin: 'Base: Reel de 30,2 mil views (pico da amostra)',
      titleA: 'Novo estudo: tratamentos da obesidade e risco de câncer de mama — o que a ciência mostra',
      thumbA: 'Obesidade e câncer de mama: o novo estudo',
      titleB: 'Tratar a obesidade reduz o risco de câncer de mama? Análise do novo estudo',
      thumbB: 'Novo estudo: obesidade e câncer de mama',
      step1: 'Desenho e achados principais do estudo recente sobre tratamentos da obesidade e incidência de câncer de mama.',
      step2: 'O benefício vem apenas do peso na balança ou da mudança metabólica e inflamatória?',
      step3: 'Fisiologia do tecido adiposo, inflamação crônica e como discutir prevenção com o médico assistente.',
      cfm: 'Análise crítica de literatura médica sem prometer cura ou prevenção garantida.'
    },
    {
      id: 'ep-adesao',
      featuredOnHome: true,
      pillar: 'Emagrecimento sem mito',
      duration: '14:18',
      img: './assets/dr-paulo-thumb-mesa.jpg',
      lightOverlay: false,
      origin: 'Base: Reel de 30,1 mil views',
      titleA: 'Adesão ao emagrecimento: por que saber o que fazer não significa conseguir fazer',
      thumbA: 'Saber o que fazer ≠ conseguir fazer',
      titleB: 'Por que quase toda dieta falha depois de 3 semanas? A fisiologia da adesão',
      thumbB: 'A fisiologia real da adesão ao emagrecimento',
      step1: 'Dados clínicos sobre regulação neuroendócrina do apetite, adaptação metabólica e abandono de planos restritivos.',
      step2: 'Se o problema fosse só falta de informação, quem sabe o básico já teria emagrecido?',
      step3: 'Como substituir culpa por estratégia clínica sustentável no consultório de nutrologia.',
      cfm: 'Linguagem empática baseada em evidências · Sem prescrição genérica individual.'
    },
    {
      id: 'ep-estresse-mama',
      featuredOnHome: true,
      pillar: 'Estudo da semana',
      duration: '11:52',
      img: './assets/thumb-estudo.jpg',
      lightOverlay: false,
      origin: 'Base: Reel de 20,5 mil views',
      titleA: 'Estresse crônico e câncer de mama: o que a fisiologia comprova (e o que é mito)',
      thumbA: 'Estresse e câncer de mama: o que é real',
      titleB: 'O estresse crônico aumenta o risco de câncer de mama? Explicação fisiológica',
      thumbB: 'Cortisol, estresse e risco oncológico',
      step1: 'Revisão objetiva de estudos conectando eixo HPA, cortisol sustentado e vigilância imune.',
      step2: 'O estresse "causa" câncer diretamente ou altera o terreno biológico de vulnerabilidade?',
      step3: 'Separar alarmismo de fisiologia real, com pilares práticos de sono, carga alostática e acompanhamento.',
      cfm: 'Sem sensacionalismo na miniatura · Clareza científica alinhada ao YouTube Saúde.'
    },
    {
      id: 'ep-canetas-massa',
      featuredOnHome: true,
      pillar: 'Longevidade e performance',
      duration: '15:10',
      img: './assets/thumb-longevidade.jpg',
      lightOverlay: false,
      origin: 'Base: Pilar Emagrecimento sem mito + Longevidade',
      titleA: 'Canetas emagrecedoras, massa magra e gordura abdominal: como proteger o músculo',
      thumbA: 'Canetas e massa magra: o que vigiar',
      titleB: 'Como emagrecer preservando massa muscular? Proteína, força e fisiologia',
      thumbB: 'Emagrecer sem perder músculo',
      step1: 'O que estudos de composição corporal mostram sobre perda de massa magra durante déficits intensos.',
      step2: 'Perder peso rápido perdendo músculo melhora ou piora sua longevidade metabólica?',
      step3: 'Tripé clínico: aporte proteico adequado, treino resistido e acompanhamento médico (sem citar marcas).',
      cfm: 'Resolução CFM 2.336/2023: discussão fisiológica sem endossar marcas de medicamentos ou suplementos.'
    },
    {
      id: 'ep-bariatrica',
      featuredOnHome: false,
      pillar: 'Emagrecimento sem mito',
      duration: '13:20',
      img: './assets/dr-paulo-thumb-jaleco.jpg',
      lightOverlay: true,
      origin: 'Base: Reel de 12,5 mil views · Passado cirúrgico',
      titleA: 'Cirurgia bariátrica em 2026: a visão clínica de um médico que já operou',
      thumbA: 'Cirurgia bariátrica: a visão de quem já operou',
      titleB: 'Quando a bariátrica faz sentido — e quando o tratamento clínico é melhor?',
      thumbB: 'Bariátrica vs. tratamento clínico',
      step1: 'Comparativo de desfechos de longo prazo entre cirurgia bariátrica e terapias clínicas atuais.',
      step2: 'As novas opções clínicas aposentaram a cirurgia ou cada caso exige indicação precisa?',
      step3: 'Posicionamento único do Dr. Paulo: autoridade cirúrgica somada à prática moderna em nutrologia.',
      cfm: 'Decisão terapêutica sempre individualizada em consulta · Sem viés comercial.'
    },
    {
      id: 'ep-longevidade-s01',
      featuredOnHome: false,
      pillar: 'Longevidade e performance',
      duration: '16:05',
      img: './assets/thumb-longevidade.jpg',
      lightOverlay: false,
      origin: 'Alinhado a Peter Attia MD & FoundMyFitness',
      titleA: 'Temporada Longevidade (Ep. 1): os 4 marcadores fisiológicos que preveem autonomia',
      thumbA: 'Longevidade: os 4 marcadores que importam',
      titleB: 'Healthspan na prática: o que a fisiologia do exercício prioriza após os 40',
      thumbB: 'Healthspan após os 40: fisiologia pura',
      step1: 'Conceito de healthspan (anos com autonomia) e evidências de VO2 máx., força e massa muscular.',
      step2: 'Por que exames de rotina "normais" nem sempre significam envelhecimento saudável?',
      step3: 'Abertura de série em temporadas pensada para consumo na TV e maratonas de playlist.',
      cfm: 'Conteúdo educativo sobre marcadores de saúde sem prescrição de protocolos fechados.'
    },
    {
      id: 'ep-casos-bastidores',
      featuredOnHome: false,
      pillar: 'Casos e bastidores',
      duration: '10:35',
      img: './assets/dr-paulo-thumb-mesa.jpg',
      lightOverlay: false,
      origin: 'Base: Reels de histórias e hábitos (11,4k–20,4k)',
      titleA: 'Bastidores do consultório: o que destravou um caso real de platô metabólico',
      thumbA: 'Bastidores clínicos: destravando o platô',
      titleB: 'Caso clínico (anonimizado): por que comer menos não funcionou para este paciente',
      thumbB: 'Caso clínico: quando comer menos trava',
      step1: 'Apresentação didática de um padrão clínico recorrente (anonimizado, estilo Barbell Medicine).',
      step2: 'O que estava oculto no sono, na composição corporal e na adesão semanal?',
      step3: 'Raciocínio médico passo a passo demonstrando o valor da avaliação nutrológica individual.',
      cfm: 'Consentimento formal e sigilo absoluto do paciente · Sem promessa de resultado replicável.'
    },
    {
      id: 'ep-podcast-fase2',
      featuredOnHome: false,
      pillar: 'Entrevistas (Fase 2)',
      duration: '48:20',
      img: './assets/thumb-podcast.jpg',
      lightOverlay: false,
      origin: 'Fase 2 · Modelo Vida Potencial (~161k views/vídeo)',
      titleA: 'Podcast Fase 2 · Oncologia, obesidade e exercício: conversa longa de 45 minutos',
      thumbA: 'Fase 2 · Entrevistas longas para TV',
      titleB: 'Conversa aberta com especialista: prevenção metabólica na prática clínica',
      thumbB: 'Podcast Médico · 45 min de ciência aplicada',
      step1: 'Formato previsto para a Fase 2 após consolidar o ritmo semanal da Fase 1.',
      step2: 'Conversas de 40 a 60 minutos pensadas para quem assiste ao YouTube na TV da sala.',
      step3: 'Cada episódio longo gera 2 a 3 Shorts cirúrgicos de divulgação (modelo Arthur Brooks / FoundMyFitness).',
      cfm: 'Curadoria de convidados médicos/pesquisadores qualificados · Independência editorial total.'
    }
  ];

  const SHORTS_DATA = [
    {
      season: 'T01 · E01',
      hook: 'Saber o que comer não basta — entenda em 45s',
      title: 'Corte do Episódio: a fisiologia da adesão ao emagrecimento',
      meta: 'Base IG: 30,1 mil views · Divulgação do longo',
      img: './assets/dr-paulo-consultorio.jpg',
      linkedEp: 'ep-adesao'
    },
    {
      season: 'T01 · E02',
      hook: 'O estudo novo que todo médico está comentando',
      title: 'Obesidade e câncer de mama: 1 dado que muda a conversa',
      meta: 'Base IG: 30,2 mil views · Estudo da semana',
      img: './assets/dr-paulo-jaleco.jpg',
      linkedEp: 'ep-obesidade-mama'
    },
    {
      season: 'T01 · E03',
      hook: 'O que eu realmente faço na minha rotina (sem radicalismo)',
      title: 'Hábitos do próprio médico: proteína, treino e constância',
      meta: 'Base IG: 11,4 mil views · Bastidores reais',
      img: './assets/thumb-longevidade.jpg',
      linkedEp: 'ep-longevidade-s01'
    },
    {
      season: 'T01 · E04',
      hook: 'A virada silenciosa de uma paciente no consultório',
      title: 'História clínica (com consentimento e sigilo CFM)',
      meta: 'Base IG: 20,4 mil views · Conexão humana',
      img: './assets/thumb-emagrecimento.jpg',
      linkedEp: 'ep-casos-bastidores'
    },
    {
      season: 'T01 · E05',
      hook: 'Como um ex-cirurgião enxerga a bariátrica hoje',
      title: 'Cirurgia bariátrica vs. tratamento clínico em 50s',
      meta: 'Base IG: 12,5 mil views · Autoridade única',
      img: './assets/dr-paulo-consultorio.jpg',
      linkedEp: 'ep-bariatrica'
    }
  ];

  const REELS_DIAG = [
    {
      id: 'r-obesidade',
      name: 'Estudo novo: tratamentos da obesidade e câncer de mama',
      views: 30.2,
      label: '30,2 mil',
      kind: 'science',
      ratio: '9,4× acima da mediana (3,2 mil)',
      s1: 'Resumo claro do estudo recente ligando tratamento da obesidade e desfechos em câncer de mama.',
      s2: 'Tratar obesidade muda apenas a estética ou altera o risco oncológico real?',
      s3: 'Fisiologia do tecido adiposo e implicações práticas no consultório.'
    },
    {
      id: 'r-adesao',
      name: 'Adesão ao emagrecimento: saber o que fazer ≠ conseguir fazer',
      views: 30.1,
      label: '30,1 mil',
      kind: 'science',
      ratio: '9,4× acima da mediana (3,2 mil)',
      s1: 'Evidências de neurobiologia do apetite e adaptação metabólica.',
      s2: 'Se quase todo mundo sabe o básico, por que a maioria desiste?',
      s3: 'Trocar culpa por plano clínico sustentável — pilar Emagrecimento sem mito.'
    },
    {
      id: 'r-estresse',
      name: 'Estresse e câncer de mama',
      views: 20.5,
      label: '20,5 mil',
      kind: 'science',
      ratio: '6,4× acima da mediana (3,2 mil)',
      s1: 'Literatura sobre eixo HPA, cortisol sustentado e resposta imune.',
      s2: 'O estresse causa câncer ou enfraquece a vigilância biológica?',
      s3: 'Esclarecimento sem alarmismo + condutas de sono e estilo de vida.'
    },
    {
      id: 'r-pacientes',
      name: 'Histórias de pacientes (com sigilo) e hábitos do médico',
      views: 20.4,
      label: '11,4k a 20,4k',
      kind: 'human',
      ratio: '3,6× a 6,4× acima da mediana',
      s1: 'Histórias reais humanizam a medicina quando respeitam consentimento e sigilo CFM.',
      s2: 'Como o médico aplica na própria vida o que ensina no consultório?',
      s3: 'Formato direto para Shorts e vlogs curtos (Pilar Casos e bastidores).'
    },
    {
      id: 'r-bariatrica',
      name: 'Cirurgia bariátrica',
      views: 12.5,
      label: '12,5 mil',
      kind: 'science',
      ratio: '3,9× acima da mediana',
      s1: 'Comparativo baseado em evidências entre abordagem cirúrgica e clínica.',
      s2: 'Quando operar e quando tratar clinicamente com nutrologia?',
      s3: 'Reforça o posicionamento único de quem operou e hoje trata obesidade com ciência.'
    },
    {
      id: 'r-media',
      name: 'Média / Mediana dos 25 Reels analisados',
      views: 6.9,
      label: '6,9k / 3,2k',
      kind: 'ref',
      ratio: 'Mediana = 5% dos 60,2 mil seguidores',
      s1: 'A média (6,9k) é mais que o dobro da mediana (3,2k) graças aos temas científicos.',
      s2: 'Como migrar esse público para vídeos longos de 10–15 minutos?',
      s3: '1 carrossel de estudo no Instagram + Shorts levando direto ao episódio da semana.'
    },
    {
      id: 'r-motivacional',
      name: 'Frases motivacionais em texto sobre o vídeo, sem tema médico',
      views: 0.567,
      label: '242 a 567',
      kind: 'low',
      ratio: 'O que menos funcionou (53× a 125× abaixo do pico)',
      s1: 'Conteúdo genérico sem âncora médica perde tração imediatamente.',
      s2: 'O que cortar do YouTube desde o dia 1?',
      s3: 'Zero vídeos motivacionais soltos: toda pauta nasce de estudo, fisiologia ou prática clínica.'
    }
  ];

  const PLAYLISTS_DATA = [
    {
      title: 'Estudo da semana',
      count: 'Longo 10–15 min + Short',
      phase: 'Fase 1',
      desc: 'Ciência recente explicada em linguagem simples, traduzida em conduta clínica.',
      base: 'Base: Reels de estudos (até 30,2 mil views)',
      img: './assets/thumb-estudo.jpg'
    },
    {
      title: 'Emagrecimento sem mito',
      count: 'Longo explicativo',
      phase: 'Fase 1',
      desc: 'Adesão, canetas e preservação de massa magra, gordura abdominal e bariátrica.',
      base: 'Base: Reel de adesão (30,1 mil views)',
      img: './assets/thumb-emagrecimento.jpg'
    },
    {
      title: 'Longevidade e performance',
      count: 'Série em temporadas',
      phase: 'Fase 1',
      desc: 'Healthspan, fisiologia do exercício, sono e prevenção metabólica em episódios seriados.',
      base: 'Base: Alinha com Peter Attia e FoundMyFitness',
      img: './assets/thumb-longevidade.jpg'
    },
    {
      title: 'Casos e bastidores clínicos',
      count: 'Shorts e vlog curto',
      phase: 'Fase 1',
      desc: 'Rotina real do médico e aprendizados clínicos com sigilo e consentimento CFM.',
      base: 'Base: Histórias e hábitos (11,4k a 20,4k)',
      img: './assets/hero-studio.jpg'
    },
    {
      title: 'Entrevistas (Fase 2)',
      count: 'Podcast 40–60 min',
      phase: 'Fase 2',
      desc: 'Conversas longas voltadas à TV com médicos e cientistas + Shorts de divulgação.',
      base: 'Base: Modelo Vida Potencial (~161k views/vídeo)',
      img: './assets/thumb-podcast.jpg'
    }
  ];

  const CADENCE_DATA = {
    weekly: {
      steps: [
        { k: 'Episódio Principal', t: '1 Vídeo Longo', d: '10–15 min (Estudo da semana ou Emagrecimento sem mito).' },
        { k: 'Descoberta', t: '1 a 2 Shorts', d: 'Recorte forte do longo ou bastidores clínicos (Temporadas).' },
        { k: 'Ponte Instagram', t: '1 Carrossel', d: 'Resumo visual do estudo no @drpaulosfguimaraes.' },
        { k: 'Studio 2026', t: 'Teste A/B', d: 'Validar 2 títulos e 2 miniaturas desde o 1º vídeo.' }
      ],
      metrics: [
        ['52', 'Vídeos longos / ano'],
        ['78–104', 'Shorts / ano'],
        ['52', 'Carrosséis IG / ano']
      ],
      note: 'Ritmo recomendado: constrói um acervo sólido de autoridade em 12 meses e acelera o aprendizado do canal, mantendo foco em captação de pacientes.'
    },
    biweekly: {
      steps: [
        { k: 'A cada 14 dias', t: '1 Vídeo Longo', d: '10–15 min com curadoria rigorosa e gravação em lote.' },
        { k: 'Toda semana', t: '1 Short', d: 'Mantém frequência semanal constante no motor de Shorts.' },
        { k: 'A cada 14 dias', t: '1 Carrossel', d: 'Publicação sincronizada com a estreia do vídeo longo.' },
        { k: 'Studio 2026', t: 'Teste A/B', d: 'Iteração quinzenal de títulos e miniaturas.' }
      ],
      metrics: [
        ['26', 'Vídeos longos / ano'],
        ['52', 'Shorts / ano'],
        ['26', 'Carrosséis IG / ano']
      ],
      note: 'Alternativa caso a agenda clínica esteja mais cheia no começo — melhor sustentar consistência quinzenal do que falhar no ritmo semanal.'
    }
  };

  const BENCHMARK_DATA = [
    { name: 'Dr. Marco Túlio Cavalcanti', region: 'BR', subs: 1180000, label: '1,18 mi', why: 'Médico brasileiro com alto retorno por vídeo (~131 mil views em média); mistura Shorts e longos.', url: 'https://www.youtube.com/@drmarcotuliocavalcanti' },
    { name: 'Planeta Intestino', region: 'BR', subs: 7330000, label: '7,33 mi', why: 'Domínio de um único tema no Brasil.', url: 'https://www.youtube.com/@planeta_intestino' },
    { name: 'FoundMyFitness', region: 'EN', subs: 710000, label: '710 mil', why: 'PhD, ciência e longevidade; Shorts divulgam os episódios longos.', url: 'https://www.youtube.com/@FoundMyFitness' },
    { name: 'Peter Attia MD', region: 'EN', subs: 1040000, label: '1,04 mi', why: 'Healthspan e longevidade em vídeos longos (~30 min).', url: 'https://www.youtube.com/c/peterattiamd' },
    { name: 'Vida Potencial', region: 'ES', subs: 1250000, label: '1,25 mi', why: '152 vídeos, entrevistas longas, ~161 mil views por vídeo.', url: 'https://www.youtube.com/@VidaPotencial' },
    { name: 'Dr. Hernández', region: 'ES', subs: 931000, label: '931 mil', why: 'Modelo Shorts em primeiro lugar (37 de 48 uploads recentes).', url: 'https://www.youtube.com/@dr.ahernandez' },
    { name: "The Doctor's Kitchen", region: 'EN', subs: 813000, label: '813 mil', why: 'Médico que traduz nutrição em prática.', url: 'https://www.youtube.com/@doctors_kitchen' },
    { name: 'Barbell Medicine', region: 'EN', subs: 76000, label: '76 mil', why: 'Evidência e fisiologia do exercício, próximo do PhD dele.', url: 'https://www.youtube.com/@BarbellMedicine' }
  ];

  const DECISIONS_DATA = [
    { id: 'd1', text: 'Confirmar o posicionamento e o nome do canal', ph: 'Ex.: Dr. Paulo Guimarães · Ciência, Emagrecimento e Longevidade' },
    { id: 'd2', text: 'Escolher o ritmo: 1 longo por semana ou quinzenal', ph: 'Ex.: 1 longo/semana + 1–2 Shorts (início em...)' },
    { id: 'd3', text: 'Definir quem edita e quem cuida de miniaturas e títulos', ph: 'Ex.: Editor responsável + aprovação médica de título/thumb...' },
    { id: 'd4', text: 'Listar os 10 primeiros temas, partindo dos Reels que mais funcionaram', ph: 'Ex.: Obesidade e câncer de mama, adesão, estresse, bariátrica...' },
    { id: 'd5', text: 'Candidatar o canal ao programa de fontes de saúde do YouTube', ph: 'Ex.: Preparar CRM, RQE 2451 e site oficial verificado...' },
    { id: 'd6', text: 'Validar com os 3 canais brasileiros os vídeos de melhor desempenho (benchmark detalhado)', ph: 'Ex.: Analisar top vídeos de Marco Túlio, Planeta Intestino + 3º BR...' }
  ];

  /* ------------------------------------------------------------------------
     2. Tab Navigation, Rail Sync & Presentation Mode
     ------------------------------------------------------------------------ */

  let activeTab = 'inicio';
  let isPresentationMode = false;

  function switchTab(tabId) {
    if (!TABS_ORDER.includes(tabId)) return;
    activeTab = tabId;

    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('is-active', p.id === `panel-${tabId}`);
    });
    document.querySelectorAll('[data-nav-tab]').forEach((el) => {
      const match = el.dataset.navTab === tabId;
      el.classList.toggle('is-active', match);
      if (el.getAttribute('role') === 'tab') {
        el.setAttribute('aria-selected', String(match));
      }
    });

    updatePresentationStepper();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updatePresentationStepper() {
    const idx = TABS_ORDER.indexOf(activeTab);
    const panel = document.getElementById(`panel-${activeTab}`);
    const counter = document.getElementById('pres-counter');
    const prev = document.getElementById('pres-prev');
    const next = document.getElementById('pres-next');

    if (counter && panel) counter.textContent = panel.dataset.slideLabel || `0${idx + 1} / 07`;
    if (prev) prev.disabled = idx <= 0;
    if (next) next.disabled = idx >= TABS_ORDER.length - 1;
  }

  function setPresentationMode(enabled) {
    isPresentationMode = enabled;
    document.body.classList.toggle('presentation-mode', enabled);
    const btn = document.getElementById('btn-presentation');
    const lbl = document.getElementById('pres-toggle-label');
    if (btn) btn.setAttribute('aria-pressed', String(enabled));
    if (lbl) lbl.textContent = enabled ? 'Modo Canal' : 'Apresentar';
    updatePresentationStepper();
  }

  /* ------------------------------------------------------------------------
     3. Video Card Builder & YouTube Studio A/B Modal
     ------------------------------------------------------------------------ */

  let currentModalEp = null;
  let currentAbVersion = 'A';

  function createVideoCard(ep) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'video-card';
    const overlayCls = ep.lightOverlay ? 'thumb-editorial-overlay thumb-editorial-overlay--light' : 'thumb-editorial-overlay';
    btn.innerHTML = `
      <div class="video-thumb-box">
        <img src="${ep.img}" alt="${ep.titleA}" loading="lazy" />
        <div class="${overlayCls}">
          <span class="thumb-pillar-chip">${ep.pillar}</span>
          <div class="thumb-headline">${ep.thumbA}</div>
        </div>
        <span class="thumb-ab-badge">A/B</span>
        <span class="thumb-duration tabular-nums">${ep.duration}</span>
      </div>
      <div>
        <h3 class="video-card-title">${ep.titleA}</h3>
        <div class="video-card-meta">
          <span>Dr. Paulo Guimarães · ${ep.pillar}</span>
          <span class="video-origin-tag">${ep.origin}</span>
        </div>
      </div>
    `;
    btn.addEventListener('click', () => openWatchModal(ep.id));
    return btn;
  }

  function openWatchModal(epId) {
    const ep = EPISODES_DATA.find((e) => e.id === epId) || EPISODES_DATA[0];
    currentModalEp = ep;
    currentAbVersion = 'A';

    document.getElementById('modal-pillar-tag').textContent = ep.pillar;
    document.getElementById('modal-origin-note').textContent = ep.origin;
    document.getElementById('modal-thumb-img').src = ep.img;
    const modalOverlay = document.querySelector('#watch-modal-backdrop .thumb-editorial-overlay');
    if (modalOverlay) modalOverlay.classList.toggle('thumb-editorial-overlay--light', Boolean(ep.lightOverlay));
    document.getElementById('modal-duration').textContent = ep.duration;
    document.getElementById('modal-step-1').textContent = ep.step1;
    document.getElementById('modal-step-2').textContent = ep.step2;
    document.getElementById('modal-step-3').textContent = ep.step3;
    document.getElementById('modal-cfm-note').textContent = ep.cfm;

    applyAbVersion('A');
    document.getElementById('watch-modal-backdrop').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function applyAbVersion(ver) {
    if (!currentModalEp) return;
    currentAbVersion = ver;
    const isA = ver === 'A';
    document.getElementById('modal-ab-chip').textContent = isA
      ? 'Versão A · Teste A/B Studio (Direta)'
      : 'Versão B · Teste A/B Studio (Pergunta)';
    document.getElementById('modal-thumb-headline').textContent = isA
      ? currentModalEp.thumbA
      : currentModalEp.thumbB;
    document.getElementById('modal-video-heading').textContent = isA
      ? currentModalEp.titleA
      : currentModalEp.titleB;
    document.getElementById('btn-ab-a').classList.toggle('is-active', isA);
    document.getElementById('btn-ab-b').classList.toggle('is-active', !isA);
  }

  function closeWatchModal() {
    document.getElementById('watch-modal-backdrop').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function renderHomeVideos() {
    const grid = document.getElementById('home-videos-grid');
    if (!grid) return;
    grid.innerHTML = '';
    EPISODES_DATA.filter((e) => e.featuredOnHome).forEach((ep) => {
      grid.appendChild(createVideoCard(ep));
    });
  }

  function renderCatalogVideos(pillar = 'all') {
    const grid = document.getElementById('all-videos-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const list = EPISODES_DATA.filter((e) => e.id !== 'ep-trailer' && (pillar === 'all' || e.pillar === pillar));
    list.forEach((ep) => grid.appendChild(createVideoCard(ep)));
  }

  /* ------------------------------------------------------------------------
     4. Shorts (9:16 Seasons)
     ------------------------------------------------------------------------ */

  function renderShortsInto(targetId) {
    const grid = document.getElementById(targetId);
    if (!grid) return;
    grid.innerHTML = '';
    SHORTS_DATA.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'short-card';
      btn.innerHTML = `
        <div class="short-thumb">
          <img src="${s.img}" alt="${s.title}" loading="lazy" />
          <div class="short-overlay">
            <span class="short-season-badge">${s.season}</span>
            <div class="short-hook-text">${s.hook}</div>
          </div>
        </div>
        <h3 class="short-card-title">${s.title}</h3>
        <span class="short-card-meta">${s.meta}</span>
      `;
      btn.addEventListener('click', () => openWatchModal(s.linkedEp));
      grid.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     5. Instagram Diagnostic Chart & Translator
     ------------------------------------------------------------------------ */

  let selectedReelId = REELS_DIAG[0].id;

  function renderInstagramDiag() {
    const list = document.getElementById('home-reel-list');
    if (!list) return;
    list.innerHTML = '';

    REELS_DIAG.forEach((r) => {
      const pct = Math.max(2.5, (r.views / 30.2) * 100);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `reel-item${r.id === selectedReelId ? ' is-selected' : ''}`;
      btn.innerHTML = `
        <div class="reel-top">
          <span class="reel-name">${r.name}</span>
          <span class="reel-val tabular-nums">${r.label}</span>
        </div>
        <div class="reel-track">
          <div class="reel-bar reel-bar--${r.kind}" style="width:${pct.toFixed(1)}%"></div>
        </div>
      `;
      btn.addEventListener('click', () => {
        selectedReelId = r.id;
        renderInstagramDiag();
      });
      list.appendChild(btn);
    });

    const cur = REELS_DIAG.find((r) => r.id === selectedReelId) || REELS_DIAG[0];
    document.getElementById('tr-title').textContent = cur.name;
    document.getElementById('tr-metric').textContent = `${cur.label} views no Instagram · ${cur.ratio}`;
    document.getElementById('tr-steps').innerHTML = `
      <div class="translator-step"><span>1. Estudo / Evidência</span><p>${cur.s1}</p></div>
      <div class="translator-step"><span>2. Pergunta Forte</span><p>${cur.s2}</p></div>
      <div class="translator-step"><span>3. Explicação Clínica</span><p>${cur.s3}</p></div>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Playlists & Cadence Simulator
     ------------------------------------------------------------------------ */

  function renderPlaylists() {
    const grid = document.getElementById('playlists-grid');
    if (!grid) return;
    grid.innerHTML = PLAYLISTS_DATA.map(
      (p) => `
        <article class="playlist-card">
          <div class="playlist-stack">
            <div class="playlist-thumb">
              <img src="${p.img}" alt="${p.title}" loading="lazy" />
              <div class="playlist-count-bar">
                <span>${p.phase}</span>
                <span>${p.count}</span>
              </div>
            </div>
          </div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <span class="playlist-base">${p.base}</span>
        </article>
      `
    ).join('');
  }

  function renderCadence(mode) {
    const cfg = CADENCE_DATA[mode];
    if (!cfg) return;
    document.getElementById('cadence-steps').innerHTML = cfg.steps
      .map((s) => `<div class="cadence-step"><span>${s.k}</span><strong>${s.t}</strong><p>${s.d}</p></div>`)
      .join('');
    document.getElementById('cadence-metrics').innerHTML = cfg.metrics
      .map(([n, l]) => `<div class="cadence-metric-box"><strong class="tabular-nums">${n}</strong><span>${l}</span></div>`)
      .join('');
    document.getElementById('cadence-note').textContent = cfg.note;
  }

  /* ------------------------------------------------------------------------
     7. Benchmark Channels Table
     ------------------------------------------------------------------------ */

  let benchRegion = 'all';
  let benchSort = 'default';

  function renderBenchmark() {
    const tbody = document.getElementById('bench-tbody');
    if (!tbody) return;

    let rows = BENCHMARK_DATA.filter((c) => benchRegion === 'all' || c.region === benchRegion);
    if (benchSort === 'desc') rows = [...rows].sort((a, b) => b.subs - a.subs);
    if (benchSort === 'asc') rows = [...rows].sort((a, b) => a.subs - b.subs);

    const maxLog = Math.log10(7330000);
    const minLog = Math.log10(50000);

    tbody.innerHTML = rows
      .map((c) => {
        const pct = Math.max(8, Math.min(100, ((Math.log10(c.subs) - minLog) / (maxLog - minLog)) * 100));
        return `
          <tr>
            <td>
              <a href="${c.url}" target="_blank" rel="noopener noreferrer" style="font-weight:700;color:var(--yt-text);">${c.name} ↗</a>
              <span class="region-pill region-pill--${c.region.toLowerCase()}">${c.region}</span>
            </td>
            <td>
              <strong class="tabular-nums" style="font-family:var(--font-mono);font-size:0.84rem;">${c.label}</strong>
              <div class="subs-bar-bg"><div class="subs-bar-fg" style="width:${pct.toFixed(1)}%"></div></div>
            </td>
            <td style="color:var(--yt-text-secondary);">${c.why}</td>
          </tr>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     8. Live YouTube Search
     ------------------------------------------------------------------------ */

  function initSearch() {
    const input = document.getElementById('yt-search-input');
    const dropdown = document.getElementById('search-results-dropdown');
    const form = document.getElementById('yt-search-form');
    if (!input || !dropdown) return;

    const index = [
      ...EPISODES_DATA.map((e) => ({ title: e.titleA, meta: `Episódio · ${e.pillar}`, action: () => openWatchModal(e.id) })),
      ...BENCHMARK_DATA.map((b) => ({ title: `${b.name} (${b.label})`, meta: `Referência · ${b.region}`, action: () => switchTab('referencias') })),
      { title: 'Resolução CFM 2.336/2023 e Identidade Visual', meta: 'Aba ID Visual & CFM', action: () => switchTab('sobre') },
      { title: 'O que mudou no YouTube em 2026 (AIR, Made on YouTube, Monetização)', meta: 'Aba ID Visual & CFM', action: () => switchTab('sobre') },
      { title: 'Simulador de Rotina Semanal vs. Quinzenal', meta: 'Aba Playlists', action: () => switchTab('playlists') },
      { title: 'Decisões e próximos passos da reunião', meta: 'Aba Decisões', action: () => switchTab('decisoes') }
    ];

    const runSearch = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('is-open');
        return;
      }
      const hits = index.filter((item) => item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)).slice(0, 6);
      dropdown.innerHTML = '';

      if (!hits.length) {
        dropdown.innerHTML = `<div style="padding:12px 14px;font-size:0.82rem;color:var(--yt-text-muted);">Nenhum resultado para “${q}”.</div>`;
      } else {
        hits.forEach((h) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'search-result-item';
          btn.innerHTML = `<span>${h.title}</span><span class="search-result-meta">${h.meta}</span>`;
          btn.addEventListener('click', () => {
            dropdown.classList.remove('is-open');
            input.value = '';
            h.action();
          });
          dropdown.appendChild(btn);
        });
      }
      dropdown.classList.add('is-open');
    };

    input.addEventListener('input', runSearch);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch();
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.topbar-search-wrap')) dropdown.classList.remove('is-open');
    });
  }

  /* ------------------------------------------------------------------------
     9. CFM Checklist & Decisions Tracker (localStorage)
     ------------------------------------------------------------------------ */

  function initCfm() {
    const chks = Array.from(document.querySelectorAll('.cfm-chk'));
    const box = document.getElementById('cfm-status');
    const txt = document.getElementById('cfm-status-txt');
    const badge = document.getElementById('cfm-status-badge');
    const update = () => {
      const n = chks.filter((c) => c.checked).length;
      const ok = n === chks.length;
      txt.textContent = `${n} de ${chks.length} verificados`;
      badge.textContent = ok ? 'Apto CFM ✓' : 'Em revisão';
      box.classList.toggle('is-ready', ok);
    };
    chks.forEach((c) => c.addEventListener('change', update));
    update();
  }

  const DEC_KEY = 'drpaulo_yt_channel_decisions_v2';

  function loadDec() {
    try {
      return JSON.parse(localStorage.getItem(DEC_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveDec(state) {
    try {
      localStorage.setItem(DEC_KEY, JSON.stringify(state));
    } catch {}
  }

  function renderDecisions() {
    const grid = document.getElementById('decisions-grid');
    if (!grid) return;
    const state = loadDec();
    grid.innerHTML = '';

    DECISIONS_DATA.forEach((d, idx) => {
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
    const done = DECISIONS_DATA.filter((d) => state[d.id]?.done).length;
    document.getElementById('dec-count').textContent = `${done} de ${DECISIONS_DATA.length} decisões alinhadas`;
    document.getElementById('dec-progress').style.width = `${(done / DECISIONS_DATA.length) * 100}%`;
  }

  /* ------------------------------------------------------------------------
     10. Theme Toggle, Subscribe Button & Bootstrap
     ------------------------------------------------------------------------ */

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const moon = document.getElementById('theme-icon-moon');
    const sun = document.getElementById('theme-icon-sun');
    if (moon && sun) {
      moon.style.display = theme === 'dark' ? 'none' : 'block';
      sun.style.display = theme === 'dark' ? 'block' : 'none';
    }
    try {
      localStorage.setItem('drpaulo_yt_theme', theme);
    } catch {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Restore saved theme
    let savedTheme = 'light';
    try {
      savedTheme = localStorage.getItem('drpaulo_yt_theme') || 'light';
    } catch {}
    setTheme(savedTheme);

    // Render all channel modules
    renderHomeVideos();
    renderCatalogVideos('all');
    renderShortsInto('home-shorts-grid');
    renderShortsInto('all-shorts-grid');
    renderInstagramDiag();
    renderPlaylists();
    renderCadence('weekly');
    renderBenchmark();
    initSearch();
    initCfm();
    renderDecisions();

    // Navigation bindings (tabs, rail, CTAs, logo)
    document.querySelectorAll('[data-nav-tab]').forEach((el) => {
      el.addEventListener('click', () => switchTab(el.dataset.navTab));
    });
    document.getElementById('logo-home-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('inicio');
    });

    // Rail toggle
    document.getElementById('btn-toggle-rail')?.addEventListener('click', () => {
      document.body.classList.toggle('rail-collapsed');
    });

    // Theme toggle
    document.getElementById('btn-theme')?.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });

    // Subscribe micro-interaction
    const subBtn = document.getElementById('btn-subscribe');
    subBtn?.addEventListener('click', () => {
      const subscribed = subBtn.getAttribute('aria-pressed') === 'true';
      const next = !subscribed;
      subBtn.setAttribute('aria-pressed', String(next));
      subBtn.textContent = next ? 'Inscrito ✓' : 'Inscrever-se';
      subBtn.classList.toggle('yt-pill-primary', !next);
      subBtn.classList.toggle('yt-pill-subscribed', next);
    });

    // Trailer modal triggers
    document.getElementById('trailer-card-trigger')?.addEventListener('click', () => openWatchModal('ep-trailer'));
    document.getElementById('btn-open-trailer-modal')?.addEventListener('click', () => openWatchModal('ep-trailer'));
    document.getElementById('btn-close-modal')?.addEventListener('click', closeWatchModal);
    document.getElementById('watch-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'watch-modal-backdrop') closeWatchModal();
    });
    document.getElementById('btn-ab-a')?.addEventListener('click', () => applyAbVersion('A'));
    document.getElementById('btn-ab-b')?.addEventListener('click', () => applyAbVersion('B'));

    // Video pillar chips
    document.querySelectorAll('#video-pillar-chips .yt-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#video-pillar-chips .yt-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
        renderCatalogVideos(chip.dataset.pillar);
      });
    });

    // Cadence chips
    document.querySelectorAll('[data-cadence]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-cadence]').forEach((c) => c.classList.toggle('is-active', c === chip));
        renderCadence(chip.dataset.cadence);
      });
    });

    // Benchmark region + sort
    document.querySelectorAll('#bench-region-chips .yt-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#bench-region-chips .yt-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
        benchRegion = chip.dataset.region;
        renderBenchmark();
      });
    });
    document.getElementById('bench-sort')?.addEventListener('change', (e) => {
      benchSort = e.target.value;
      renderBenchmark();
    });

    // Decisions Copy & Clear
    document.getElementById('btn-copy-ata')?.addEventListener('click', async () => {
      const state = loadDec();
      const lines = ['Ata de Decisões — Canal YouTube Dr. Paulo Guimarães (2026)', ''];
      DECISIONS_DATA.forEach((d, idx) => {
        const entry = state[d.id] || { done: false, note: '' };
        lines.push(`${entry.done ? '[x]' : '[ ]'} ${idx + 1}. ${d.text}${entry.note?.trim() ? ' — ' + entry.note.trim() : ''}`);
      });
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        const toast = document.getElementById('copy-toast');
        toast?.classList.add('is-visible');
        setTimeout(() => toast?.classList.remove('is-visible'), 2200);
      } catch {
        window.prompt('Copie a ata abaixo:', lines.join('\n'));
      }
    });
    document.getElementById('btn-clear-ata')?.addEventListener('click', () => {
      saveDec({});
      renderDecisions();
    });

    // Print & Presentation mode
    document.getElementById('btn-print')?.addEventListener('click', () => window.print());
    document.getElementById('btn-presentation')?.addEventListener('click', () => setPresentationMode(!isPresentationMode));
    document.getElementById('pres-exit')?.addEventListener('click', () => setPresentationMode(false));
    document.getElementById('pres-prev')?.addEventListener('click', () => {
      const i = TABS_ORDER.indexOf(activeTab);
      if (i > 0) switchTab(TABS_ORDER[i - 1]);
    });
    document.getElementById('pres-next')?.addEventListener('click', () => {
      const i = TABS_ORDER.indexOf(activeTab);
      if (i < TABS_ORDER.length - 1) switchTab(TABS_ORDER[i + 1]);
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === 'Escape') {
        if (document.getElementById('watch-modal-backdrop')?.classList.contains('is-open')) {
          closeWatchModal();
        } else if (isPresentationMode) {
          setPresentationMode(false);
        }
        return;
      }
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === '/') {
        e.preventDefault();
        document.getElementById('yt-search-input')?.focus();
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setPresentationMode(!isPresentationMode);
      } else if (isPresentationMode) {
        const i = TABS_ORDER.indexOf(activeTab);
        if (e.key === 'ArrowRight' && i < TABS_ORDER.length - 1) switchTab(TABS_ORDER[i + 1]);
        if (e.key === 'ArrowLeft' && i > 0) switchTab(TABS_ORDER[i - 1]);
      }
    });
  });
})();
