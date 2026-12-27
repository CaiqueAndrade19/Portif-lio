// Lista de projetos do portfólio.
// - capa: imagem 3:4 exibida na "folha de papel" da seção Projetos e na abertura do projeto
// - corPainel / textoPainel: cor do bloco direito de introdução ao abrir o projeto (estilo Ponpon Mania)
// - corCapitulo / textoCapitulo: cor da faixa narrativa intermediária dentro do projeto
// - creditos: pares { rotulo, valor } exibidos abaixo da descrição no painel de abertura
// - galeria: imagens exibidas na rolagem vertical do projeto (principal 16:9, dupla quadrada e dupla de processo)

window.PROJETOS = [
  {
    id: 'banners-twitch',
    titulo: 'Banners e capas Twitch',
    categoria: 'Identidade · Redes sociais',
    resumo: 'Identidade visual, banners e overlays para canal de Valorant na Twitch.',
    descricao:
      'Projeto freelancer focado na criação de uma identidade visual marcante para transmissões de Valorant na Twitch. O sistema reúne banners, telas de espera, painéis modulares e overlays pensados para leitura rápida em live.',
    capa: 'assets/images/projeto-1.svg',
    corPainel: '#007C4B',
    textoPainel: '#FFFFFF',
    corCapitulo: '#FF4655',
    textoCapitulo: '#FFFFFF',
    link: '',
    textoLink: 'ver projeto online',
    creditos: [
      { rotulo: 'Papel', valor: 'Identidade Visual & Direção de Arte' },
      { rotulo: 'Ferramentas', valor: 'Photoshop · Illustrator · Figma' },
      { rotulo: 'Contexto', valor: 'Projeto Freelancer · Twitch' }
    ],
    capituloTitulo: 'Energia competitiva com assinatura própria',
    capituloTexto:
      'A direção visual equilibra recortes geométricos inspirados no universo tático de Valorant com uma paleta proprietária e tipografia forte, garantindo personalidade sem poluir a área de gameplay.',
    galeria: {
      principal: 'assets/images/showcase-wide-1.svg',
      duplaQuadrada: [
        'assets/images/showcase-sq-1.svg',
        'assets/images/showcase-sq-2.svg'
      ],
      duplaProcesso: [
        'assets/images/showcase-board-1.svg',
        'assets/images/showcase-board-2.svg'
      ]
    }
  },
  {
    id: 'identidade-aura',
    titulo: 'Aura Studio',
    categoria: 'Identidade visual',
    resumo: 'Sistema de identidade visual, símbolos e embalagens com linguagem lúdica.',
    descricao:
      'Desenvolvimento completo de identidade visual explorando formas orgânicas, contrastes cromáticos vibrantes e tipografia expressiva pensada para pontos de contato físicos e digitais.',
    capa: 'assets/images/projeto-2.svg',
    corPainel: '#EA99BD',
    textoPainel: '#FFFFFF',
    corCapitulo: '#F87801',
    textoCapitulo: '#FFFFFF',
    link: '',
    textoLink: 'ver no behance',
    creditos: [
      { rotulo: 'Papel', valor: 'Design de Marca & Embalagem' },
      { rotulo: 'Ferramentas', valor: 'Illustrator · Photoshop' },
      { rotulo: 'Ano', valor: '2026' }
    ],
    capituloTitulo: 'Formas expressivas para o dia a dia',
    capituloTexto:
      'Buscamos criar uma linguagem gráfica calorosa e memorável. Selos, ilustrações vetoriais e códigos de cor ajudam o usuário a reconhecer cada linha de produto imediatamente.',
    galeria: {
      principal: 'assets/images/showcase-wide-1.svg',
      duplaQuadrada: [
        'assets/images/showcase-sq-2.svg',
        'assets/images/showcase-sq-1.svg'
      ],
      duplaProcesso: [
        'assets/images/showcase-board-1.svg',
        'assets/images/showcase-board-2.svg'
      ]
    }
  },
  {
    id: 'campanha-pulso',
    titulo: 'Campanha Pulso',
    categoria: 'Redes sociais',
    resumo: 'Direção de arte e peças modulares para campanha digital em redes sociais.',
    descricao:
      'Série de desdobramentos visuais para campanha digital, combinando grids editoriais, tipografia em destaque e composições de alto contraste para feed, stories e carrosséis interativos.',
    capa: 'assets/images/projeto-3.svg',
    corPainel: '#7C7EFF',
    textoPainel: '#FFFFFF',
    corCapitulo: '#171717',
    textoCapitulo: '#F5F5F5',
    link: '',
    textoLink: 'ver campanha',
    creditos: [
      { rotulo: 'Papel', valor: 'Direção de Arte & Social Media' },
      { rotulo: 'Ferramentas', valor: 'Figma · Photoshop' },
      { rotulo: 'Ano', valor: '2026' }
    ],
    capituloTitulo: 'Ritmo visual no scroll',
    capituloTexto:
      'Cada card foi desenhado como parte de uma sequência contínua: blocos de cor sólida e contrastes tipográficos guiam o olhar de tela em tela com clareza e impacto.',
    galeria: {
      principal: 'assets/images/showcase-wide-1.svg',
      duplaQuadrada: [
        'assets/images/showcase-sq-1.svg',
        'assets/images/showcase-sq-2.svg'
      ],
      duplaProcesso: [
        'assets/images/showcase-board-2.svg',
        'assets/images/showcase-board-1.svg'
      ]
    }
  },
  {
    id: 'cotidiano-app',
    titulo: 'Cotidiano App',
    categoria: 'UI Design',
    resumo: 'Interface mobile focada em organização criativa simples e acolhedora.',
    descricao:
      'Projeto de interface digital pensado para o uso cotidiano, unindo componentes táteis, hierarquia clara e microinterações leves para organizar tarefas e referências visuais sem fricção.',
    capa: 'assets/images/projeto-4.svg',
    corPainel: '#F87801',
    textoPainel: '#FFFFFF',
    corCapitulo: '#007C4B',
    textoCapitulo: '#FFFFFF',
    link: '',
    textoLink: 'abrir protótipo',
    creditos: [
      { rotulo: 'Papel', valor: 'UI/UX Design & Prototipação' },
      { rotulo: 'Ferramentas', valor: 'Figma · Illustrator' },
      { rotulo: 'Ano', valor: '2026' }
    ],
    capituloTitulo: 'Design com sentimento e uso real',
    capituloTexto:
      'Todo o fluxo foi construído priorizando conforto visual, botões acessíveis com uma mão só e cartões modulares que transformam a rotina diária em uma experiência leve.',
    galeria: {
      principal: 'assets/images/showcase-wide-1.svg',
      duplaQuadrada: [
        'assets/images/showcase-sq-2.svg',
        'assets/images/showcase-sq-1.svg'
      ],
      duplaProcesso: [
        'assets/images/showcase-board-1.svg',
        'assets/images/showcase-board-2.svg'
      ]
    }
  }
];
