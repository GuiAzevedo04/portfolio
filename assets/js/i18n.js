(function () {
  'use strict';

  var EN = {
    meta: {
      home: {
        title: 'Guilherme L. Azevedo — Data Engineer',
        description: 'Data Engineering portfolio of Guilherme L. Azevedo: ETL/ELT pipelines, dbt & PostgreSQL/PostGIS data modeling, and engineering projects.'
      },
      about: {
        title: 'About — Guilherme L. Azevedo',
        description: 'Background, Data Engineering experience, technical stack, and contact details for Guilherme L. Azevedo.'
      },
      melobuds: {
        title: 'Melobuds Taskbar Widget — Case Study | Guilherme L. Azevedo',
        description: 'Zero-dependency Linux system tray daemon and CLI for QCY Melobuds ANC (HT05) over BlueZ D-Bus.'
      },
      cmm: {
        title: 'C-- Compiler — Case Study | Guilherme L. Azevedo',
        description: 'Flex, Bison, and C compiler for a C++-inspired language targeting Three-Address Code (TAC).'
      },
      notFound: {
        title: 'Page Not Found — Guilherme L. Azevedo',
        description: 'The requested page could not be found.'
      }
    },
    nav: {
      skip: 'Skip to content',
      work: 'Work',
      about: 'About',
      resumeLabel: 'Resume',
      themeAuto: 'Theme: Auto',
      themeLight: 'Theme: Light',
      themeDark: 'Theme: Dark',
      themeAria: 'Toggle color theme',
      langAria: 'Language selector'
    },
    footer: {
      note: 'Guilherme L. Azevedo · Static HTML/CSS/JS on GitHub Pages'
    },
    home: {
      headline: 'Data Engineer building spatial pipelines and Linux systems tools',
      lead: 'Focused on reproducible batch ingestion with Apache Airflow, layered SQL modeling in dbt, and observable PostgreSQL/PostGIS warehouses — alongside systems and Linux tools built from scratch.',
      resumePillLabel: 'Resume (PDF)',
      resumeEn: 'English',
      resumePt: 'Português',
      specTitle: 'Warehouse architecture',
      specBadge: 'Airflow + dbt',
      spec1Layer: '01 · Ingestion',
      spec1Tool: 'Airflow DAGs → raw',
      spec2Layer: '02 · Publish',
      spec2Tool: 'OID-safe bronze_*',
      spec3Layer: '03 · Transform',
      spec3Tool: 'dbt + PostGIS silver_*',
      spec4Layer: '04 · Serve',
      spec4Tool: 'gold matviews + grants',
      deSectionTitle: 'Data Engineering Experience',
      deSectionSubtitle: 'Production pipeline work while standalone public data-engineering repositories are prepared for this portfolio',
      // EDIT: Customize role title, organization, period, and bullets below as needed.
      deRoleTitle: 'Data Engineering — Pipelines & Analytical Modeling',
      deRoleMeta: 'Batch Ingestion · Analytical Warehouse · Spatial SQL',
      deBullet1: 'Automated public dataset ingestion workflows with Apache Airflow, enforcing idempotent staging-to-target publishing and schema contract checks.',
      deBullet2: 'Modeled layered bronze-to-gold warehouse tables and materialized views in dbt over PostgreSQL/PostGIS.',
      deBullet3: 'Profiled heavy spatial joins, indexing strategies, and query plans across production analytical workloads.',
      deStackTitle: 'Core Data Stack',
      deProjectsTitle: 'Data Engineering Projects',
      deProjectsSubtitle: 'End-to-end pipelines, modeling repositories, and reproducible benchmarks',
      addTitle: 'Additional Engineering Work',
      addSubtitle: 'A Linux desktop Bluetooth daemon and a C-- compiler built outside the data warehouse',
      cardCaseStudy: 'Case study',
      cardRepo: 'GitHub',
      zoomHint: 'Click to expand'
    },
    about: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'About',
      title: 'About',
      lead: 'Data Engineer working with Python, SQL, dbt, Airflow, and PostgreSQL/PostGIS — with strong roots in systems programming, Linux tooling, and dependency-light software.',
      expTitle: 'Experience',
      // EDIT: Customize your work experience details below.
      exp1Role: 'Data Engineering Intern / Junior Data Engineer',
      exp1Org: 'GeoBI Data Platform (Airflow + dbt)',
      exp1Period: 'Current',
      exp1B1: 'Maintained and extended automated ingestion DAGs in Apache Airflow with explicit schema contracts and non-destructive table publishing.',
      exp1B2: 'Developed and documented dbt staging, intermediate, and mart models over PostgreSQL/PostGIS.',
      exp1B3: 'Collaborated on CI/CD checks, database grant policies, and runtime optimization on Linux VMs.',
      eduTitle: 'Education',
      // EDIT: Customize your degree, university, and graduation period below.
      edu1Degree: 'B.Sc. in Computer Science / Computing (in progress or completed)',
      edu1Org: 'University / Institution',
      edu1Period: 'Undergraduate',
      edu1Desc: 'Coursework and projects spanning compilers (Flex/Bison, Three-Address Code), databases, operating systems, and software engineering.',
      skillsTitle: 'Technical Stack',
      skillData: 'Data & Warehousing',
      skillBackend: 'Languages & Systems',
      skillInfra: 'Platform & Tooling',
      contactTitle: 'Contact & Resume',
      contactLead: 'Open to Data Engineering roles and conversations about data pipelines, SQL modeling, or systems tooling.'
    },
    caseCommon: {
      breadcrumbHome: 'Home',
      breadcrumbWork: 'Additional Work',
      viewRepo: 'View on GitHub',
      backHome: 'Back to all work',
      problemTitle: 'Problem & Goal',
      archTitle: 'Architecture & Implementation',
      decisionsTitle: 'Engineering Decisions & Trade-offs',
      visualsTitle: 'Visuals',
      zoomHint: 'Expand',
      closeLightbox: 'Close'
    },
    melobuds: {
      title: 'Melobuds Taskbar Widget',
      lead: 'Lightweight, zero-dependency Linux system tray daemon and CLI to monitor battery and control ANC & Game Mode on QCY Melobuds ANC (HT05) over BlueZ D-Bus.',
      p1: 'On Linux desktops, the QCY HT05 earbuds expose only basic Bluetooth audio profiles; checking per-earbud battery or switching ANC scenes and Game Mode normally requires opening the vendor phone app.',
      p2: 'This project talks directly to the earbuds over BlueZ D-Bus on Ubuntu/GNOME, providing both an always-available tray indicator and a scriptable CLI using only system Python (python3-gi and python3-dbus).',
      a1: 'Pure-Gio StatusNotifierItem + DBusMenu daemon (tray.py) displaying battery % and active ANC/Game Mode directly in the panel and tooltip.',
      a2: 'Custom BLE advertisement and 0xA001 GATT TLV frame codec (proto.py) with local MAC caching.',
      a3: 'Persistent BLE GATT link that auto-attaches on earbud connection so menu toggles are instant and physical earbud taps update the tray state in real time.',
      a4: 'CLI (cli.py) for scanning advertisements, querying status, setting ANC scenes/levels (Noisy, Commuting, Indoor, Transparency), and toggling Game Mode, backed by unittest suites.',
      d1: 'Pure-Gio D-Bus instead of GTK/AppIndicator wrapper libraries: avoids deprecated bindings and extra pip packages on Ubuntu 24.04 / GNOME 46.',
      d2: 'Separated protocol codec (proto.py) from D-Bus I/O (ble.py, tray.py) so packet encoding/decoding and tray menu state can be tested deterministically without hardware attached.',
      d3: 'Built-in EN / PT-BR localization (i18n.py) persisted in XDG config and a --install-autostart flag for login startup.',
      fig1: 'GNOME top-bar indicator showing live battery percentage and active mode badge',
      fig2: 'DBusMenu tray popup with per-earbud battery (L/R), ANC scene/level submenus, Game Mode toggle, and Wake BLE action'
    },
    cmm: {
      title: 'C-- Compiler',
      lead: 'A compiler for a C++-inspired educational language (C--) built with Flex, Bison, and C, targeting Three-Address Code (TAC) intermediate representation.',
      p1: 'Built as a team compilers project (with Frederico Maia and Mateus Rodrigues) to take a C-like source language from raw character streams through lexical analysis, syntax/semantic validation, and linear intermediate code generation.',
      p2: 'Instead of stopping at parse trees, the front end lowers expressions and control flow directly into an explicit linked list of Three-Address Code quadruples (op, arg1, arg2, result).',
      a1: 'Lexical analyzer (main.l): tokenizes keywords (if, else, while, print, read), relational/logical operators, literals, and identifiers while tracking line and column numbers.',
      a2: 'LALR parser (parser.y): defines operator precedence/associativity, verbose parse error reporting (%define parse.error verbose), and semantic attribute propagation (Ttype structs carrying types, temporaries, and branch labels).',
      a3: 'Scoped symbol table: implements a stack of chained hash tables (HASH_SIZE = 211, prime multiplier 37) created on { and freed on } for nested block scopes.',
      a4: 'TAC IR generator (codintermediario.c/.h): allocates temporaries (t0, t1, …) and labels (L0, L1, …), emitting instructions for arithmetic, boolean logic, assignments, if/else, while, print, and read.',
      d1: 'Linked-list IR over full AST construction: keeping quadruples in a flat append-only list (codigo_ir / ultima_instrucao) makes emitting and printing control-flow jumps straightforward.',
      d2: 'Scope stack of prime-sized hash tables: isolates block-level variable declarations cleanly and frees symbol memory immediately when exiting a block.',
      d3: 'Explicit Ttype semantic union in Bison: carries both semantic type info and generated temporary/label names through expression rules without global state workarounds.',
      diagTitle: 'Compiler Pipeline (C-- → Three-Address Code)',
      diagCaption: 'End-to-end compilation stages implemented across main.l, parser.y, and codintermediario.c',
      codeInTitle: 'Sample C-- input',
      codeOutTitle: 'Generated Three-Address Code (3AC)'
    },
    notFound: {
      eyebrow: '404',
      title: 'Page not found',
      lead: 'This URL does not match any page on the portfolio. Use the links below to head back.',
      homeBtn: 'Go to Home',
      aboutBtn: 'About'
    }
  };

  var PT = {
    meta: {
      home: {
        title: 'Guilherme L. Azevedo — Engenheiro de Dados',
        description: 'Portfólio de Engenharia de Dados de Guilherme L. Azevedo: pipelines ETL/ELT, modelagem em dbt e PostgreSQL/PostGIS e projetos de engenharia.'
      },
      about: {
        title: 'Sobre — Guilherme L. Azevedo',
        description: 'Trajetória, experiência em Engenharia de Dados, stack técnica e contato de Guilherme L. Azevedo.'
      },
      melobuds: {
        title: 'Melobuds Taskbar Widget — Estudo de Caso | Guilherme L. Azevedo',
        description: 'Daemon de bandeja para Linux e CLI sem dependências externas para QCY Melobuds ANC (HT05) via BlueZ D-Bus.'
      },
      cmm: {
        title: 'Compilador C-- — Estudo de Caso | Guilherme L. Azevedo',
        description: 'Compilador em Flex, Bison e C para uma linguagem inspirada em C++, gerando Código de Três Endereços (TAC).'
      },
      notFound: {
        title: 'Página não encontrada — Guilherme L. Azevedo',
        description: 'A página solicitada não foi encontrada.'
      }
    },
    nav: {
      skip: 'Ir para o conteúdo',
      work: 'Projetos',
      about: 'Sobre',
      resumeLabel: 'Currículo',
      themeAuto: 'Tema: Auto',
      themeLight: 'Tema: Claro',
      themeDark: 'Tema: Escuro',
      themeAria: 'Alternar tema de cores',
      langAria: 'Seletor de idioma'
    },
    footer: {
      note: 'Guilherme L. Azevedo · HTML/CSS/JS estático no GitHub Pages'
    },
    home: {
      headline: 'Engenheiro de Dados construindo pipelines espaciais e ferramentas Linux',
      lead: 'Foco em ingestão em lote reprodutível com Apache Airflow, modelagem SQL em camadas no dbt e warehouses PostgreSQL/PostGIS observáveis — além de utilitários de sistema desenvolvidos do zero.',
      resumePillLabel: 'Currículo (PDF)',
      resumeEn: 'English',
      resumePt: 'Português',
      specTitle: 'Arquitetura do warehouse',
      specBadge: 'Airflow + dbt',
      spec1Layer: '01 · Ingestão',
      spec1Tool: 'DAGs Airflow → raw',
      spec2Layer: '02 · Publicação',
      spec2Tool: 'bronze_* preserva OID',
      spec3Layer: '03 · Transformação',
      spec3Tool: 'dbt + PostGIS silver_*',
      spec4Layer: '04 · Consumo',
      spec4Tool: 'matviews gold + grants',
      deSectionTitle: 'Experiência em Engenharia de Dados',
      deSectionSubtitle: 'Atuação em pipelines de produção enquanto preparo repositórios públicos dedicados de Engenharia de Dados para este portfólio',
      // EDIT: Personalize cargo, organização, período e tópicos abaixo conforme desejar.
      deRoleTitle: 'Engenharia de Dados — Pipelines e Modelagem Analítica',
      deRoleMeta: 'Ingestão em Lote · Warehouse Analítico · SQL Espacial',
      deBullet1: 'Automação de fluxos de ingestão de dados públicos com Apache Airflow, garantindo publicação idempotente da staging ao destino e checagem de contratos de schema.',
      deBullet2: 'Modelagem em camadas de bronze a gold com tabelas e materialized views em dbt sobre PostgreSQL/PostGIS.',
      deBullet3: 'Análise e otimização de joins espaciais pesados, estratégias de indexação e planos de execução em ambiente analítico.',
      deStackTitle: 'Stack Principal de Dados',
      deProjectsTitle: 'Projetos de Engenharia de Dados',
      deProjectsSubtitle: 'Pipelines ponta a ponta, repositórios de modelagem e benchmarks reprodutíveis',
      addTitle: 'Outros Projetos de Engenharia',
      addSubtitle: 'Um daemon Bluetooth para desktop Linux e um compilador C-- fora do data warehouse',
      cardCaseStudy: 'Estudo de caso',
      cardRepo: 'GitHub',
      zoomHint: 'Clique para ampliar'
    },
    about: {
      breadcrumbHome: 'Início',
      breadcrumbCurrent: 'Sobre',
      title: 'Sobre',
      lead: 'Engenheiro de Dados com foco em Python, SQL, dbt, Airflow e PostgreSQL/PostGIS — com base sólida em programação de sistemas, ferramentas Linux e software enxuto.',
      expTitle: 'Experiência',
      // EDIT: Personalize sua experiência profissional abaixo.
      exp1Role: 'Estagiário / Engenheiro de Dados Júnior',
      exp1Org: 'Plataforma de Dados GeoBI (Airflow + dbt)',
      exp1Period: 'Atual',
      exp1B1: 'Manutenção e evolução de DAGs de ingestão no Apache Airflow com contratos explícitos de schema e publicação sem quebra de views dependentes.',
      exp1B2: 'Desenvolvimento e documentação de modelos dbt nas camadas staging, intermediate e mart sobre PostgreSQL/PostGIS.',
      exp1B3: 'Atuação em verificações de CI/CD, políticas de grants no banco e análise de desempenho em VMs Linux.',
      eduTitle: 'Formação',
      // EDIT: Personalize seu curso, universidade e período abaixo.
      edu1Degree: 'Bacharelado em Ciência da Computação / Computação (em andamento ou concluído)',
      edu1Org: 'Universidade / Instituição',
      edu1Period: 'Graduação',
      edu1Desc: 'Disciplinas e projetos envolvendo compiladores (Flex/Bison, Código de Três Endereços), bancos de dados, sistemas operacionais e engenharia de software.',
      skillsTitle: 'Stack Técnica',
      skillData: 'Dados e Warehousing',
      skillBackend: 'Linguagens e Sistemas',
      skillInfra: 'Plataforma e Ferramentas',
      contactTitle: 'Contato e Currículo',
      contactLead: 'Aberto a oportunidades em Engenharia de Dados e conversas sobre pipelines, modelagem SQL ou ferramentas de sistema.'
    },
    caseCommon: {
      breadcrumbHome: 'Início',
      breadcrumbWork: 'Outros Projetos',
      viewRepo: 'Ver no GitHub',
      backHome: 'Voltar para todos os projetos',
      problemTitle: 'Problema e Objetivo',
      archTitle: 'Arquitetura e Implementação',
      decisionsTitle: 'Decisões de Engenharia e Trade-offs',
      visualsTitle: 'Telas e Visuais',
      zoomHint: 'Ampliar',
      closeLightbox: 'Fechar'
    },
    melobuds: {
      title: 'Melobuds Taskbar Widget',
      lead: 'Daemon de bandeja para Linux e CLI leves e sem dependências para monitorar bateria e controlar ANC e Modo Jogo no QCY Melobuds ANC (HT05) via BlueZ D-Bus.',
      p1: 'No desktop Linux, os fones QCY HT05 expõem apenas perfis básicos de áudio Bluetooth; consultar a bateria por lado ou alternar cenas de ANC e Modo Jogo normalmente exige pegar o celular e abrir o app da fabricante.',
      p2: 'O projeto conversa diretamente com os fones via BlueZ D-Bus no Ubuntu/GNOME, entregando um indicador fixo na barra superior e uma CLI scriptável usando apenas o Python do sistema (python3-gi e python3-dbus).',
      a1: 'Daemon StatusNotifierItem + DBusMenu em Gio puro (tray.py) exibindo % de bateria e modo ANC/Jogo diretamente no painel e tooltip.',
      a2: 'Codec próprio de anúncios BLE e frames TLV GATT 0xA001 (proto.py) com cache local de MAC.',
      a3: 'Conexão BLE GATT persistente que reconecta automaticamente quando os fones pareiam, tornando trocas instantâneas e refletindo toques físicos nos fones em tempo real.',
      a4: 'CLI (cli.py) para varredura BLE, leitura de status, ajuste de cenas/níveis de ANC (Noisy, Commuting, Indoor, Transparency) e Modo Jogo, com testes em unittest.',
      d1: 'D-Bus em Gio puro em vez de wrappers GTK/AppIndicator: evita bindings obsoletos e pacotes pip extras no Ubuntu 24.04 / GNOME 46.',
      d2: 'Separação entre o codec de protocolo (proto.py) e a camada D-Bus (ble.py, tray.py), permitindo testar parsing e estado do menu de forma determinística sem o hardware conectado.',
      d3: 'Internacionalização EN / PT-BR (i18n.py) salva em configuração XDG e flag --install-autostart para iniciar no login.',
      fig1: 'Indicador na barra superior do GNOME mostrando bateria em tempo real e selo do modo ativo',
      fig2: 'Menu DBusMenu com bateria por lado (L/R), submenus de cena/nível do ANC, Modo Jogo e ação Wake BLE'
    },
    cmm: {
      title: 'Compilador C--',
      lead: 'Compilador para uma linguagem educacional inspirada em C++ (C--) desenvolvido com Flex, Bison e C, gerando Código de Três Endereços (TAC).',
      p1: 'Desenvolvido em equipe na disciplina de Compiladores (com Frederico Maia e Mateus Rodrigues) para levar uma linguagem estilo C desde o fluxo bruto de caracteres até análise léxica, validação sintática/semântica e geração de código intermediário linear.',
      p2: 'Em vez de parar na árvore sintática, o front-end traduz expressões e controle de fluxo diretamente para uma lista encadeada explícita de quádruplas de Código de Três Endereços (op, arg1, arg2, result).',
      a1: 'Analisador léxico (main.l): reconhece palavras-chave (if, else, while, print, read), operadores relacionais/lógicos, literais e identificadores rastreando linha e coluna.',
      a2: 'Parser LALR (parser.y): define precedência e associatividade, mensagens de erro detalhadas (%define parse.error verbose) e propagação semântica via Ttype (tipo, temporário e labels de desvio).',
      a3: 'Tabela de símbolos com escopo: pilha de tabelas hash com encadeamento (HASH_SIZE = 211, multiplicador primo 37) criada em { e liberada em } para escopos léxicos aninhados.',
      a4: 'Gerador de IR TAC (codintermediario.c/.h): aloca temporários (t0, t1, …) e rótulos (L0, L1, …), emitindo instruções para aritmética, lógica booleana, atribuições, if/else, while, print e read.',
      d1: 'IR em lista encadeada em vez de AST completa: manter quádruplas em lista linear (codigo_ir / ultima_instrucao) simplifica a emissão e impressão dos desvios de fluxo.',
      d2: 'Pilha de tabelas hash de tamanho primo: isola declarações por bloco e libera a memória dos símbolos imediatamente ao fechar o escopo.',
      d3: 'Struct Ttype explícita na união do Bison: transporta tipo semântico e nomes de temporários/labels pelas regras de expressão sem adaptações em estado global.',
      diagTitle: 'Pipeline do Compilador (C-- → Código de Três Endereços)',
      diagCaption: 'Etapas completas de compilação implementadas entre main.l, parser.y e codintermediario.c',
      codeInTitle: 'Entrada de exemplo em C--',
      codeOutTitle: 'Código de Três Endereços (3AC) gerado'
    },
    notFound: {
      eyebrow: '404',
      title: 'Página não encontrada',
      lead: 'Esta URL não corresponde a nenhuma página do portfólio. Use os links abaixo para voltar.',
      homeBtn: 'Ir para o Início',
      aboutBtn: 'Sobre'
    }
  };

  function detectLanguage() {
    try {
      var saved = localStorage.getItem('portfolio_lang');
      if (saved === 'en' || saved === 'pt') {
        return saved;
      }
    } catch (_) {
      // Ignore storage errors (private mode, etc.)
    }

    var langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];

    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i] || '').toLowerCase();
      if (code.indexOf('pt') === 0) return 'pt';
      if (code.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  window.PORTFOLIO_I18N = {
    en: EN,
    pt: PT,
    detectLanguage: detectLanguage
  };
})();
