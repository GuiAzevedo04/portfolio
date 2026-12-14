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
        description: 'Background, embedded bilingual PDF resume preview, and contact details for Guilherme L. Azevedo.'
      },
      melobuds: {
        title: 'Melobuds Taskbar Widget — Case Study | Guilherme L. Azevedo',
        description: 'Zero-dependency Linux system tray daemon and CLI for QCY Melobuds ANC (HT05) over BlueZ D-Bus.'
      },
      cmm: {
        title: 'C-- Compiler — Case Study | Guilherme L. Azevedo',
        description: 'Flex, Bison, and C compiler for a C++-inspired language targeting Three-Address Code (TAC).'
      }
    },
    nav: {
      skip: 'Skip to content',
      work: 'Work',
      about: 'About',
      resume: 'Resume',
      mainAria: 'Main navigation',
      breadcrumbAria: 'Breadcrumb',
      email: 'Email',
      themeAuto: 'Theme: Auto',
      themeLight: 'Theme: Light',
      themeDark: 'Theme: Dark',
      langAria: 'Language selector'
    },
    home: {
      headline: 'Data Engineer building spatial pipelines and Linux systems tools',
      lead: 'Focused on reproducible batch ingestion with Apache Airflow, layered SQL modeling in dbt, and observable PostgreSQL/PostGIS warehouses — alongside systems and Linux tools built from scratch.',
      viewResume: 'Resume',
      specTitle: 'Warehouse architecture',
      specAria: 'Warehouse pipeline summary',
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
      cardRepo: 'GitHub'
    },
    about: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'About',
      title: 'About',
      lead: 'Data Engineer working with Python, SQL, dbt, Airflow, and PostgreSQL/PostGIS — with strong roots in systems programming, Linux tooling, and dependency-light software.',
      resumeTitle: 'Resume',
      resumeSubtitle: 'Choose the resume language below independently of the site language. On mobile browsers, use Open or Download.',
      resumeLangLabel: 'Resume language',
      resumeLangAria: 'Resume language',
      langEn: 'English',
      langPt: 'Portuguese',
      openPdf: 'Open PDF',
      downloadPdf: 'Download PDF',
      pdfAriaEn: 'Embedded resume PDF preview (English)',
      pdfAriaPt: 'Embedded resume PDF preview (Portuguese)',
      pdfFallbackText: 'Inline PDF preview is not available in this browser (or the PDF file has not been uploaded yet).'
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
      expandAria: 'Expand screenshot',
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
      diagAria: 'Compiler pipeline diagram: C-- Source to Flex Lexer to Bison LALR Parser to Scoped Hash Table and Three-Address Code IR',
      diagSource: 'C-- Source',
      diagInput: 'input stream',
      diagTac: 'Three-Address Code',
      diagScopeStack: 'Scope Stack (HASH_SIZE = 211)',
      cardScopeHash: 'Scope Hash',
      cardTac: '3-Address Code',
      tagTac: 'Three-Address Code',
      diagCaption: 'End-to-end compilation stages implemented across main.l, parser.y, and codintermediario.c',
      codeInTitle: 'Sample C-- input',
      codeOutTitle: 'Generated Three-Address Code (3AC)'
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
        description: 'Resumo profissional, visualização do currículo em PDF bilíngue e contato de Guilherme L. Azevedo.'
      },
      melobuds: {
        title: 'Melobuds Taskbar Widget — Estudo de Caso | Guilherme L. Azevedo',
        description: 'Daemon de bandeja para Linux e CLI sem dependências externas para QCY Melobuds ANC (HT05) via BlueZ D-Bus.'
      },
      cmm: {
        title: 'Compilador C-- — Estudo de Caso | Guilherme L. Azevedo',
        description: 'Compilador em Flex, Bison e C para uma linguagem inspirada em C++, gerando Código de Três Endereços (TAC).'
      }
    },
    nav: {
      skip: 'Ir para o conteúdo',
      work: 'Projetos',
      about: 'Sobre',
      resume: 'Currículo',
      mainAria: 'Navegação principal',
      breadcrumbAria: 'Navegação estrutural',
      email: 'E-mail',
      themeAuto: 'Tema: Auto',
      themeLight: 'Tema: Claro',
      themeDark: 'Tema: Escuro',
      langAria: 'Seletor de idioma'
    },
    home: {
      headline: 'Engenheiro de Dados construindo pipelines espaciais e ferramentas Linux',
      lead: 'Foco em ingestão em lote reprodutível com Apache Airflow, modelagem SQL em camadas no dbt e warehouses PostgreSQL/PostGIS observáveis — além de utilitários de sistema desenvolvidos do zero.',
      viewResume: 'Currículo',
      specTitle: 'Arquitetura do warehouse',
      specAria: 'Resumo do pipeline do warehouse',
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
      cardRepo: 'GitHub'
    },
    about: {
      breadcrumbHome: 'Início',
      breadcrumbCurrent: 'Sobre',
      title: 'Sobre',
      lead: 'Engenheiro de Dados com foco em Python, SQL, dbt, Airflow e PostgreSQL/PostGIS — com base sólida em programação de sistemas, ferramentas Linux e software enxuto.',
      resumeTitle: 'Currículo',
      resumeSubtitle: 'Escolha o idioma do currículo abaixo de forma independente do site. Em navegadores móveis, use Abrir ou Baixar.',
      resumeLangLabel: 'Idioma do currículo',
      resumeLangAria: 'Idioma do currículo',
      langEn: 'Inglês',
      langPt: 'Português',
      openPdf: 'Abrir PDF',
      downloadPdf: 'Baixar PDF',
      pdfAriaEn: 'Visualização embutida do currículo em PDF (Inglês)',
      pdfAriaPt: 'Visualização embutida do currículo em PDF (Português)',
      pdfFallbackText: 'A visualização embutida de PDF não está disponível neste navegador (ou o arquivo PDF ainda não foi enviado).'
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
      expandAria: 'Ampliar captura de tela',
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
      diagAria: 'Diagrama do pipeline do compilador: Código C-- para Flex Lexer, Parser Bison LALR, Tabela Hash com Escopo e IR de Código de Três Endereços',
      diagSource: 'Código C--',
      diagInput: 'fluxo de entrada',
      diagTac: 'Código 3 Endereços',
      diagScopeStack: 'Pilha de Escopo (HASH_SIZE = 211)',
      cardScopeHash: 'Hash de Escopo',
      cardTac: 'Código 3 End.',
      tagTac: 'Código de Três Endereços',
      diagCaption: 'Etapas completas de compilação implementadas entre main.l, parser.y e codintermediario.c',
      codeInTitle: 'Entrada de exemplo em C--',
      codeOutTitle: 'Código de Três Endereços (3AC) gerado'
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
