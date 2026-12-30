// Lista de projetos do portfólio.
// - capa: imagem 3:4 exibida na "folha de papel" da seção Projetos e na abertura do projeto
// - corPainel / textoPainel: cor do bloco direito de introdução ao abrir o projeto (estilo Ponpon Mania)
// - corCapitulo / textoCapitulo: cor da faixa narrativa e da barra de progresso inferior
// - blocos: lista flexível de seções verticais do case (ou "galeria" padrão nos placeholders)

window.PROJETOS = [
  {
    id: 'estudio-aratis',
    titulo: 'Estúdio Aratis — Games Indie',
    categoria: 'Identidade Visual · UI/UX Design',
    resumo: 'Branding imersivo, sistema de símbolos e interface digital para estúdio independente de jogos de mistério.',
    descricao:
      'Identidade de marca criada para traduzir a essência de mistério, enigma e narrativa envolvente do Estúdio Aratis em um sistema gráfico de alto contraste, tipografia enigmática, sigilos originais e presença digital consistente.',
    capa: 'assets/images/estudio-aratis/capa.jpg',
    corPainel: '#4A0E17',
    textoPainel: '#F2F2F2',
    corCapitulo: '#CC0000',
    textoCapitulo: '#FFFFFF',
    link: 'https://www.behance.net/gallery/258259541/Estudio-Aratis-Identidade-Visual-para-Games-Indie',
    textoLink: 'ver projeto no behance ↗',
    creditos: [
      { rotulo: 'Papel', valor: 'Designer UI & Diretor de Arte' },
      { rotulo: 'Tipo', valor: 'Projeto Comercial · Identidade de Marca' },
      { rotulo: 'Foco', valor: 'Branding, Elementos Visuais, Social & Site' },
      { rotulo: 'Ferramentas', valor: 'Figma' }
    ],
    blocos: [
      {
        tipo: 'imagem',
        fundo: '#0A0A0A',
        src: 'assets/images/estudio-aratis/hero-banner.jpg',
        alt: 'Abertura Estúdio Aratis — O mistério começa antes do jogo'
      },
      {
        tipo: 'narrativa',
        fundo: '#4A0E17',
        cor: '#F2F2F2',
        titulo: 'Dar forma ao desconhecido.',
        texto:
          'O emblema circular encontra um wordmark de traço rúnico, acompanhado por sigilos autorais, tipografia ornamental e contrastes entre sombra e vermelho sangue — transformando cada ponto de contato do estúdio em uma pista.'
      },
      {
        tipo: 'vitrine',
        fundo: '#0A0A0A',
        cor: '#F2F2F2',
        linhas: [
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/logotipo-signo.jpg',
                alt: '02 / Logotipo & Signo — construção, área de proteção e versões'
              }
            ]
          },
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/sistema-visual.jpg',
                alt: '03 / Sistema Visual — paleta de cores e tipografias Cinzel Decorative e Raleway'
              }
            ]
          },
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/simbolos-grafismos.jpg',
                alt: '04 / Texturas, Símbolos & Grafismos — sigilos originais e tipografia ornamental'
              }
            ]
          },
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/presenca-site.jpg',
                alt: '05 / Presença Digital — proposta de interface para o site do Estúdio Aratis'
              }
            ]
          },
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/instagram-comunidade.jpg',
                alt: '06 / Instagram & Comunidade — campanhas e artes originais para feed e stories'
              }
            ]
          },
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/ativacao-evento.jpg',
                alt: '07 / Ativação & Experiência de Evento — proposta conceitual de estande para feiras de games'
              }
            ]
          },
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/estudio-aratis/merch-eventos.jpg',
                alt: '08 / Material Promocional & Merch — camiseta, credencial press pass, stickers e painel de LED'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'jeans-for-change-youcom',
    titulo: 'Jeans for Change — Youcom',
    categoria: 'Design Gráfico · Publicidade',
    resumo: 'Identidade visual promocional e estratégia de divulgação para campanha de economia circular da Youcom.',
    descricao:
      'Comunicação promocional criada para incentivar o público jovem a entregar jeans antigos nas lojas Youcom em troca de 15% OFF em uma peça nova, unindo consumo consciente, apelo urbano e benefício direto.',
    capa: 'assets/images/jeans-for-change/capa.jpg',
    corPainel: '#0B2030',
    textoPainel: '#FFFFFF',
    corCapitulo: '#141414',
    textoCapitulo: '#FFFFFF',
    link: 'https://www.behance.net/gallery/258256143/Jeans-for-Change-Estratgia-de-Divulgacao-Youcom',
    textoLink: 'ver projeto no behance ↗',
    creditos: [
      { rotulo: 'Papel', valor: 'Designer Gráfico & Diretor de Arte' },
      { rotulo: 'Tipo', valor: 'Projeto Conceitual · Campanha Promocional' },
      { rotulo: 'Foco', valor: 'PDV, Redes Sociais & Engajamento de Marca' },
      { rotulo: 'Ferramentas', valor: 'Figma · Photoshop' }
    ],
    blocos: [
      {
        tipo: 'imagem',
        fundo: '#F2F2F2',
        src: 'assets/images/jeans-for-change/hero-banner.jpg',
        alt: 'Banner principal da campanha Youcom Jeans for Change — 15% OFF'
      },
      {
        tipo: 'narrativa',
        fundo: '#141414',
        cor: '#FFFFFF',
        titulo: 'Uma segunda chance. Um novo motivo para mudar.',
        texto:
          'A estratégia estrutura a jornada em três etapas — Atrair no armário, Mobilizar a ida até a loja e Converter com 15% OFF — usando tipografia urbana e alto contraste para leitura imediata em feeds e corredores de shopping.'
      },
      {
        tipo: 'imagem',
        fundo: '#F2F2F2',
        src: 'assets/images/jeans-for-change/linguagem-visual.jpg',
        alt: 'Linguagem visual da campanha: paleta Índigo profundo #0B2030, tipografia Inter e grafismos promocionais'
      },
      {
        tipo: 'imagem',
        fundo: '#E6E6E6',
        src: 'assets/images/jeans-for-change/comunicacao-digital.jpg',
        alt: 'Comunicação digital: carrossel para feed e templates de Stories e Reels'
      },
      {
        tipo: 'vitrine',
        fundo: '#0B2030',
        cor: '#FFFFFF',
        linhas: [
          {
            colunas: 1,
            itens: [
              {
                src: 'assets/images/jeans-for-change/pdv-cartaz.jpg',
                alt: 'Cartaz de shopping e ponto de venda na loja Youcom',
                legenda: '01 / Cartaz de Shopping & PDV — leitura de impacto na entrada da loja física.'
              }
            ]
          },
          {
            colunas: 2,
            itens: [
              {
                src: 'assets/images/jeans-for-change/ooh-totem.jpg',
                alt: 'Totem digital OOH no corredor do shopping',
                legenda: '02 / Totem Digital OOH — mídia vertical no corredor do shopping.'
              },
              {
                src: 'assets/images/jeans-for-change/pdv-urna.jpg',
                alt: 'Estação de coleta sinalizada para entrega do jeans antigo',
                legenda: '03 / Estação de Coleta — ponto de contato que transforma intenção em ação.'
              }
            ]
          },
          {
            colunas: 2,
            itens: [
              {
                src: 'assets/images/jeans-for-change/foto-1.jpg',
                alt: 'Fotografia editorial conceitual de denim em movimento',
                legenda: 'Denim em movimento — direção fotográfica editorial.'
              },
              {
                src: 'assets/images/jeans-for-change/foto-2.jpg',
                alt: 'Detalhe de textura e lavagem de peças jeans empilhadas',
                legenda: 'Textura, lavagem e detalhe — jeans em exposição.'
              }
            ]
          }
        ]
      }
    ]
  },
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
