# Portfólio — Caique Andrade

Projeto do portfólio de design digital com estética artesanal (textura de papel, granulado, traços animados e tela interativa para riscar no hero), migrado e organizado a partir do arquivo `index.html` inicial.

## Estrutura

```text
portfolio-caique/
├── index.html          # Estrutura da página (Hero, Projetos, Sobre, Contato, Modal)
├── css/
│   └── styles.css      # Identidade visual, texturas, animações e responsividade
├── js/
│   ├── projects.js     # Lista de projetos (fácil de editar sem mexer no layout)
│   └── main.js         # Nome animado, canvas de rabiscos, cards e modal
└── assets/
    └── images/         # Imagens/capas dos projetos
```

## Como personalizar

1. **Projetos e imagens:** salve suas imagens em `assets/images/` e edite `js/projects.js` preenchendo `titulo`, `categoria`, `resumo`, `descricao`, `imagem` e (opcionalmente) `link`.
2. **Sobre você:** edite a seção `#sobre` em `index.html` (texto de apresentação, ferramentas, datas da Fatec e experiências).
3. **Contato:** substitua os placeholders de e-mail, LinkedIn e Behance na seção `#contato` em `index.html`.

## Como visualizar

Você pode abrir `index.html` diretamente no navegador (duplo clique) — o projeto não depende de etapa de build.
