/* ==========================================================================
   Dr. Paulo Guimarães — Estudo de Caso YouTube Brasil (2026)
   Authored Clip-Path Motion, In-Site YouTube Hub & Decision Export
   ========================================================================== */

(() => {
  'use strict';

  const REELS_DATA = [
    {
      id: 'obesidade-cancer',
      name: 'Estudo novo: tratamentos da obesidade e câncer de mama',
      views: 30.2,
      label: '30,2 mil',
      tone: 'science',
      step1: 'Desenho e achados do estudo recente ligando tratamento da obesidade à redução de risco.',
      step2: 'Tratar obesidade muda apenas o peso na balança ou altera o risco oncológico real?',
      step3: 'Explicação fisiológica clara sobre tecido adiposo, inflamação e acompanhamento clínico.'
    },
    {
      id: 'adesao',
      name: 'Adesão ao emagrecimento: saber o que fazer ≠ conseguir fazer',
      views: 30.1,
      label: '30,1 mil',
      tone: 'science',
      step1: 'Evidências sobre regulação de apetite, adaptação metabólica e falha de dietas restritivas.',
      step2: 'Se quase todo mundo sabe o básico, por que a maioria abandona o plano nas primeiras semanas?',
      step3: 'Substituir culpa por estratégia fisiológica sustentável — base do pilar Emagrecimento sem mito.'
    },
    {
      id: 'estresse',
      name: 'Estresse e câncer de mama',
      views: 20.5,
      label: '20,5 mil',
      tone: 'science',
      step1: 'Literatura recente conectando eixo HPA, cortisol sustentado e vigilância imunológica.',
      step2: 'O estresse "causa" câncer ou cria um terreno biológico mais vulnerável?',
      step3: 'Separação entre mito alarmista e mecanismo real, com condutas práticas de sono e manejo.'
    },
    {
      id: 'historias',
      name: 'Histórias de pacientes (com sigilo e consentimento)',
      views: 20.4,
      label: '20,4 mil',
      tone: 'human',
      step1: 'Contextualizar o desafio inicial respeitando integralmente o sigilo da Resolução CFM 2.336/2023.',
      step2: 'O que destravou a evolução clínica quando dietas anteriores haviam falhado?',
      step3: 'Mostrar o raciocínio médico passo a passo, aproximando o espectador do consultório.'
    },
    {
      id: 'bariatrica',
      name: 'Cirurgia bariátrica',
      views: 12.5,
      label: '12,5 mil',
      tone: 'science',
      step1: 'Comparativo baseado em evidências entre cirurgia bariátrica e terapias clínicas modernas.',
      step2: 'As novas canetas substituem a cirurgia ou cada caso exige indicação precisa?',
      step3: 'Autoridade rara do Dr. Paulo: a visão sem viés de quem já operou e hoje trata clinicamente.'
    },
    {
      id: 'habitos',
      name: 'Exemplo dos hábitos do próprio médico',
      views: 11.4,
      label: '11,4 mil',
      tone: 'human',
      step1: 'Princípios fisiológicos que norteiam treino, proteína, sono e constância na rotina real.',
      step2: 'O que um médico PhD em Fisiologia realmente pratica no dia a dia?',
      step3: 'Praticidade sem radicalismo: exemplo real constrói confiança antes da primeira consulta.'
    },
    {
      id: 'media',
      name: 'Média / Mediana dos 25 Reels analisados',
      views: 6.9,
      label: '6,9k / 3,2k',
      tone: 'ref',
      step1: 'A mediana fica em 3,2 mil (5% dos seguidores); a média sobe para 6,9 mil graças à ciência.',
      step2: 'Como levar esse público qualificado do Instagram para vídeos de 10 a 15 minutos?',
      step3: '1 carrossel de estudo no Instagram + 1–2 Shorts semanais levando direto ao episódio longo.'
    },
    {
      id: 'motivacional',
      name: 'Frases motivacionais em texto sobre o vídeo, sem tema médico',
      views: 0.567,
      label: '242 a 567',
      tone: 'low',
      step1: 'Sem âncora médica ou evidência, o alcance despenca mais de 50× frente ao pico científico.',
      step2: 'O que fica claro para o YouTube desde o primeiro upload?',
      step3: 'Zero conteúdo genérico: cada vídeo nasce de ciência recente, fisiologia ou prática clínica.'
    }
  ];

  const REFERENCE_VIDEOS = [
    {
      id: 'y5FNJl7W0uc',
      scope: 'BR',
      scopeLabel: 'Brasil · Mercado Direto',
      channel: 'Planeta Intestino · Dr. Fernando Lemos (7,33 mi)',
      title: 'Domínio de nicho médico no Brasil com linguagem direta e educativa',
      desc: 'Exemplo real do maior canal médico temático do Brasil: clareza didática, foco absoluto no público brasileiro e estrutura pensada para quem assiste em casa na TV.',
      takeaway: '<strong>Para o público brasileiro:</strong> ritmo calmo, títulos claros sem hermetismo e autoridade médica transparente.'
    },
    {
      id: 'xs5FAg5KjOg',
      scope: 'BR',
      scopeLabel: 'Brasil · Mercado Direto',
      channel: 'Dr. Marco Túlio Cavalcanti (1,18 mi · ~131k views/vídeo)',
      title: 'Médico brasileiro com alto retorno por vídeo e identificação CRM/RQE',
      desc: 'Referência nacional em conformidade médica visível (CRM e RQE já nos metadados) combinando vídeos longos explicativos com Shorts de descoberta.',
      takeaway: '<strong>Para o público brasileiro:</strong> posicionamento transparente de especialista real atrai pacientes qualificados.'
    },
    {
      id: 'IVVVvbfRiDo',
      scope: 'INTL',
      scopeLabel: 'Mundo Afora · Inovação de Formato',
      channel: 'FoundMyFitness · Entrevista Longa com Arthur Brooks (710 mil)',
      title: 'Inovação EUA: PhD + ciência aprofundada em conversa longa',
      desc: 'Como uma pesquisadora PhD traduz ciência complexa em conversas profundas e respeitadas mundialmente — modelo direto de rigor científico para o PhD do Dr. Paulo.',
      takeaway: '<strong>Inovação para importar:</strong> profundidade científica com calor humano, ainda rara na medicina brasileira no YouTube.'
    },
    {
      id: 'mC0E_bDr3vw',
      scope: 'INTL',
      scopeLabel: 'Mundo Afora · Inovação de Distribuição',
      channel: 'FoundMyFitness · Short que divulga o episódio de Arthur Brooks',
      title: 'Inovação EUA: 1 Short cirúrgico divulgando o episódio longo',
      desc: 'Exemplo prático citado no levantamento: um recorte vertical de menos de 60 segundos com gancho forte que conduz o espectador qualificado direto para o episódio completo.',
      takeaway: '<strong>Inovação para importar:</strong> transformar cada vídeo longo semanal em 1 a 2 Shorts de divulgação.'
    },
    {
      id: 'Gd367lKBFS8',
      scope: 'INTL',
      scopeLabel: 'Mundo Afora · Inovação Fase 2 (TV)',
      channel: 'Vida Potencial · Entrevista sobre Flexibilidade Metabólica (1,25 mi · ~161k/vídeo)',
      title: 'Inovação Espanha: entrevistas longas de altíssimo retorno para TV',
      desc: 'Com apenas 152 vídeos publicados, o canal espanhol Vida Potencial atinge média aproximada de 161 mil visualizações por vídeo apostando em entrevistas longas sobre metabolismo e saúde.',
      takeaway: '<strong>Inovação para a Fase 2:</strong> conversas de 40 a 60 minutos pensadas para os 80 milhões de brasileiros na Smart TV.'
    },
    {
      id: 'y8in17vKiok',
      scope: 'INTL',
      scopeLabel: 'Mundo Afora · Inovação Caso Clínico',
      channel: 'Barbell Medicine · Caso Clínico (76 mil)',
      title: 'Inovação EUA: raciocínio clínico e fisiologia do exercício em caso real',
      desc: 'O formato mais próximo do PhD em Fisiologia do Dr. Paulo: apresentar sintomas, exames e raciocínio médico baseado em evidências como uma investigação clínica clara.',
      takeaway: '<strong>Inovação para importar:</strong> quase nenhum canal médico brasileiro explora casos clínicos com rigor fisiológico.'
    },
    {
      id: 'y3AZbVMcE20',
      scope: 'INTL',
      scopeLabel: 'Mundo Afora · Inovação Longevidade',
      channel: 'Peter Attia MD · Healthspan & Longevidade (1,04 mi)',
      title: 'Inovação EUA: longevidade (healthspan) como categoria editorial',
      desc: 'Ex-cirurgião que construiu a maior autoridade global em medicina da longevidade no YouTube — trajetória muito próxima do passado cirúrgico + PhD do Dr. Paulo.',
      takeaway: '<strong>Inovação para importar:</strong> organizar o tema em temporadas sobre massa magra, metabolismo e autonomia.'
    }
  ];

  const CADENCE_DATA = {
    weekly: {
      label: 'Semanal (1 longo + 1–2 Shorts + 1 carrossel IG)',
      nums: [
        ['52', 'Vídeos longos em 12 meses'],
        ['78–104', 'Shorts no ano'],
        ['52', 'Carrosséis de estudo no IG']
      ],
      bullets: [
        '1 vídeo longo por semana (10 a 15 min) sobre estudo recente ou emagrecimento sem mito.',
        '1 a 2 Shorts por semana (recorte do longo ou bastidores clínicos em temporadas).',
        '1 carrossel de estudo no Instagram conduzindo os 60,2 mil seguidores para o YouTube.',
        'Testes A/B de título e miniatura no Studio e candidatura a Fontes de Saúde desde o início.'
      ],
      verdict: 'Recomendação principal do levantamento: acelera o aprendizado do canal e constrói um acervo consistente de autoridade no primeiro ano.'
    },
    biweekly: {
      label: 'Quinzenal (1 longo a cada 14 dias + 1 Short/semana)',
      nums: [
        ['26', 'Vídeos longos em 12 meses'],
        ['52', 'Shorts no ano'],
        ['26', 'Carrosséis de estudo no IG']
      ],
      bullets: [
        '1 vídeo longo a cada 14 dias (10 a 15 min), gravado em blocos para preservar a agenda médica.',
        '1 Short por semana para manter presença contínua no motor separado de descoberta.',
        '1 carrossel quinzenal no Instagram sincronizado com cada estreia de vídeo longo.',
        'Mesmo rigor de testes A/B no Studio e selo de Fontes de Saúde Brasil.'
      ],
      verdict: 'Alternativa sólida se a agenda de consultório exigir menos horas de gravação no início — consistência real sempre supera volume irregular.'
    }
  };

  /* ------------------------------------------------------------------------
     1. Instagram Ledger
     ------------------------------------------------------------------------ */

  let activeReelId = REELS_DATA[0].id;
  let barsRevealed = false;

  function renderReels() {
    const root = document.getElementById('reel-ledger');
    if (!root) return;
    root.innerHTML = '';

    REELS_DATA.forEach((r) => {
      const pct = Math.max(2.5, (r.views / 30.2) * 100);
      const isOpen = r.id === activeReelId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `reel-entry${isOpen ? ' is-open' : ''}`;
      btn.setAttribute('aria-expanded', String(isOpen));

      btn.innerHTML = `
        <div class="reel-head">
          <span class="reel-title">${r.name}</span>
          <span class="reel-count tabular">${r.label}</span>
        </div>
        <div class="reel-bar-bg">
          <div class="reel-bar-val reel-bar-val--${r.tone}" data-w="${pct.toFixed(1)}%" style="width:${barsRevealed ? pct.toFixed(1) + '%' : '0%'}"></div>
        </div>
        <div class="reel-anatomy">
          <div class="anatomy-col"><strong>Estudo / Evidência</strong><p>${r.step1}</p></div>
          <div class="anatomy-col"><strong>Pergunta forte</strong><p>${r.step2}</p></div>
          <div class="anatomy-col"><strong>Explicação clínica</strong><p>${r.step3}</p></div>
        </div>
      `;

      btn.addEventListener('click', () => {
        activeReelId = r.id;
        barsRevealed = true;
        renderReels();
      });

      root.appendChild(btn);
    });
  }

  function observeBars() {
    const ledger = document.getElementById('reel-ledger');
    if (!ledger || !('IntersectionObserver' in window)) {
      barsRevealed = true;
      document.querySelectorAll('.reel-bar-val').forEach((b) => { b.style.width = b.dataset.w; });
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !barsRevealed) {
          barsRevealed = true;
          document.querySelectorAll('.reel-bar-val').forEach((b, i) => {
            setTimeout(() => { b.style.width = b.dataset.w; }, i * 65);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.15 });
    obs.observe(ledger);
  }

  /* ------------------------------------------------------------------------
     2. In-Site Embedded YouTube Hub
     ------------------------------------------------------------------------ */

  let activeScope = 'all';
  let activeVideoId = REFERENCE_VIDEOS[0].id;

  function renderPlayer(video, autoplay = false) {
    const viewport = document.getElementById('video-viewport');
    if (!viewport || !video) return;

    if (autoplay) {
      viewport.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1"
          title="${video.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      `;
    } else {
      viewport.innerHTML = `
        <button type="button" class="facade-trigger" id="btn-play-embed" aria-label="Assistir ${video.title} aqui no site">
          <img src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" alt="Prévia do vídeo: ${video.title}" />
          <span class="facade-play" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>
          </span>
          <span class="facade-label">Assistir aqui sem sair do site</span>
        </button>
      `;
      document.getElementById('btn-play-embed')?.addEventListener('click', () => renderPlayer(video, true));
    }

    document.getElementById('player-origin').textContent = `${video.scopeLabel} · ${video.channel}`;
    document.getElementById('player-title').textContent = video.title;
    document.getElementById('player-desc').textContent = video.desc;
    document.getElementById('player-takeaway').innerHTML = video.takeaway;
  }

  function renderQueue(autoplay = false) {
    const queueEl = document.getElementById('video-queue');
    if (!queueEl) return;

    const list = REFERENCE_VIDEOS.filter((v) => activeScope === 'all' || v.scope === activeScope);
    if (!list.some((v) => v.id === activeVideoId)) activeVideoId = list[0].id;

    queueEl.innerHTML = '';
    list.forEach((v) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `queue-item${v.id === activeVideoId ? ' is-active' : ''}`;
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(v.id === activeVideoId));

      btn.innerHTML = `
        <span class="queue-thumb">
          <img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="${v.channel}" loading="lazy" />
        </span>
        <span>
          <span class="queue-market">${v.scope === 'BR' ? 'Brasil' : 'Inovação Global'}</span>
          <span class="queue-title">${v.title}</span>
          <span class="queue-channel">${v.channel}</span>
        </span>
      `;

      btn.addEventListener('click', () => {
        activeVideoId = v.id;
        renderQueue(true);
      });
      queueEl.appendChild(btn);
    });

    const cur = REFERENCE_VIDEOS.find((v) => v.id === activeVideoId) || list[0];
    renderPlayer(cur, autoplay);
  }

  /* ------------------------------------------------------------------------
     3. Cadence Simulator & Working Decision Summary Copy
     ------------------------------------------------------------------------ */

  let activeCadence = 'weekly';

  function renderCadence(mode) {
    activeCadence = mode;
    const cfg = CADENCE_DATA[mode];
    if (!cfg) return;
    document.getElementById('cadence-numbers').innerHTML = cfg.nums
      .map(([n, l]) => `<div><strong class="tabular">${n}</strong><span>${l}</span></div>`)
      .join('');
    document.getElementById('cadence-bullets').innerHTML = cfg.bullets.map((b) => `<li>${b}</li>`).join('');
    document.getElementById('cadence-verdict').textContent = cfg.verdict;
  }

  function initDecisionCopy() {
    const btn = document.getElementById('btn-copy-choices');
    const status = document.getElementById('copy-status');
    btn?.addEventListener('click', async () => {
      const checks = Array.from(document.querySelectorAll('#decision-steps input[type="checkbox"]'));
      const lines = [
        'Definições iniciais — Canal YouTube Dr. Paulo Guimarães',
        `Ritmo preferido: ${CADENCE_DATA[activeCadence].label}`,
        ''
      ];
      checks.forEach((c, i) => {
        lines.push(`${c.checked ? '[x]' : '[ ]'} ${i + 1}. ${c.dataset.decLabel}`);
      });

      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        status?.classList.add('is-visible');
        setTimeout(() => status?.classList.remove('is-visible'), 2500);
      } catch {
        window.prompt('Copie o resumo das suas escolhas:', lines.join('\n'));
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Authored Motion Observers & Adaptive Nav
     ------------------------------------------------------------------------ */

  function initMotionObservers() {
    const targets = document.querySelectorAll('[data-curtain], [data-rise]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          obs.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    targets.forEach((el) => obs.observe(el));
  }

  function initAdaptiveNav() {
    const nav = document.getElementById('site-nav');
    const progress = document.getElementById('scroll-progress');
    const links = Array.from(document.querySelectorAll('.nav-link'));
    const bands = Array.from(document.querySelectorAll('section[data-nav-theme]'));

    const sync = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) {
        progress.style.width = max > 0 ? `${Math.min(100, Math.max(0, (window.scrollY / max) * 100))}%` : '0%';
      }

      const probe = window.scrollY + 84;
      let theme = 'dark';
      let secId = '';
      bands.forEach((b) => {
        if (probe >= b.offsetTop) {
          theme = b.dataset.navTheme || 'light';
          secId = b.id;
        }
      });

      nav?.classList.toggle('is-light', theme === 'light');
      links.forEach((l) => l.classList.toggle('is-active', l.dataset.sec === secId));
    };

    window.addEventListener('scroll', sync, { passive: true });
    sync();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderReels();
    observeBars();

    renderQueue(false);
    document.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeScope = btn.dataset.scope;
        document.querySelectorAll('[data-scope]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        renderQueue(false);
      });
    });

    renderCadence('weekly');
    document.querySelectorAll('[data-cadence]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-cadence]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        renderCadence(btn.dataset.cadence);
      });
    });

    initDecisionCopy();
    initMotionObservers();
    initAdaptiveNav();
  });
})();
