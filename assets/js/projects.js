(function () {
  'use strict';

  window.PORTFOLIO_PROJECTS = {
    // Add Data Engineering projects here as soon as they are ready.
    // While this array is empty, the Data Engineering Projects section stays hidden on Home.
    // Example:
    // {
    //   slug: 'de-pipeline-example',
    //   url: 'projects/de-pipeline-example/',
    //   repoUrl: 'https://github.com/GuiAzevedo04/de-pipeline-example',
    //   image: 'assets/images/de-pipeline.png',
    //   tags: ['Python', 'Airflow', 'dbt', 'PostgreSQL'],
    //   en: {
    //     title: 'Example Data Pipeline',
    //     summary: 'Short 2-line problem and measurable outcome.',
    //     alt: 'Architecture diagram of Example Data Pipeline'
    //   },
    //   pt: {
    //     title: 'Pipeline de Dados Exemplo',
    //     summary: 'Resumo curto de 2 linhas com problema e resultado.',
    //     alt: 'Diagrama de arquitetura do Pipeline de Dados Exemplo'
    //   }
    // }
    dataEngineering: [],

    additional: [
      {
        slug: 'melobuds-widget',
        url: 'projects/melobuds-widget/',
        repoUrl: 'https://github.com/GuiAzevedo04/melobuds_taskbar_widget',
        image: 'assets/images/melobuds-menu.png',
        thumbClass: 'thumb-contain',
        en: {
          title: 'Melobuds Taskbar Widget',
          summary: 'Zero-dependency Linux system tray daemon and CLI over BlueZ D-Bus for real-time QCY HT05 battery monitoring, ANC scenes, and Game Mode.',
          alt: 'DBusMenu tray popup showing left/right battery and ANC mode toggles',
          tags: ['Python', 'BlueZ D-Bus', 'BLE GATT', 'Linux Tray']
        },
        pt: {
          title: 'Melobuds Taskbar Widget',
          summary: 'Daemon de bandeja para Linux e CLI sem dependências via BlueZ D-Bus para bateria em tempo real, cenas de ANC e Modo Jogo no QCY HT05.',
          alt: 'Menu de bandeja DBusMenu mostrando bateria L/R e controles de modo ANC',
          tags: ['Python', 'BlueZ D-Bus', 'BLE GATT', 'Bandeja Linux']
        }
      },
      {
        slug: 'cmm-compiler',
        url: 'projects/cmm-compiler/',
        repoUrl: 'https://github.com/GuiAzevedo04/C--Compiler',
        previewType: 'cmm-diagram',
        en: {
          title: 'C-- Compiler',
          summary: 'Compiler for a C++-inspired language built with Flex, Bison, and scoped hash tables, lowering expressions and control flow to Three-Address Code.',
          alt: 'Compiler pipeline from C-- source through Flex, Bison, symbol table, and Three-Address Code IR',
          tags: ['C', 'Flex', 'Bison', 'Three-Address Code']
        },
        pt: {
          title: 'Compilador C--',
          summary: 'Compilador para linguagem inspirada em C++ feito com Flex, Bison e tabelas hash com escopo, gerando Código de Três Endereços (TAC).',
          alt: 'Pipeline do compilador de código C-- passando por Flex, Bison, tabela de símbolos e IR TAC',
          tags: ['C', 'Flex', 'Bison', 'Código de Três Endereços']
        }
      }
    ]
  };
})();
