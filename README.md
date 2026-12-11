# Luiz Guilherme | Portfólio

Este é meu portfólio pessoal: um espaço para apresentar minha trajetória, meus projetos e o que venho aprendendo na área de tecnologia.

## Sobre o projeto

Criei o portfólio para reunir em um só lugar meus estudos, projetos próprios e formas de contato. Mais do que uma página de apresentação, ele registra minha evolução como estudante e desenvolvedor em formação — aprendendo ao construir, testar e melhorar ideias.

O site conduz quem visita por essa história: quem sou, o que exploro, como posso ajudar, o que já construí e como podemos conversar sobre uma ideia.

## Como foi desenvolvido

O site é estático e usa React com JavaScript, Vite e CSS tradicional. As páginas são pré-compiladas para arquivos estáticos e podem ser publicadas pelo GitHub Pages.

As revelações durante a rolagem usam `IntersectionObserver`; a página combina uma entrada tipográfica sequencial, faixa editorial em movimento, cursor auxiliar, botões magnéticos e movimento sutil nos grafismos dos projetos. Esses efeitos dependem de ponteiro fino, não substituem o cursor do sistema e respeitam `prefers-reduced-motion`. O menu mobile e os detalhes dos serviços também funcionam por teclado.

Para executar localmente, instale as dependências com `npm install` e inicie o Vite com `npm run dev`. Para gerar os arquivos de publicação, use `npm run build`; o resultado fica em `dist/`. `npm run preview` permite conferir localmente a versão compilada.

O Vite usa a base `/portfolio/`, correspondente ao caminho do projeto no GitHub Pages. O workflow em `.github/workflows/deploy.yml` compila e publica `dist/` a cada envio para `main`; na configuração do repositório, selecione **Settings → Pages → Build and deployment → GitHub Actions**.

## Estrutura do projeto

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
├── public/
│   └── assets/
│       ├── icons/
│       │   └── mark.svg
│       └── images/
│           ├── album-01-praia.png
│           ├── album-02-medalhas.png
│           ├── album-03-passeio.png
│           ├── album-04-programacao.png
│           ├── album-05-instrumentos.png
│           ├── noven-labs-capture.png
│           └── profile-photo.png
├── css/
│   └── styles.css
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── pages.jsx
│   └── useSiteInteractions.js
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
├── politica-de-privacidade.html
├── termos-de-uso.html
└── README.md
```

## Projetos apresentados

- **[Noven Labs](https://noven-labs.vercel.app/)** — projeto próprio para explorar desenvolvimento web, sistemas e soluções digitais voltadas a negócios.
- **[Este portfólio](https://github.com/Lagz-dev/portfolio)** — projeto pessoal para apresentar minha trajetória e praticar desenvolvimento web, responsividade, acessibilidade e decisões de interface.

## Design e UI/UX

A identidade combina grafite, cobre e marfim em seções de ritmos diferentes. A comunicação em primeira pessoa apresenta minha rotina de estudante e desenvolvedor em formação, enquanto a seção de tecnologias distingue os fundamentos que já conheço dos assuntos que estou estudando na formação Full Stack. Rabiscos e comentários autorais em SVG acrescentam uma camada de giz sem depender de bibliotecas ou fontes externas; os traços aparecem com a rolagem e respeitam movimento reduzido. Tipografia expressiva, composições gráficas próprias e microinterações dão contexto aos projetos. A apresentação do Noven Labs usa uma captura real do site; não são apresentados resultados simulados. A interface adapta a navegação a telas menores e mantém foco visível e conteúdo semântico.

## Evolução

Este portfólio acompanha meu aprendizado e pode mudar junto com os projetos. Quero seguir melhorando design, acessibilidade e performance, além de registrar novas experiências conforme elas acontecem.

> Construído para mostrar onde estou hoje. Evoluindo para acompanhar onde quero chegar.

## Acesso

- [Portfólio online](https://lagz-dev.github.io/portfolio/)
- [Repositório no GitHub](https://github.com/Lagz-dev/portfolio)
- [Meu GitHub](https://github.com/Lagz-dev)
