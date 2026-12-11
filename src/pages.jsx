import React from "react";
import HeroScene from "./components/HeroScene.jsx";

function HeroSection() {
  return (
    <section className={"hero"} id={"inicio"} aria-labelledby={"hero-title"}>
      {"\n      "}
      <HeroScene />
      {"\n      "}
      <div className={"hero-grid container"}>
        {"\n        "}
        <div className={"hero-copy"}>
          {"\n          "}
          <p className={"eyebrow"}>
            <span className={"eyebrow-rule"} aria-hidden={"true"}></span>
            {" ESTUDANTE DO ENSINO M\u00c9DIO "}
            <span className={"eyebrow-divider"}>{"/"}</span>
            {" DEV EM FORMA\u00c7\u00c3O"}
          </p>
          {"\n          "}
          <h1 id={"hero-title"}>
            {"\n            "}
            <span className={"hero-title-line"}>
              <span>
                {"E a\u00ed,"}
                <br />
                {" eu sou o "}
                <br />
                {"tal do "}
              </span>
            </span>
            {"\n            "}
            <span className={"hero-title-line"}>
              <em className={"name-hover"}>{" Luiz"}</em>
            </span>
            {"\n          "}
          </h1>
          {"\n          "}
          <p className={"hero-lede"}>
            {"\n            Me chamo "}
            <b className={"name-hover"}>{"Luiz Guilherme!"}</b>
            {" Programador Front-End e futuro Dev. Full-Stack!\n            "}
            <br />
            <br />
            {" Eu posso resolver seus problemas e aprender com eles! "}
            <br />
            {"\n            (S\u00e3o dois coelho em uma cajadada s\u00f3!)\n          "}
          </p>
          {"\n          "}
          <div className={"hero-actions"}>
            {"\n            "}
            <a className={"button button-copper"} href={"#projetos"} data-magnetic="">
              {"\n              Ver meus projetos\n              "}
              <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                {"\n                "}
                <path d={"M3 13 13 3M5 3h8v8"}></path>
                {"\n              "}
              </svg>
              {"\n            "}
            </a>
            {"\n            "}
            <a className={"text-link"} href={"#atuacao"}>
              {"O que ando explorando "}
              <span aria-hidden={"true"}>{"\u2193"}</span>
            </a>
            {"\n          "}
          </div>
          {"\n          "}
          <div className={"hero-signature"}>
            {"\n            "}
            <span className={"availability-dot"} aria-hidden={"true"}></span>
            {"\n            "}
            <span>{"Aberto a projetos e ideias"}</span>
            {"\n            "}
            <span className={"signature-line"} aria-hidden={"true"}></span>
            {"\n            "}
            <span className={"hero-location"}>{"CURIOSO \u00b7 TESTANDO \u00b7 APRENDENDO"}</span>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n\n        "}
        <figure className={"hero-visual"}>
          {"\n          "}
          <div className={"chalk-note chalk-portrait-note chalk-annotation"} data-reveal="" aria-hidden={"true"}>
            {"\n            "}
            <span>{"Tenho fotos melhores..."}</span>
            {"\n            "}
            <svg className={"chalk-doodle"} viewBox={"0 0 150 64"}>
              {"\n              "}
              <g filter={"url(#chalk-grain)"}>
                {"\n                "}
                <path className={"chalk-stroke chalk-stroke--soft"} pathLength={"100"} d={"M8 8c27-4 52 4 73 16s35 22 54 26"}></path>
                {"\n                "}
                <path className={"chalk-stroke"} pathLength={"100"} d={"M8 9c28-3 50 5 72 17s35 22 54 25"}></path>
                {"\n                "}
                <path className={"chalk-stroke"} pathLength={"100"} d={"M125 38c3 5 7 9 10 13-7 0-12 1-17 4"}></path>
                {"\n              "}
              </g>
              {"\n            "}
            </svg>
            {"\n          "}
          </div>
          {"\n          "}
          <div className={"portrait-frame"}>
            {"\n            "}
            <span className={"portrait-index"}>{"LG / 01\u201404"}</span>
            {"\n            "}
            <img className={"profile-photo"} src={"assets/images/profile-photo.png"} alt={"Retrato de Luiz Guilherme."} width={"768"} height={"900"} fetchPriority={"high"} />
            {"\n            "}
            <span className={"portrait-caption"}>
              {"SEMPRE TESTANDO"}
              <br />
              {"UMA IDEIA NOVA"}
            </span>
            {"\n          "}
          </div>
          {"\n          "}
          <svg className={"hero-orbit"} viewBox={"0 0 420 420"} fill={"none"} aria-hidden={"true"}>
            {"\n            "}
            <circle cx={"210"} cy={"210"} r={"155"}></circle>
            {"\n            "}
            <ellipse cx={"210"} cy={"210"} rx={"188"} ry={"92"} transform={"rotate(-34 210 210)"}></ellipse>
            {"\n            "}
            <circle className={"orbit-point"} cx={"354"} cy={"113"} r={"5"}></circle>
            {"\n          "}
          </svg>
          {"\n          "}
          <span className={"hero-serial"} aria-hidden={"true"}>
            {"PESSOAL"}
            <br />
            {"01 / 04"}
          </span>
          {"\n        "}
        </figure>
        {"\n      "}
      </div>
      {"\n\n      "}
      <div className={"hero-bottom container"}>
        {"\n        "}
        <span>{"PORTF\u00d3LIO PESSOAL / 2026"}</span>
        {"\n        "}
        <a href={"#atuacao"}>
          {"DESCE A\u00cd, TEM MAIS "}
          <span aria-hidden={"true"}>{"\u2193"}</span>
        </a>
        {"\n        "}
        <span>{"FEITO POR MIM, EM EVOLU\u00c7\u00c3O"}</span>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function DisciplineMarquee() {
  return (
    <section className={"discipline-marquee"} aria-label={"Coisas que gosto de explorar"}>
      {"\n      "}
      <p className={"sr-only"}>{"\n        Programa\u00e7\u00e3o, interfaces, projetos pr\u00f3prios, tecnologia e aprendizado na pr\u00e1tica.\n      "}</p>
      {"\n      "}
      <div className={"discipline-marquee__viewport"}>
        {"\n        "}
        <div className={"discipline-marquee__track"} aria-hidden={"true"}>
          {"\n          "}
          <div className={"discipline-marquee__group"}>
            {"\n            "}
            <span>{"PROGRAMAR"}</span>
            <i></i>
            {"\n            "}
            <span>{"CRIAR INTERFACES"}</span>
            <i></i>
            {"\n            "}
            <span>{"TESTAR IDEIAS"}</span>
            <i></i>
            {"\n            "}
            <span>{"PROJETOS PR\u00d3PRIOS"}</span>
            <i></i>
            {"\n            "}
            <span>{"APRENDER NA PR\u00c1TICA"}</span>
            <i></i>
            {"\n          "}
          </div>
          {"\n          "}
          <div className={"discipline-marquee__group"}>
            {"\n            "}
            <span>{"PROGRAMAR"}</span>
            <i></i>
            {"\n            "}
            <span>{"CRIAR INTERFACES"}</span>
            <i></i>
            {"\n            "}
            <span>{"TESTAR IDEIAS"}</span>
            <i></i>
            {"\n            "}
            <span>{"PROJETOS PR\u00d3PRIOS"}</span>
            <i></i>
            {"\n            "}
            <span>{"APRENDER NA PR\u00c1TICA"}</span>
            <i></i>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function ServicesSection() {
  return (
    <section className={"services-section section-light"} id={"atuacao"} aria-labelledby={"services-title"}>
      {"\n      "}
      <div className={"container"}>
        {"\n        "}
        <div className={"section-heading services-heading"} data-reveal="">
          {"\n          "}
          <div>
            {"\n            "}
            <p className={"eyebrow eyebrow-dark"}>
              <span className={"eyebrow-rule"} aria-hidden={"true"}></span>
              {" COISAS QUE ME\n              INTERESSAM"}
            </p>
            {"\n            "}
            <h2 id={"services-title"}>
              {"O que ando"}
              <br />
              <em>
                <span className={"chalk-underlined"}>
                  {"explorando.\n                  "}
                  <svg className={"chalk-doodle chalk-underline-doodle"} viewBox={"0 0 180 14"} aria-hidden={"true"} focusable={"false"}>
                    {"\n                    "}
                    <g filter={"url(#chalk-grain)"}>
                      {"\n                      "}
                      <path className={"chalk-stroke chalk-stroke--green chalk-stroke--soft"} pathLength={"100"} d={"M3 9c34-6 69 1 101-3s53-2 73 1"}></path>
                      {"\n                      "}
                      <path className={"chalk-stroke chalk-stroke--green"} pathLength={"100"} d={"M5 10c34-5 67 0 99-2s54-2 70 0"}></path>
                      {"\n                    "}
                    </g>
                    {"\n                  "}
                  </svg>
                </span>
              </em>
            </h2>
            {"\n            "}
            <p className={"chalk-note chalk-explore-note chalk-annotation"} data-reveal="" aria-hidden={"true"}>
              {"\n              "}
              <svg className={"chalk-doodle"} viewBox={"0 0 68 42"}>
                {"\n                "}
                <g filter={"url(#chalk-grain)"}>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--green chalk-stroke--soft"} pathLength={"100"} d={"M55 33c-25-2-35-12-49-26"}></path>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--green"} pathLength={"100"} d={"M54 32C30 29 20 18 7 7"}></path>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--green"} pathLength={"100"} d={"M7 7c6 1 10 1 14-1M7 7c2 5 3 9 2 13"}></path>
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
              {"\n              "}
              <span>{"tem muita coisa pra testar ainda"}</span>
              {"\n            "}
            </p>
            {"\n          "}
          </div>
          {"\n          "}
          <p className={"section-intro"}>{"\n            Gosto de pegar uma ideia, experimentar ferramentas e ver no que ela pode dar.\n            Aqui est\u00e3o algumas das coisas que venho praticando nos meus projetos.\n          "}</p>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className={"services-layout"}>
          {"\n          "}
          <p className={"services-aside"} data-reveal="">
            {"\n            POR ONDE TENHO "}
            <br />
            {"EXPERIMENTADO\n            "}
            <span>{"WEB / IDEIAS / APRENDIZADO"}</span>
            {"\n          "}
          </p>
          {"\n          "}
          <div className={"service-list"}>
            {"\n            "}
            <details className={"service-item"} name={"services"} data-reveal="">
              {"\n              "}
              <summary>
                {"\n                "}
                <span className={"service-index"}>{"01"}</span>
                {"\n                "}
                <span className={"service-name"}>{"Sites e p\u00e1ginas web"}</span>
                {"\n                "}
                <span className={"service-short"}>{"Aprender a transformar uma ideia em uma p\u00e1gina que funciona."}</span>
                {"\n                "}
                <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                  {"\n                  "}
                  <path d={"M3 8h10M8 3l5 5-5 5"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </summary>
              {"\n              "}
              <p>{"Gosto de pensar em como organizar o conte\u00fado e deixar cada p\u00e1gina f\u00e1cil de entender e usar."}</p>
              {"\n            "}
            </details>
            {"\n            "}
            <details className={"service-item"} name={"services"} data-reveal="">
              {"\n              "}
              <summary>
                {"\n                "}
                <span className={"service-index"}>{"02"}</span>
                {"\n                "}
                <span className={"service-name"}>{"Portf\u00f3lios e interfaces"}</span>
                {"\n                "}
                <span className={"service-short"}>{"Juntar visual, conte\u00fado e navega\u00e7\u00e3o num s\u00f3 lugar."}</span>
                {"\n                "}
                <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                  {"\n                  "}
                  <path d={"M3 8h10M8 3l5 5-5 5"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </summary>
              {"\n              "}
              <p>{"Tenho explorado interfaces que sejam simples de navegar e tenham a cara de quem as criou."}</p>
              {"\n            "}
            </details>
            {"\n            "}
            <details className={"service-item"} name={"services"} data-reveal="">
              {"\n              "}
              <summary>
                {"\n                "}
                <span className={"service-index"}>{"03"}</span>
                {"\n                "}
                <span className={"service-name"}>{"Presen\u00e7a digital"}</span>
                {"\n                "}
                <span className={"service-short"}>{"Descobrir jeitos de apresentar projetos e ideias na web."}</span>
                {"\n                "}
                <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                  {"\n                  "}
                  <path d={"M3 8h10M8 3l5 5-5 5"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </summary>
              {"\n              "}
              <p>{"Experimentar como sites e ferramentas digitais podem ajudar a compartilhar uma ideia."}</p>
              {"\n            "}
            </details>
            {"\n            "}
            <details className={"service-item"} name={"services"} data-reveal="">
              {"\n              "}
              <summary>
                {"\n                "}
                <span className={"service-index"}>{"04"}</span>
                {"\n                "}
                <span className={"service-name"}>{"Ferramentas e IA aplicada"}</span>
                {"\n                "}
                <span className={"service-short"}>{"Curiosidade por ferramentas novas e pelo que d\u00e1 pra fazer com elas."}</span>
                {"\n                "}
                <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                  {"\n                  "}
                  <path d={"M3 8h10M8 3l5 5-5 5"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </summary>
              {"\n              "}
              <p>{"Testar ferramentas digitais e IA como apoio, sem deixar de entender o que estou construindo."}</p>
              {"\n            "}
            </details>
            {"\n          "}
          </div>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className={"tech-learning"} aria-label={"Minha rela\u00e7\u00e3o com as tecnologias"}>
          {"\n          "}
          <article className={"tech-card"} data-reveal="">
            {"\n            "}
            <p className={"tech-card-label"}>
              <span aria-hidden={"true"}>{"\u2197"}</span>
              {" MINHA BASE"}
            </p>
            {"\n            "}
            <h3>{"Fundamentos que j\u00e1 conhe\u00e7o"}</h3>
            {"\n            "}
            <p>{"\n              Tenho usado HTML e CSS nos meus projetos. Em JavaScript, j\u00e1 desenvolvo com\n              apoio de IA enquanto sigo fortalecendo os fundamentos.\n            "}</p>
            {"\n            "}
            <ul className={"tech-list"} aria-label={"Fundamentos que conhe\u00e7o"}>
              {"\n              "}
              <li>{"HTML5"}</li>
              {"\n              "}
              <li>{"CSS3"}</li>
              {"\n              "}
              <li>
                {"JavaScript "}
                <span>{"(aprendendo)"}</span>
              </li>
              {"\n            "}
            </ul>
            {"\n          "}
          </article>
          {"\n          "}
          <article className={"tech-card"} data-reveal="">
            {"\n            "}
            <p className={"tech-card-label"}>
              <span aria-hidden={"true"}>{"\u2197"}</span>
              {" MINHA FORMA\u00c7\u00c3O FULL STACK"}
            </p>
            {"\n            "}
            <h3>{"O que estou estudando"}</h3>
            {"\n            "}
            <p>{"Tem bastante coisa nova pela frente \u2014 vou aprendendo cada tema e colocando em pr\u00e1tica aos poucos."}</p>
            {"\n            "}
            <ul className={"tech-list"} aria-label={"Tecnologias em estudo na forma\u00e7\u00e3o Full Stack"}>
              {"\n              "}
              <li>{"JavaScript"}</li>
              {"\n              "}
              <li>{"TypeScript"}</li>
              {"\n              "}
              <li className={"chalk-tech-mark"}>
                {"\n                "}
                <span>{"React"}</span>
                {"\n                "}
                <svg className={"chalk-doodle"} viewBox={"0 0 100 46"} aria-hidden={"true"} focusable={"false"}>
                  {"\n                  "}
                  <g filter={"url(#chalk-grain)"}>
                    {"\n                    "}
                    <path className={"chalk-stroke chalk-stroke--green chalk-stroke--soft"} pathLength={"100"} d={"M9 23c-2-12 16-18 40-18s43 5 43 18-20 18-44 17S10 36 9 23z"}></path>
                    {"\n                    "}
                    <path className={"chalk-stroke chalk-stroke--green"} pathLength={"100"} d={"M8 22c0-11 19-17 42-16s42 5 42 17-19 18-43 17S9 35 8 22z"}></path>
                    {"\n                  "}
                  </g>
                  {"\n                "}
                </svg>
                {"\n              "}
              </li>
              {"\n              "}
              <li>{"Git"}</li>
              {"\n              "}
              <li>{"GitHub"}</li>
              {"\n              "}
              <li>{"Node.js"}</li>
              {"\n              "}
              <li>{"Banco de dados e SQL"}</li>
              {"\n              "}
              <li>{"Introdu\u00e7\u00e3o ao DevOps"}</li>
              {"\n              "}
              <li>{"Frameworks Full Stack"}</li>
              {"\n            "}
            </ul>
            {"\n            "}
            <p className={"chalk-note chalk-tech-note chalk-annotation"} data-reveal="" aria-hidden={"true"}>
              {"\n              "}
              <svg className={"chalk-doodle"} viewBox={"0 0 56 40"}>
                {"\n                "}
                <g filter={"url(#chalk-grain)"}>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--red chalk-stroke--soft"} pathLength={"100"} d={"M49 36c1-14-10-24-34-27"}></path>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--red"} pathLength={"100"} d={"M48 36c0-14-11-24-33-27"}></path>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--red"} pathLength={"100"} d={"M25 5c-4 1-8 2-11 4 3 3 5 6 6 9"}></path>
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
              {"\n              "}
              <span>{"Quase l\u00e1!"}</span>
              {"\n            "}
            </p>
            {"\n          "}
          </article>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function OfferSection() {
  return (
    <section className={"offer-section"} id={"servicos"} aria-labelledby={"offer-title"}>
      {"\n      "}
      <div className={"container"}>
        {"\n        "}
        <div className={"offer-heading section-heading"} data-reveal="">
          {"\n          "}
          <div>
            {"\n            "}
            <p className={"eyebrow"}>
              <span className={"eyebrow-rule"} aria-hidden={"true"}></span>
              {" POSSO AJUDAR COM"}
            </p>
            {"\n            "}
            <h2 id={"offer-title"}>
              {"O que posso"}
              <br />
              <em>{"fazer por voc\u00ea?"}</em>
            </h2>
            {"\n          "}
          </div>
          {"\n          "}
          <p className={"section-intro"}>{"\n            Se voc\u00ea tem algo para apresentar na internet, posso ajudar a transformar a ideia numa p\u00e1gina clara,\n            organizada e com a sua cara.\n          "}</p>
          {"\n        "}
        </div>
        {"\n\n        "}
        <div className={"offer-grid"}>
          {"\n          "}
          <article className={"offer-card"} data-reveal="">
            {"\n            "}
            <div className={"offer-card-top"}>
              {"\n              "}
              <span className={"offer-index"}>{"01 / WEB"}</span>
              {"\n              "}
              <span className={"offer-icon"} aria-hidden={"true"}>
                {"\n                "}
                <svg viewBox={"0 0 48 48"} focusable={"false"}>
                  {"\n                  "}
                  <rect x={"7"} y={"9"} width={"34"} height={"30"} rx={"3"}></rect>
                  {"\n                  "}
                  <path d={"M7 16h34M13 12.5h.01M17 12.5h.01M15 23h18M15 28h13M15 33h9"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </span>
              {"\n            "}
            </div>
            {"\n            "}
            <h3>{"Portf\u00f3lios"}</h3>
            {"\n            "}
            <p>{"Sites para apresentar profissionais, projetos, trabalhos ou neg\u00f3cios \u2014 incluindo portf\u00f3lios pessoais e profissionais."}</p>
            {"\n          "}
          </article>
          {"\n\n          "}
          <article className={"offer-card"} data-reveal="">
            {"\n            "}
            <div className={"offer-card-top"}>
              {"\n              "}
              <span className={"offer-index"}>{"02 / CAMPANHAS"}</span>
              {"\n              "}
              <span className={"offer-icon"} aria-hidden={"true"}>
                {"\n                "}
                <svg viewBox={"0 0 48 48"} focusable={"false"}>
                  {"\n                  "}
                  <rect x={"7"} y={"8"} width={"28"} height={"32"} rx={"2"}></rect>
                  {"\n                  "}
                  <path d={"M13 15h16M13 20h16M13 26h8"}></path>
                  {"\n                  "}
                  <path d={"m28 27 12 12M31 21l5 17 4-8 8-4z"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </span>
              {"\n            "}
            </div>
            {"\n            "}
            <h3>{"Landing pages"}</h3>
            {"\n            "}
            <p>{"P\u00e1ginas para produtos, servi\u00e7os, projetos ou campanhas, com conte\u00fado organizado e chamadas para a\u00e7\u00e3o."}</p>
            {"\n          "}
          </article>
          {"\n\n          "}
          <article className={"offer-card"} data-reveal="">
            {"\n            "}
            <div className={"offer-card-top"}>
              {"\n              "}
              <span className={"offer-index"}>{"03 / APRESENTA\u00c7\u00c3O"}</span>
              {"\n              "}
              <span className={"offer-icon"} aria-hidden={"true"}>
                {"\n                "}
                <svg viewBox={"0 0 48 48"} focusable={"false"}>
                  {"\n                  "}
                  <path d={"M12 6h19l6 6v30H12z"}></path>
                  {"\n                  "}
                  <path d={"M31 6v7h6M18 21h13M18 27h13M18 33h9"}></path>
                  {"\n                  "}
                  <path d={"M7 12v30h25"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </span>
              {"\n            "}
            </div>
            {"\n            "}
            <h3>{"P\u00e1ginas de vendas"}</h3>
            {"\n            "}
            <p>{"P\u00e1ginas para divulgar produtos ou servi\u00e7os e apresentar uma oferta de forma clara e atrativa."}</p>
            {"\n          "}
          </article>
          {"\n\n          "}
          <article className={"offer-card"} data-reveal="">
            {"\n            "}
            <div className={"offer-card-top"}>
              {"\n              "}
              <span className={"offer-index"}>{"04 / NEG\u00d3CIOS"}</span>
              {"\n              "}
              <span className={"offer-icon"} aria-hidden={"true"}>
                {"\n                "}
                <svg viewBox={"0 0 48 48"} focusable={"false"}>
                  {"\n                  "}
                  <path d={"M7 20h34v22H7zM6 20l4-12h28l4 12"}></path>
                  {"\n                  "}
                  <path d={"M7 20c0 3 2 5 5 5s5-2 5-5c0 3 2 5 5 5s5-2 5-5c0 3 2 5 5 5s5-2 5-5"}></path>
                  {"\n                  "}
                  <path d={"M15 42V30h9v12M29 30h7v7h-7z"}></path>
                  {"\n                "}
                </svg>
                {"\n              "}
              </span>
              {"\n            "}
            </div>
            {"\n            "}
            <h3>{"Presen\u00e7a digital para neg\u00f3cios"}</h3>
            {"\n            "}
            <p>{"P\u00e1ginas para pequenos neg\u00f3cios e profissionais mostrarem melhor seus servi\u00e7os na internet."}</p>
            {"\n          "}
          </article>
          {"\n        "}
        </div>
        {"\n\n        "}
        <aside className={"offer-secondary"} data-reveal="" aria-labelledby={"offer-instagram-title"}>
          {"\n          "}
          <span className={"offer-secondary-icon"} aria-hidden={"true"}>
            {"\n            "}
            <svg viewBox={"0 0 40 40"} focusable={"false"}>
              {"\n              "}
              <rect x={"8"} y={"4"} width={"24"} height={"32"} rx={"5"}></rect>
              {"\n              "}
              <circle cx={"20"} cy={"15"} r={"4"}></circle>
              {"\n              "}
              <path d={"M13.5 27c1-5 12-5 13 0M15 32h10"}></path>
              {"\n            "}
            </svg>
            {"\n          "}
          </span>
          {"\n          "}
          <div className={"offer-secondary-copy"}>
            {"\n            "}
            <p className={"offer-secondary-label"}>{"UM EXTRA, SE FIZER SENTIDO"}</p>
            {"\n            "}
            <h3 id={"offer-instagram-title"}>{"Organiza\u00e7\u00e3o de Instagram"}</h3>
            {"\n            "}
            <p>{"Ajustes na bio e nas informa\u00e7\u00f5es, organiza\u00e7\u00e3o da apresenta\u00e7\u00e3o do perfil e melhorias na apar\u00eancia e na comunica\u00e7\u00e3o da conta."}</p>
            {"\n          "}
          </div>
          {"\n        "}
        </aside>
        {"\n\n        "}
        <div className={"offer-footer"} data-reveal="">
          {"\n          "}
          <p>{"Tem uma ideia em mente? Me conta um pouco e a gente bate um papo sobre ela."}</p>
          {"\n          "}
          <a className={"offer-cta"} href={"https://wa.me/5585999492843"} target={"_blank"} rel={"noopener noreferrer"} data-magnetic="">
            {"\n            Quer dar um up na sua presen\u00e7a digital? Vamos conversar!\n            "}
            <svg viewBox={"0 0 16 16"} aria-hidden={"true"} focusable={"false"}>
              {"\n              "}
              <path d={"M4 12 12 4M5 4h7v7"}></path>
              {"\n            "}
            </svg>
            {"\n          "}
          </a>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className={"projects-section section-dark"} id={"projetos"} aria-labelledby={"projects-title"}>
      {"\n      "}
      <div className={"container"}>
        {"\n        "}
        <div className={"section-heading projects-heading"} data-reveal="">
          {"\n          "}
          <div>
            {"\n            "}
            <p className={"eyebrow"}>
              <span className={"eyebrow-rule"} aria-hidden={"true"}></span>
              {" PROJETOS MEUS, DO MEU JEITO"}
            </p>
            {"\n            "}
            <h2 id={"projects-title"}>
              {"Algumas coisas que"}
              <br />
              <em>{" constru\u00ed."}</em>
            </h2>
            {"\n          "}
          </div>
          {"\n          "}
          <p className={"section-intro"}>{"\n            Cada projeto \u00e9 um jeito de experimentar, aprender algo novo e dar forma \u00e0s ideias.\n            Ainda est\u00e3o em evolu\u00e7\u00e3o \u2014 assim como eu.\n          "}</p>
          {"\n        "}
        </div>
        {"\n\n        "}
        <article className={"project-feature project-noven"} data-reveal="">
          {"\n          "}
          <a className={"project-art-link"} href={"https://noven-labs.vercel.app/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Conhecer o site do Noven Labs, abre em nova aba"}>
            {"\n            "}
            <div className={"noven-art"} data-tilt="">
              {"\n              "}
              <div className={"art-chrome"}>
                {"\n                "}
                <span>{"N / CAPTURA REAL"}</span>
                {"\n                "}
                <span>{"noven-labs.vercel.app"}</span>
                {"\n                "}
                <span className={"chrome-mark"}>{"\u2197"}</span>
                {"\n              "}
              </div>
              {"\n              "}
              <div className={"noven-shot"}>
                {"\n                "}
                <img className={"noven-screenshot"} src={"assets/images/noven-labs-capture.png"} alt={"Captura real da p\u00e1gina inicial do Noven Labs, com a navega\u00e7\u00e3o no topo e o assistente de chat aberto \u00e0 direita."} width={"1366"} height={"768"} loading={"lazy"} decoding={"async"} />
                {"\n              "}
              </div>
              {"\n              "}
              <div className={"art-foot"}>
                <span>{"CAPTURA REAL DO SITE POR MEIO DO CLIENTE"}</span>
                <span>{"N / 01"}</span>
              </div>
              {"\n            "}
            </div>
            {"\n            "}
            <span className={"project-hover-cue"}>
              {"ABRIR PROJETO "}
              <span aria-hidden={"true"}>{"\u2197"}</span>
            </span>
            {"\n          "}
          </a>
          {"\n\n          "}
          <div className={"project-info"}>
            {"\n            "}
            <p className={"project-kicker"}>
              <span>{"01"}</span>
              {" P\u00c1GINA WEB / CONCLUIDO"}
            </p>
            {"\n            "}
            <p className={"chalk-note chalk-noven-note chalk-annotation"} data-reveal="" aria-hidden={"true"}>
              {"\n              "}
              <svg className={"chalk-doodle"} viewBox={"0 0 76 48"}>
                {"\n                "}
                <g filter={"url(#chalk-grain)"}>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--red chalk-stroke--soft"} pathLength={"100"} d={"M7 43c9-22 27-32 58-34"}></path>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--red"} pathLength={"100"} d={"M8 42C18 21 35 11 64 9"}></path>
                  {"\n                  "}
                  <path className={"chalk-stroke chalk-stroke--red"} pathLength={"100"} d={"M53 4c4 2 8 4 12 5-2 4-4 8-4 12"}></path>
                  {"\n                "}
                </g>
                {"\n              "}
              </svg>
              {"\n              "}
              <span>{"esse aqui deu trabalho..."}</span>
              {"\n            "}
            </p>
            {"\n            "}
            <h3>{"Noven Labs"}</h3>
            {"\n            "}
            <p className={"project-description"}>{"\n              Uma iniciativa pr\u00f3pria para explorar desenvolvimento web, sistemas\n              e solu\u00e7\u00f5es digitais voltadas a neg\u00f3cios. Utilizei bastante conhecimento (e aprendi) sobre APIs,\n              e integra\u00e7\u00e3o de sistemas, al\u00e9m de praticar design de interface e experi\u00eancia do usu\u00e1rio.\n            "}</p>
            {"\n            "}
            <div className={"project-role"}>
              {"\n              "}
              <span>{"MINHA PARTICIPA\u00c7\u00c3O"}</span>
              {"\n              "}
              <p>{"Fui respons\u00e1vel por cuidar das conex\u00f5es com APIs, integra\u00e7\u00e3o de sistemas, e um pouco do design de\n                interface e experi\u00eancia do usu\u00e1rio.\n                Contei com cerca de 3 colaboradores.\n              "}</p>
              {"\n            "}
            </div>
            {"\n            "}
            <a className={"project-link"} href={"https://noven-labs.vercel.app/"} target={"_blank"} rel={"noopener noreferrer"} data-magnetic="">
              {"\n              Visitar Noven Labs\n              "}
              <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                {"\n                "}
                <path d={"M4 12 12 4M5 4h7v7"}></path>
                {"\n              "}
              </svg>
              {"\n            "}
            </a>
            {"\n            "}
            <span className={"project-number"} aria-hidden={"true"}>{"01"}</span>
            {"\n          "}
          </div>
          {"\n        "}
        </article>
        {"\n\n        "}
        <article className={"project-feature project-portfolio"} data-reveal="">
          {"\n          "}
          <a className={"project-art-link portfolio-art-link"} href={"https://github.com/Lagz-dev/portfolio"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Ver o reposit\u00f3rio deste portf\u00f3lio, abre em nova aba"}>
            {"\n            "}
            <div className={"portfolio-art"} data-tilt="" aria-hidden={"true"}>
              {"\n              "}
              <div className={"portfolio-art-head"}>
                <span>{"LG / PORTF\u00d3LIO"}</span>
                <span>{"HTML \u00b7 CSS \u00b7 JS"}</span>
              </div>
              {"\n              "}
              <div className={"portfolio-art-body"}>
                {"\n                "}
                <span className={"portfolio-art-overline"}>{"ESTUDANTE / TECNOLOGIA EM FORMA\u00c7\u00c3O"}</span>
                {"\n                "}
                <strong>
                  {"Luiz"}
                  <br />
                  <em>{"Guilherme."}</em>
                </strong>
                {"\n                "}
                <span className={"portfolio-art-note"}>{"Uma ideia por vers\u00e3o."}</span>
                {"\n              "}
              </div>
              {"\n              "}
              <div className={"portfolio-art-footer"}>
                <span>{"DESIGN RESPONSIVO"}</span>
                <span className={"palette-mark"}>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
              </div>
              {"\n            "}
            </div>
            {"\n            "}
            <span className={"project-hover-cue"}>
              {"ABRIR REPOSIT\u00d3RIO "}
              <span aria-hidden={"true"}>{"\u2197"}</span>
            </span>
            {"\n          "}
          </a>
          {"\n          "}
          <div className={"project-info"}>
            {"\n            "}
            <p className={"project-kicker"}>
              <span>{"02"}</span>
              {" PORTF\u00d3LIO / EM EVOLU\u00c7\u00c3O"}
            </p>
            {"\n            "}
            <h3>{"Este portf\u00f3lio"}</h3>
            {"\n            "}
            <p className={"project-description"}>{"\n              Feito para apresentar minha trajet\u00f3ria e praticar desenvolvimento\n              web, responsividade, acessibilidade e decis\u00f5es de interface. Feito pra ficar com a minha cara.\n            "}</p>
            {"\n            "}
            <div className={"project-role"}>
              {"\n              "}
              <span>{"MINHA PARTICIPA\u00c7\u00c3O"}</span>
              {"\n              "}
              <p>{"Concep\u00e7\u00e3o e implementa\u00e7\u00e3o com HTML, CSS e JavaScript puro. Com suporte de Intelig\u00eancia Artificial."}</p>
              {"\n            "}
            </div>
            {"\n            "}
            <a className={"project-link"} href={"https://github.com/Lagz-dev/portfolio"} target={"_blank"} rel={"noopener noreferrer"} data-magnetic="">
              {"\n              Ver reposit\u00f3rio\n              "}
              <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
                {"\n                "}
                <path d={"M4 12 12 4M5 4h7v7"}></path>
                {"\n              "}
              </svg>
              {"\n            "}
            </a>
            {"\n            "}
            <span className={"project-number"} aria-hidden={"true"}>{"02"}</span>
            {"\n          "}
          </div>
          {"\n        "}
        </article>
        {"\n        "}
        <p className={"projects-footnote"} data-reveal="">{"CAPTURA REAL DO NOVEN LABS \u00b7 SEM RESULTADOS SIMULADOS"}</p>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function AboutSection() {
  return (
    <section className={"about-section section-light"} id={"sobre"} aria-labelledby={"about-title"}>
      {"\n      "}
      <div className={"container about-grid"}>
        {"\n        "}
        <div className={"about-heading"} data-reveal="">
          {"\n          "}
          <p className={"eyebrow eyebrow-dark"}>
            <span className={"eyebrow-rule"} aria-hidden={"true"}></span>
            {" PRAZER, "}
            <span className={"name-hover"}>{"LUIZ GUILHERME"}</span>
          </p>
          {"\n          "}
          <p className={"about-monogram"} aria-hidden={"true"}>
            {"LG"}
            <span>{"\u2014"}</span>
            {"03"}
          </p>
          {"\n          "}
          <h2 id={"about-title"}>
            {"Um pouco"}
            <br />
            <em>{"sobre mim."}</em>
          </h2>
          {"\n          "}
          <span className={"about-caption"}>{"ESTUDANTE \u00b7 DEV EM FORMA\u00c7\u00c3O \u00b7 CURIOSO"}</span>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"about-copy"} data-reveal="">
          {"\n          "}
          <p className={"about-lede"}>
            {"\n            Como voc\u00ea j\u00e1 sabe... Eu sou o "}
            <span className={"name-hover"}>{"Luiz"}</span>
            {"!\n          "}
          </p>
          {"\n          "}
          <p>
            {"\n            Me chamo "}
            <b>{"Luiz Guilherme Gonzaga de Amorim"}</b>
            {". Moro no Cear\u00e1 e sou estudante do ensino m\u00e9dio. desde crian\u00e7a, sou\n            f\u00e3 de tecnologia. E ent\u00e3o, essa \u00e1rea acabou virando um espa\u00e7o onde posso explorar, experimentar ideias e\n            criar coisas que antes s\u00f3 existiam na minha cabe\u00e7a."}
            <br />
            <br />
            {"\n\n            Sempre estive conectado, mas foi no desenvolvimento web que encontrei um jeito de unir criatividade, l\u00f3gica e aprendizado.\n            Meu pai me ensinou rob\u00f3tica, programa\u00e7\u00e3o com arduino, astronomia e astronautica assim que teve chance. Mas, apesar de gostar\n            e ainda hoje realizar tarefas nesse ramo, "}
            <b>{"me apaixonei pro linhas de c\u00f3digo"}</b>
            {" no final da pandemia. Meu pai me apresentou um curso\n            de programa\u00e7\u00e3o (que estou concluindo), e foi a\u00ed que descobri que poderia criar coisas do meu jeito, com minhas ideias e minha criatividade.\n            Desde ent\u00e3o, venho estudando e praticando programa\u00e7\u00e3o, design de interfaces e desenvolvimento web."}
            <br />
            <br />
            {"\n\n            "}
            <b>{"Estou construindo meu caminho na programa\u00e7\u00e3o"}</b>
            {", aprendendo novas ferramentas e desenvolvendo meus pr\u00f3prios\n            projetos. Gosto de pensar no visual, testar possibilidades e descobrir at\u00e9 onde uma ideia pode chegar. Nem\n            sempre sai de primeira, mas faz parte: ajustar, experimentar e continuar."}
            <br />
            <br />
            {"\n\n            "}
            <b>{"Meu objetivo \u00e9 ser um programador Full-Stack, capaz de criar solu\u00e7\u00f5es completas e funcionais."}</b>
            {"\n            Quero continuar aprendendo, explorando novas tecnologias e "}
            <b>{"contribuindo para projetos que fa\u00e7am a diferen\u00e7a."}</b>
            <br />
            <br />
            {"\n\n            E, quem sabe, trabalhar para uma "}
            <b>{"Big Tech"}</b>
            {", ou at\u00e9 mesmo criar minha pr\u00f3pria empresa de tecnologia."}
            <br />
            <br />
            {"\n            Mas, por enquanto, estou focado em aprender e crescer como desenvolvedor."}
            <br />
            <br />
            {"\n\n            Ainda tenho muito para aprender, mas uma coisa \u00e9 certa: gosto de criar, descobrir e colocar a m\u00e3o na massa.\n          "}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"about-extras"} data-reveal="">
          {"\n          "}
          <div className={"memory-album"} aria-label={"\u00c1lbum de lembran\u00e7as"}>
            {"\n\n            "}
            <button className={"memory-deck"} type={"button"} data-memory-deck="" aria-label={"Foto 1 de 5: lembran\u00e7a de praia. Ative para ver a pr\u00f3xima foto."} aria-describedby={"memory-deck-hint"}>
              {"\n              "}
              <span className={"memory-stack"}>
                {"\n                "}
                <span className={"memory-polaroid"} data-memory-card="" data-description={"lembran\u00e7a de praia"} data-depth={"0"} style={{"--photo-tilt": "-3deg"}}>
                  {"\n                  "}
                  <img src={"assets/images/album-01-praia.png"} alt={""} aria-hidden={"true"} width={"1024"} height={"768"} loading={"lazy"} decoding={"async"} draggable={"false"} />
                  {"\n                  "}
                  <span className={"memory-caption"}>{"Um dia de praia"}</span>
                  {"\n                "}
                </span>
                {"\n                "}
                <span className={"memory-polaroid"} data-memory-card="" data-description={"minhas medalhas"} data-depth={"1"} aria-hidden={"true"} style={{"--photo-tilt": "2deg"}}>
                  {"\n                  "}
                  <img src={"assets/images/album-02-medalhas.png"} alt={""} aria-hidden={"true"} width={"768"} height={"1024"} loading={"lazy"} decoding={"async"} draggable={"false"} />
                  {"\n                  "}
                  <span className={"memory-caption"}>{"Minhas medalhas"}</span>
                  {"\n                "}
                </span>
                {"\n                "}
                <span className={"memory-polaroid"} data-memory-card="" data-description={"um passeio"} data-depth={"2"} aria-hidden={"true"} style={{"--photo-tilt": "-1deg"}}>
                  {"\n                  "}
                  <img src={"assets/images/album-03-passeio.png"} alt={""} aria-hidden={"true"} width={"768"} height={"1024"} loading={"lazy"} decoding={"async"} draggable={"false"} />
                  {"\n                  "}
                  <span className={"memory-caption"}>{"Um passeio por a\u00ed"}</span>
                  {"\n                "}
                </span>
                {"\n                "}
                <span className={"memory-polaroid"} data-memory-card="" data-description={"meu cantinho de programa\u00e7\u00e3o"} data-depth={"3"} aria-hidden={"true"} style={{"--photo-tilt": "3deg"}}>
                  {"\n                  "}
                  <img src={"assets/images/album-04-programacao.png"} alt={""} aria-hidden={"true"} width={"1024"} height={"768"} loading={"lazy"} decoding={"async"} draggable={"false"} />
                  {"\n                  "}
                  <span className={"memory-caption"}>{"Workspace"}</span>
                  {"\n                "}
                </span>
                {"\n                "}
                <span className={"memory-polaroid"} data-memory-card="" data-description={"meus instrumentos"} data-depth={"4"} aria-hidden={"true"} style={{"--photo-tilt": "-2deg"}}>
                  {"\n                  "}
                  <img src={"assets/images/album-05-instrumentos.png"} alt={""} aria-hidden={"true"} width={"768"} height={"1024"} loading={"lazy"} decoding={"async"} draggable={"false"} />
                  {"\n                  "}
                  <span className={"memory-caption"}>{"Meu hobby favorito"}</span>
                  {"\n                "}
                </span>
                {"\n              "}
              </span>
              {"\n            "}
            </button>
            {"\n            "}
            <p className={"memory-deck-hint"} id={"memory-deck-hint"}>{"Clique, toque ou use Enter para folhear as fotos."}</p>
            {"\n          "}
          </div>
          {"\n          "}
          <div className={"learning-path"} aria-label={"Meu jeito de aprender"}>
            {"\n            "}
            <div>
              <span>{"01"}</span>
              <strong>{"Fico curioso"}</strong>
              <i></i>
            </div>
            {"\n            "}
            <div>
              <span>{"02"}</span>
              <strong>{"Vou l\u00e1 e experimento"}</strong>
              <i></i>
            </div>
            {"\n            "}
            <div>
              <span>{"03"}</span>
              <strong>{"Aprendo construindo"}</strong>
              <i></i>
            </div>
            {"\n          "}
          </div>
          {"\n          "}
          <p className={"chalk-note chalk-about-note chalk-annotation"} data-reveal="" aria-hidden={"true"}>
            {"\n            "}
            <svg className={"chalk-doodle chalk-star"} viewBox={"0 0 28 28"}>
              {"\n              "}
              <g filter={"url(#chalk-grain)"}>
                {"\n                "}
                <path className={"chalk-stroke chalk-stroke--green chalk-stroke--soft"} pathLength={"100"} d={"M14 3c1 6 3 9 10 11-7 1-10 3-11 11-1-7-3-10-10-11 7-1 10-3 11-11z"}></path>
                {"\n                "}
                <path className={"chalk-stroke chalk-stroke--green"} pathLength={"100"} d={"M14 4c1 6 3 9 10 10-7 2-9 4-10 10-2-7-4-9-10-10 7-2 9-4 10-10z"}></path>
                {"\n              "}
              </g>
              {"\n            "}
            </svg>
            {"\n            "}
            <span>{"basicamente meu ciclo de vida"}</span>
            {"\n          "}
          </p>
          {"\n          "}
          <p className={"about-footnote"}>{"UMA IDEIA, MUITOS TESTES E APRENDIZADO PELO CAMINHO."}</p>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function ContactSection() {
  return (
    <section className={"contact-section"} id={"contato"} aria-labelledby={"contact-title"}>
      {"\n      "}
      <div className={"contact-grid container"}>
        {"\n        "}
        <div className={"contact-copy"} data-reveal="">
          {"\n          "}
          <p className={"eyebrow"}>
            <span className={"eyebrow-rule"} aria-hidden={"true"}></span>
            {" PODE CHEGAR"}
          </p>
          {"\n          "}
          <h2 id={"contact-title"}>
            {"Tem uma ideia?"}
            <br />
            <em>{"Me chama."}</em>
          </h2>
          {"\n          "}
          <p>{"Pode ser um projeto, uma pergunta ou s\u00f3 vontade de trocar ideia. Vou gostar de conversar."}</p>
          {"\n        "}
        </div>
        {"\n        "}
        <div className={"contact-actions"} data-reveal="">
          {"\n          "}
          <a className={"contact-button"} href={"https://wa.me/5585999492843"} target={"_blank"} rel={"noopener noreferrer"} data-magnetic="">
            {"\n            Conversar no WhatsApp\n            "}
            <svg viewBox={"0 0 16 16"} aria-hidden={"true"}>
              {"\n              "}
              <path d={"M4 12 12 4M5 4h7v7"}></path>
              {"\n            "}
            </svg>
            {"\n          "}
          </a>
          {"\n          "}
          <p className={"chalk-note chalk-contact-note chalk-annotation"} data-reveal="" aria-hidden={"true"}>
            {"\n            "}
            <svg className={"chalk-doodle"} viewBox={"0 0 56 34"}>
              {"\n              "}
              <g filter={"url(#chalk-grain)"}>
                {"\n                "}
                <path className={"chalk-stroke chalk-stroke--white chalk-stroke--soft"} pathLength={"100"} d={"M50 30C41 12 29 5 8 5"}></path>
                {"\n                "}
                <path className={"chalk-stroke chalk-stroke--white"} pathLength={"100"} d={"M49 29C40 12 28 5 8 5"}></path>
                {"\n                "}
                <path className={"chalk-stroke chalk-stroke--white"} pathLength={"100"} d={"M16 2c-3 1-6 2-8 3 2 3 3 6 4 9"}></path>
                {"\n              "}
              </g>
              {"\n            "}
            </svg>
            {"\n            "}
            <span>{"pode chamar mesmo!"}</span>
            {"\n          "}
          </p>
          {"\n          "}
          <a className={"contact-email"} href={"mailto:luizggdeamorim@gmail.com"}>{"luizggdeamorim@gmail.com"}</a>
          {"\n          "}
          <span className={"contact-note"}>
            <i aria-hidden={"true"}></i>
            {" ABERTO A CONVERSAS E IDEIAS"}
          </span>
          {"\n        "}
        </div>
        {"\n        "}
        <span className={"contact-sigil"} aria-hidden={"true"}>{"LG."}</span>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}

function HomeMain() {
  return (
    <main id={"conteudo"}>
      {"\n    "}
      <HeroSection />
      {"\n\n    "}
      <DisciplineMarquee />
      {"\n\n    "}
      <ServicesSection />
      {"\n\n    "}
      <OfferSection />
      {"\n\n    "}
      <ProjectsSection />
      {"\n\n    "}
      <AboutSection />
      {"\n\n    "}
      <ContactSection />
      {"\n  "}
    </main>
  );
}

function ChalkDefinitions() {
  return (
    <svg className={"chalk-defs"} aria-hidden={"true"} focusable={"false"}>
      {"\n    "}
      <defs>
        {"\n      "}
        <filter id={"chalk-grain"} x={"-10%"} y={"-10%"} width={"120%"} height={"120%"}>
          {"\n        "}
          <feTurbulence type={"fractalNoise"} baseFrequency={"0.85"} numOctaves={"2"} seed={"7"} result={"chalkNoise"}></feTurbulence>
          {"\n        "}
          <feDisplacementMap in={"SourceGraphic"} in2={"chalkNoise"} scale={"0.8"} xChannelSelector={"R"} yChannelSelector={"G"}></feDisplacementMap>
          {"\n      "}
        </filter>
        {"\n    "}
      </defs>
      {"\n  "}
    </svg>
  );
}

function SkipLink() {
  return (
    <a className={"skip-link"} href={"#conteudo"}>{"Pular para o conte\u00fado"}</a>
  );
}

function ReadingProgress() {
  return (
    <div className={"reading-progress"} aria-hidden={"true"}>
      <span id={"reading-progress-bar"}></span>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className={"site-header"}>
      {"\n    "}
      <nav className={"nav-shell container"} aria-label={"Navega\u00e7\u00e3o principal"}>
        {"\n      "}
        <a className={"brand"} href={"#inicio"} aria-label={"Luiz Guilherme \u2014 in\u00edcio"}>
          {"\n        "}
          <span className={"brand-mark"} aria-hidden={"true"}>
            {"L"}
            <span>{"G"}</span>
            <i>{"."}</i>
          </span>
          {"\n        "}
          <span className={"brand-name name-hover"}>{"LUIZ GUILHERME"}</span>
          {"\n      "}
        </a>
        {"\n\n      "}
        <button className={"menu-toggle"} type={"button"} aria-expanded={"false"} aria-controls={"nav-links"} aria-label={"Abrir menu"}>
          {"\n        "}
          <span></span>
          {"\n        "}
          <span></span>
          {"\n      "}
        </button>
        {"\n\n      "}
        <ul className={"nav-links"} id={"nav-links"}>
          {"\n        "}
          <li>
            <a href={"#atuacao"}>{"O que exploro"}</a>
          </li>
          {"\n        "}
          <li>
            <a href={"#servicos"}>{"Servi\u00e7os"}</a>
          </li>
          {"\n        "}
          <li>
            <a href={"#projetos"}>{"Projetos"}</a>
          </li>
          {"\n        "}
          <li>
            <a href={"#sobre"}>{"Sobre mim"}</a>
          </li>
          {"\n        "}
          <li>
            <a className={"nav-contact"} href={"#contato"}>
              {"Me chama "}
              <span aria-hidden={"true"}>{"\u2197"}</span>
            </a>
          </li>
          {"\n      "}
        </ul>
        {"\n    "}
      </nav>
      {"\n  "}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className={"site-footer"}>
      {"\n    "}
      <div className={"container footer-main"}>
        {"\n      "}
        <a className={"brand footer-brand"} href={"#inicio"} aria-label={"Luiz Guilherme \u2014 voltar ao in\u00edcio"}>
          {"\n        "}
          <span className={"brand-mark"} aria-hidden={"true"}>
            {"L"}
            <span>{"G"}</span>
            <i>{"."}</i>
          </span>
          {"\n        "}
          <span className={"brand-name name-hover"}>{"LUIZ GUILHERME"}</span>
          {"\n      "}
        </a>
        {"\n      "}
        <p>
          {"Estudante. Projetos pr\u00f3prios."}
          <br />
          {"Aprendizado na pr\u00e1tica."}
        </p>
        {"\n      "}
        <ul className={"footer-links"} aria-label={"Redes e informa\u00e7\u00f5es"}>
          {"\n        "}
          <li>
            <a href={"https://github.com/Lagz-dev"} target={"_blank"} rel={"noopener noreferrer"}>
              {"GitHub "}
              <span aria-hidden={"true"}>{"\u2197"}</span>
            </a>
          </li>
          {"\n        "}
          <li>
            <a href={"https://www.instagram.com/luiz_guilherm3_/"} target={"_blank"} rel={"noopener noreferrer"}>
              {"Instagram\n            "}
              <span aria-hidden={"true"}>{"\u2197"}</span>
            </a>
          </li>
          {"\n        "}
          <li>
            <a href={"politica-de-privacidade.html"}>{"Privacidade"}</a>
          </li>
          {"\n        "}
          <li>
            <a href={"termos-de-uso.html"}>{"Termos"}</a>
          </li>
          {"\n      "}
        </ul>
        {"\n    "}
      </div>
      {"\n    "}
      <div className={"container footer-bottom"}>
        {"\n      "}
        <span>{"TEM QUE SER GOOD NO QUE FAZ"}</span>
        {"\n      "}
        <span>
          {"\u00a9 "}
          <span id={"current-year"}>{"2026"}</span>
          {" "}
          <span className={"name-hover"}>{"LUIZ GUILHERME"}</span>
        </span>
        {"\n      "}
        <a href={"#inicio"}>
          {"VOLTAR AO TOPO "}
          <span aria-hidden={"true"}>{"\u2191"}</span>
        </a>
        {"\n    "}
      </div>
      {"\n  "}
    </footer>
  );
}

function CursorOrb() {
  return (
    <span className={"cursor-orb"} aria-hidden={"true"}></span>
  );
}

export function HomePage() {
  return (
    <>
      <ChalkDefinitions />
      <SkipLink />
      <ReadingProgress />
      <SiteHeader />
      <HomeMain />
      <SiteFooter />
      <CursorOrb />
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      {"\n    "}
      <a className={"skip-link"} href={"#conteudo"}>{"Pular para o conte\u00fado"}</a>
      {"\n\n    "}
      <header className={"site-header"}>
        {"\n      "}
        <nav className={"nav-shell container"} aria-label={"Navega\u00e7\u00e3o principal"}>
          {"\n        "}
          <a className={"brand"} href={"index.html#inicio"} aria-label={"Luiz Guilherme \u2014 in\u00edcio"}>
            {"\n          "}
            <span className={"brand-mark"} aria-hidden={"true"}>
              {"L"}
              <span>{"G"}</span>
              <i>{"."}</i>
            </span>
            {"\n          "}
            <span className={"brand-name name-hover"}>{"LUIZ GUILHERME"}</span>
            {"\n        "}
          </a>
          {"\n\n        "}
          <button className={"menu-toggle"} type={"button"} aria-expanded={"false"} aria-controls={"nav-links"} aria-label={"Abrir menu"}>
            {"\n          "}
            <span></span>
            {"\n          "}
            <span></span>
            {"\n        "}
          </button>
          {"\n\n        "}
          <ul className={"nav-links"} id={"nav-links"}>
            {"\n          "}
            <li>
              <a href={"index.html#atuacao"}>{"O que exploro"}</a>
            </li>
            {"\n          "}
            <li>
              <a href={"index.html#projetos"}>{"Projetos"}</a>
            </li>
            {"\n          "}
            <li>
              <a href={"index.html#sobre"}>{"Sobre mim"}</a>
            </li>
            {"\n          "}
            <li>
              <a className={"nav-contact"} href={"index.html#contato"}>
                {"Me chama "}
                <span aria-hidden={"true"}>{"\u2197"}</span>
              </a>
            </li>
            {"\n        "}
          </ul>
          {"\n      "}
        </nav>
        {"\n    "}
      </header>
      {"\n\n    "}
      <main className={"legal-main"} id={"conteudo"}>
        {"\n      "}
        <article className={"legal-document container"} id={"inicio"} aria-labelledby={"page-title"}>
          {"\n        "}
          <header className={"legal-heading"}>
            {"\n          "}
            <p className={"eyebrow"}>{"INFORMA\u00c7\u00d5ES DO SITE"}</p>
            {"\n          "}
            <h1 id={"page-title"}>{"Pol\u00edtica de Privacidade"}</h1>
            {"\n          "}
            <p className={"legal-updated"}>{"\u00daltima atualiza\u00e7\u00e3o: 27 de novembro de 2026"}</p>
            {"\n          "}
            <p className={"legal-intro"}>
              {"\n            Esta p\u00e1gina explica, de forma direta, o que acontece com as informa\u00e7\u00f5es quando voc\u00ea visita\n            o portf\u00f3lio pessoal de "}
              <span className={"name-hover"}>{"Luiz Guilherme"}</span>
              {".\n          "}
            </p>
            {"\n        "}
          </header>
          {"\n\n        "}
          <div className={"legal-copy"}>
            {"\n          "}
            <section aria-labelledby={"privacy-site"}>
              {"\n            "}
              <h2 id={"privacy-site"}>{"Informa\u00e7\u00f5es tratadas pelo site"}</h2>
              {"\n            "}
              <p>{"\n              O portf\u00f3lio \u00e9 um site est\u00e1tico. Ele n\u00e3o tem formul\u00e1rio, cadastro de usu\u00e1rio, coment\u00e1rios,\n              ferramenta de an\u00e1lise de audi\u00eancia ou publicidade. O c\u00f3digo do site tamb\u00e9m n\u00e3o grava\n              informa\u00e7\u00f5es em cookies ou no armazenamento local do navegador.\n            "}</p>
              {"\n            "}
              <p>
                {"\n              A hospedagem pelo GitHub Pages pode envolver o tratamento de dados t\u00e9cnicos necess\u00e1rios\n              para disponibilizar o site. Esses dados e seus prazos de reten\u00e7\u00e3o s\u00e3o definidos pelo\n              servi\u00e7o de hospedagem, n\u00e3o pelo c\u00f3digo deste portf\u00f3lio. Consulte a\n              "}
                <a href={"https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"} target={"_blank"} rel={"noreferrer"}>{"Pol\u00edtica de Privacidade do GitHub"}</a>
                {"\n              para mais informa\u00e7\u00f5es.\n            "}
              </p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"privacy-contact"}>
              {"\n            "}
              <h2 id={"privacy-contact"}>{"Contato volunt\u00e1rio"}</h2>
              {"\n            "}
              <p>{"\n              Os links de WhatsApp, e-mail, Instagram e GitHub permitem que voc\u00ea escolha iniciar uma\n              conversa ou visitar outro servi\u00e7o. O site n\u00e3o recebe dados apenas porque voc\u00ea clicou em\n              um desses links. Se decidir enviar uma mensagem, as informa\u00e7\u00f5es que compartilhar ser\u00e3o\n              tratadas pelo canal escolhido e conforme as pol\u00edticas desse servi\u00e7o.\n            "}</p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"privacy-third-parties"}>
              {"\n            "}
              <h2 id={"privacy-third-parties"}>{"Servi\u00e7os externos"}</h2>
              {"\n            "}
              <p>{"\n              Os links levam a p\u00e1ginas de terceiros, que t\u00eam seus pr\u00f3prios termos e pr\u00e1ticas de\n              privacidade. Este portf\u00f3lio n\u00e3o controla como esses servi\u00e7os tratam dados depois que\n              voc\u00ea sai do site.\n            "}</p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"privacy-changes"}>
              {"\n            "}
              <h2 id={"privacy-changes"}>{"Atualiza\u00e7\u00f5es desta pol\u00edtica"}</h2>
              {"\n            "}
              <p>{"\n              Esta pol\u00edtica pode ser atualizada se o funcionamento do site mudar. A data no in\u00edcio da\n              p\u00e1gina indica a revis\u00e3o mais recente.\n            "}</p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"privacy-questions"}>
              {"\n            "}
              <h2 id={"privacy-questions"}>{"D\u00favidas"}</h2>
              {"\n            "}
              <p>
                {"\n              Para d\u00favidas sobre esta pol\u00edtica, entre em contato pelo\n              "}
                <a href={"mailto:luizggdeamorim@gmail.com"}>{"e-mail"}</a>
                {".\n            "}
              </p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <a className={"legal-return"} href={"index.html"}>{"\u2190 Voltar ao portf\u00f3lio"}</a>
            {"\n        "}
          </div>
          {"\n      "}
        </article>
        {"\n    "}
      </main>
      {"\n\n    "}
      <footer className={"site-footer"}>
        {"\n      "}
        <div className={"container footer-inner"}>
          {"\n        "}
          <a className={"brand footer-brand"} href={"index.html#inicio"} aria-label={"Luiz Guilherme \u2014 voltar ao in\u00edcio"}>
            {"\n          "}
            <span className={"brand-mark"} aria-hidden={"true"}>
              {"L"}
              <span>{"G"}</span>
              <i>{"."}</i>
            </span>
            {"\n          "}
            <span className={"brand-name name-hover"}>{"LUIZ GUILHERME"}</span>
            {"\n        "}
          </a>
          {"\n        "}
          <p>
            {"Estudante. Projetos pr\u00f3prios."}
            <br />
            {"Aprendizado na pr\u00e1tica."}
          </p>
          {"\n        "}
          <ul className={"footer-links"} aria-label={"Redes e informa\u00e7\u00f5es"}>
            {"\n          "}
            <li>
              <a href={"https://github.com/Lagz-dev"} target={"_blank"} rel={"noopener noreferrer"}>
                {"GitHub "}
                <span aria-hidden={"true"}>{"\u2197"}</span>
              </a>
            </li>
            {"\n          "}
            <li>
              <a href={"https://www.instagram.com/luiz_guilherm3_/"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Instagram "}
                <span aria-hidden={"true"}>{"\u2197"}</span>
              </a>
            </li>
            {"\n          "}
            <li>
              <a href={"politica-de-privacidade.html"}>{"Privacidade"}</a>
            </li>
            {"\n          "}
            <li>
              <a href={"termos-de-uso.html"}>{"Termos"}</a>
            </li>
            {"\n        "}
          </ul>
          {"\n      "}
        </div>
        {"\n      "}
        <div className={"container footer-bottom"}>
          {"\n        "}
          <span>{"GRAFITE + COBRE / FEITO PARA EVOLUIR"}</span>
          {"\n        "}
          <span>
            {"\u00a9 "}
            <span id={"current-year"}>{"2026"}</span>
            {" "}
            <span className={"name-hover"}>{"LUIZ GUILHERME"}</span>
          </span>
          {"\n        "}
          <a href={"index.html#inicio"}>
            {"VOLTAR AO PORTF\u00d3LIO "}
            <span aria-hidden={"true"}>{"\u2191"}</span>
          </a>
          {"\n      "}
        </div>
        {"\n    "}
      </footer>
      {"\n  "}
    </>
  );
}

export function TermsPage() {
  return (
    <>
      {"\n    "}
      <a className={"skip-link"} href={"#conteudo"}>{"Pular para o conte\u00fado"}</a>
      {"\n\n    "}
      <header className={"site-header"}>
        {"\n      "}
        <nav className={"nav-shell container"} aria-label={"Navega\u00e7\u00e3o principal"}>
          {"\n        "}
          <a className={"brand"} href={"index.html#inicio"} aria-label={"Luiz Guilherme \u2014 in\u00edcio"}>
            {"\n          "}
            <span className={"brand-mark"} aria-hidden={"true"}>
              {"L"}
              <span>{"G"}</span>
              <i>{"."}</i>
            </span>
            {"\n          "}
            <span className={"brand-name name-hover"}>{"LUIZ GUILHERME"}</span>
            {"\n        "}
          </a>
          {"\n\n        "}
          <button className={"menu-toggle"} type={"button"} aria-expanded={"false"} aria-controls={"nav-links"} aria-label={"Abrir menu"}>
            {"\n          "}
            <span></span>
            {"\n          "}
            <span></span>
            {"\n        "}
          </button>
          {"\n\n        "}
          <ul className={"nav-links"} id={"nav-links"}>
            {"\n          "}
            <li>
              <a href={"index.html#atuacao"}>{"O que exploro"}</a>
            </li>
            {"\n          "}
            <li>
              <a href={"index.html#projetos"}>{"Projetos"}</a>
            </li>
            {"\n          "}
            <li>
              <a href={"index.html#sobre"}>{"Sobre mim"}</a>
            </li>
            {"\n          "}
            <li>
              <a className={"nav-contact"} href={"index.html#contato"}>
                {"Me chama "}
                <span aria-hidden={"true"}>{"\u2197"}</span>
              </a>
            </li>
            {"\n        "}
          </ul>
          {"\n      "}
        </nav>
        {"\n    "}
      </header>
      {"\n\n    "}
      <main className={"legal-main"} id={"conteudo"}>
        {"\n      "}
        <article className={"legal-document container"} id={"inicio"} aria-labelledby={"page-title"}>
          {"\n        "}
          <header className={"legal-heading"}>
            {"\n          "}
            <p className={"eyebrow"}>{"INFORMA\u00c7\u00d5ES DO SITE"}</p>
            {"\n          "}
            <h1 id={"page-title"}>{"Termos de Uso"}</h1>
            {"\n          "}
            <p className={"legal-updated"}>{"\u00daltima atualiza\u00e7\u00e3o: 27 de novembro de 2026"}</p>
            {"\n          "}
            <p className={"legal-intro"}>{"\n            Ao navegar por este portf\u00f3lio pessoal, voc\u00ea concorda com as orienta\u00e7\u00f5es simples abaixo.\n          "}</p>
            {"\n        "}
          </header>
          {"\n\n        "}
          <div className={"legal-copy"}>
            {"\n          "}
            <section aria-labelledby={"terms-use"}>
              {"\n            "}
              <h2 id={"terms-use"}>{"Uso do site"}</h2>
              {"\n            "}
              <p>
                {"\n              Este site apresenta informa\u00e7\u00f5es pessoais, estudos e projetos de "}
                <span className={"name-hover"}>{"Luiz Guilherme"}</span>
                {".\n              Voc\u00ea pode navegar e consultar seu conte\u00fado para fins informativos, respeitando estes\n              termos e a legisla\u00e7\u00e3o aplic\u00e1vel.\n            "}
              </p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"terms-rights"}>
              {"\n            "}
              <h2 id={"terms-rights"}>{"Conte\u00fado e propriedade intelectual"}</h2>
              {"\n            "}
              <p>
                {"\n              Os direitos sobre os textos, elementos visuais originais e c\u00f3digo deste portf\u00f3lio\n              permanecem com seus respectivos autores ou titulares. O acesso ao site n\u00e3o transfere\n              esses direitos. Para solicitar autoriza\u00e7\u00e3o para reutilizar materiais deste portf\u00f3lio,\n              entre em contato com "}
                <span className={"name-hover"}>{"Luiz Guilherme"}</span>
                {". Materiais de terceiros, quando indicados, seguem\n              as condi\u00e7\u00f5es de seus titulares.\n            "}
              </p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"terms-permitted"}>
              {"\n            "}
              <h2 id={"terms-permitted"}>{"Uso permitido"}</h2>
              {"\n            "}
              <p>{"\n              N\u00e3o utilize o site de forma il\u00edcita, n\u00e3o tente prejudicar seu funcionamento e n\u00e3o\n              apresente o conte\u00fado de terceiros como se fosse seu. As informa\u00e7\u00f5es podem ser\n              compartilhadas com cr\u00e9dito e sem alterar seu sentido.\n            "}</p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"terms-responsibility"}>
              {"\n            "}
              <h2 id={"terms-responsibility"}>{"Informa\u00e7\u00f5es e limita\u00e7\u00f5es"}</h2>
              {"\n            "}
              <p>{"\n              O conte\u00fado \u00e9 apresentado para fins informativos e pode mudar conforme os projetos\n              evoluem. Embora haja cuidado para mant\u00ea-lo correto, n\u00e3o \u00e9 garantido que o site esteja\n              sempre dispon\u00edvel ou livre de erros. O uso das informa\u00e7\u00f5es \u00e9 de responsabilidade de\n              quem as consulta, respeitados os direitos previstos em lei.\n            "}</p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"terms-links"}>
              {"\n            "}
              <h2 id={"terms-links"}>{"Links externos"}</h2>
              {"\n            "}
              <p>
                {"\n              O portf\u00f3lio cont\u00e9m links para servi\u00e7os de terceiros, como WhatsApp, Instagram, GitHub\n              e e-mail. Esses servi\u00e7os t\u00eam regras pr\u00f3prias; "}
                <span className={"name-hover"}>{"Luiz Guilherme"}</span>
                {" n\u00e3o controla nem assume\n              responsabilidade pelo conte\u00fado ou funcionamento de p\u00e1ginas externas.\n            "}
              </p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"terms-changes"}>
              {"\n            "}
              <h2 id={"terms-changes"}>{"Altera\u00e7\u00f5es"}</h2>
              {"\n            "}
              <p>{"\n              O conte\u00fado do portf\u00f3lio e estes termos podem ser atualizados quando necess\u00e1rio.\n              A vers\u00e3o vigente ser\u00e1 publicada nesta p\u00e1gina, com a data da revis\u00e3o.\n            "}</p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <section aria-labelledby={"terms-contact"}>
              {"\n            "}
              <h2 id={"terms-contact"}>{"Contato"}</h2>
              {"\n            "}
              <p>
                {"\n              Se tiver d\u00favidas sobre estes termos, escreva para\n              "}
                <a href={"mailto:luizggdeamorim@gmail.com"}>{"luizggdeamorim@gmail.com"}</a>
                {".\n            "}
              </p>
              {"\n          "}
            </section>
            {"\n\n          "}
            <a className={"legal-return"} href={"index.html"}>{"\u2190 Voltar ao portf\u00f3lio"}</a>
            {"\n        "}
          </div>
          {"\n      "}
        </article>
        {"\n    "}
      </main>
      {"\n\n    "}
      <footer className={"site-footer"}>
        {"\n      "}
        <div className={"container footer-inner"}>
          {"\n        "}
          <a className={"brand footer-brand"} href={"index.html#inicio"} aria-label={"Luiz Guilherme \u2014 voltar ao in\u00edcio"}>
            {"\n          "}
            <span className={"brand-mark"} aria-hidden={"true"}>
              {"L"}
              <span>{"G"}</span>
              <i>{"."}</i>
            </span>
            {"\n          "}
            <span className={"brand-name name-hover"}>{"LUIZ GUILHERME"}</span>
            {"\n        "}
          </a>
          {"\n        "}
          <p>
            {"Estudante. Projetos pr\u00f3prios."}
            <br />
            {"Aprendizado na pr\u00e1tica."}
          </p>
          {"\n        "}
          <ul className={"footer-links"} aria-label={"Redes e informa\u00e7\u00f5es"}>
            {"\n          "}
            <li>
              <a href={"https://github.com/Lagz-dev"} target={"_blank"} rel={"noopener noreferrer"}>
                {"GitHub "}
                <span aria-hidden={"true"}>{"\u2197"}</span>
              </a>
            </li>
            {"\n          "}
            <li>
              <a href={"https://www.instagram.com/luiz_guilherm3_/"} target={"_blank"} rel={"noopener noreferrer"}>
                {"Instagram "}
                <span aria-hidden={"true"}>{"\u2197"}</span>
              </a>
            </li>
            {"\n          "}
            <li>
              <a href={"politica-de-privacidade.html"}>{"Privacidade"}</a>
            </li>
            {"\n          "}
            <li>
              <a href={"termos-de-uso.html"}>{"Termos"}</a>
            </li>
            {"\n        "}
          </ul>
          {"\n      "}
        </div>
        {"\n      "}
        <div className={"container footer-bottom"}>
          {"\n        "}
          <span>{"GRAFITE + COBRE / FEITO PARA EVOLUIR"}</span>
          {"\n        "}
          <span>
            {"\u00a9 "}
            <span id={"current-year"}>{"2026"}</span>
            {" "}
            <span className={"name-hover"}>{"LUIZ GUILHERME"}</span>
          </span>
          {"\n        "}
          <a href={"index.html#inicio"}>
            {"VOLTAR AO PORTF\u00d3LIO "}
            <span aria-hidden={"true"}>{"\u2191"}</span>
          </a>
          {"\n      "}
        </div>
        {"\n    "}
      </footer>
      {"\n  "}
    </>
  );
}
