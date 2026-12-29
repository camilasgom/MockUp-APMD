// HeaderNav component
class HeaderNav extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = `
            <style>
                :root {
                    --ast-global-color-01: #d6f2ee;
                    --ast-global-color-02: #11a28e;
                    --ast-global-color-06: #ffffff;
                    --ast-global-color-07: #0d8d7c;
                    --ast-global-color-08: #0e9987;
                    --ast-global-color-09: #0a9482;
                    
                    --ast-global-weight-text: 300;
                    
                    --ast-global-color-primary: var(--ast-global-color-01);
                    --ast-global-color-secondary: var(--ast-global-color-02);
                    
                    --ast-global-color-dropdown-hover: var(--ast-global-color-07);
                    --ast-global-color-dropdown-background-1: var(--ast-global-color-08);
                    --ast-global-color-dropdown-background-2: var(--ast-global-color-09);
                    
                    --ast-global-color-text-alternative: var(--ast-global-color-06);
                }

                * {
                    font-family: "Alexandria", sans-serif;
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    line-height: 1.5;
                    color: var(--ast-global-color-text-alternative);
                }

                .headerImg {
                    background-color: var(--ast-global-color-primary);
                    display: flex;
                    height: 6em;
                    width: 100%;
                    justify-content: center;
                    align-items: center;
                }

                nav {
                    height: 5em;
                    justify-content: center;
                    background-color: var(--ast-global-color-secondary);
                    top: 0;
                }

                nav, .dropdown-menu, .dropdown-menu-1 {
                    display: flex;
                    align-items: center;
                }

                nav ul {
                    list-style: none;
                    display: flex;
                    gap: 3em;
                    margin-inline-start: 0;
                    padding-left: 0;
                }

                nav ul li, .side-bar-ul li a {
                    display: flex;
                    height: 5em;
                    width: max-content;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    padding: 0;
                }

                nav ul li a {
                    text-decoration: none;
                    color: var(--ast-global-color-text-alternative);
                    font-weight: var(--ast-global-weight-text);
                }

                .fas {
                    margin-left: 0.6em;
                    float: right;
                }

                #aplicativos .fas {
                    margin-top: 0.2em;
                }

                .dropdown-menu, .dropdown-menu-1 {
                    display: block;
                    width: 17em;
                    position: absolute;
                    background-color: var(--ast-global-color-dropdown-background-1);
                }

                .dropdown-menu-1 {
                    background-color: var(--ast-global-color-dropdown-background-2);
                }

                .dropdown-menu ul {
                    display: block;
                }

                .dropdown-menu ul li {
                    display: flex;
                    min-height: 3em;
                    width: 17em;
                    height: 3em;
                    align-items: center;
                }

                .dropdown-menu ul li a {
                    display: flex;
                    width: 14em;
                    height: 3em;
                    align-items: center;
                    justify-content: space-between;
                }

                .dropdown-menu {
                    top: 100%;
                    left: 0;
                }

                .budget, .contracts, .people {
                    top: 0;
                    left: 17em;
                }

                #side-bar {
                    display: none;
                    width: 100%;
                }

                .side-bar-ul {
                    width: 100%;
                    height: 100%;
                    align-items: center;
                    padding: 0 5em;
                }

                .side-bar-dropdown {
                    position: absolute;
                    display: block;
                    top: auto;
                    top: 100%;
                    left: -5em;
                    background-color: var(--ast-global-color-dropdown-background-1);
                    padding: 0;
                }

                .side-bar-dropdown ul {
                    display: grid;
                    gap: 0;
                }

                .side-bar-dropdown ul li {
                    height: 5em;
                    width: 100%;
                }

                .side-bar-dropdown ul li a {
                    height: 100%;
                    width: 100%;
                    justify-content: left;
                    padding: 0 5em;
                }

                #side-bar-btn {
                    padding-right: 1em;
                }

                .dropdown-menu, .budget, .contracts, .people, .side-bar-dropdown {
                    display: none;
                }

                #dropdown-apps:hover .dropdown-menu,
                #dropdown-budget:hover .budget,
                #dropdown-contracts:hover .contracts,
                #dropdown-people:hover .people,
                #side-bar-btn:hover .side-bar-dropdown {
                    display: block;
                }

                .dropdown-menu ul li:hover, .side-bar-dropdown ul li:hover {
                    background-color: var(--ast-global-color-dropdown-hover);
                }

                @media(max-width: 56em) {
                    #navbar-normal {
                        display: none;
                    }

                    #side-bar {
                        display: flex;
                    }
                }
            </style>

            <header id="headernavHTML">
                <div class="headerImg">
                    <a href="/MockUp-APMD/index.html">
                        <img src="/MockUp-APMD/src/public/assets/img/logoAPMD.svg" alt="Logo da APMD" decoding="async">
                    </a>
                </div>

                <nav id="navbar-normal">
                    <ul>
                        <li><a href="/MockUp-APMD/index.html" id="home">Início</a></li>
                        <li id="dropdown-apps">
                            <a href="/MockUp-APMD/src/public/pages/apps/apps.html" id="aplicativos">Aplicativos<i class="fas fa-solid fa-caret-down"></i></a>
                            <div class="dropdown-menu">
                                <ul>
                                    <li id="dropdown-budget">
                                        <a>Gestão Orçamentária<i class="fas fa-solid fa-caret-right"></i></a>
                                        <div class="dropdown-menu-1 budget">
                                            <ul>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/budgetManagement/overview.html">Visão geral</a></li>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/budgetManagement/howImplement.html">Como implementar</a></li>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/budgetManagement/howUse.html">Como usar</a></li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li id="dropdown-contracts">
                                        <a>Gestão de Contratos<i class="fas fa-solid fa-caret-right"></i></a>

                                        <div class="dropdown-menu-1 contracts">
                                            <ul>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/contractsManagement/overview.html">Visão geral</a></li>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/contractsManagement/howImplement.html">Como implementar</a></li>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/contractsManagement/howUse.html">Como usar</a></li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li id="dropdown-people">
                                        <a>Gestão de Pessoas<i class="fas fa-solid fa-caret-right"></i></a>

                                        <div class="dropdown-menu-1 people">
                                            <ul>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/peopleManagement/overview.html">Visão geral</a></li>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/peopleManagement/howImplement.html">Como implementar</a></li>
                                                <li><a href="/MockUp-APMD/src/public/pages/apps/peopleManagement/howUse.html">Como usar</a></li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li><a href="/MockUp-APMD/src/public/pages/components/components.html">Componentes</a></li>
                        <li><a href="/MockUp-APMD/src/public/pages/about.html">Sobre</a></li>
                    </ul>
                </nav>

                <nav id="side-bar">
                    <ul class="side-bar-ul">
                        <li id="side-bar-btn">
                            <i class="fa-solid fa-bars"></i>
                            <div class="side-bar-dropdown">
                                <ul>
                                    <li><a href="/MockUp-APMD/index.html" id="home">Início</a></li>
                                    <li><a href="/MockUp-APMD/src/public/pages/apps/apps.html" id="aplicativos">Aplicativos</a></li>
                                    <li><a href="/MockUp-APMD/src/public/pages/components/components.html">Componentes</a></li>
                                    <li><a href="/MockUp-APMD/src/public/pages/about.html">Sobre</a></li>
                                </ul>
                            </div>
                        </li>
                    </ul>
                </nav>
            </header>
        `;
    }
};
customElements.define('headernav-component', HeaderNav);

// Footer component
class Footer extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = `
            <style>
                .footer-info {
                    background-color: var(--ast-global-color-secondary);
                    padding: var(--ast-padding-5em-90);
                }

                .footer-info-grid {
                    display: grid;
                    grid-template-columns: 1fr 2fr 1fr;
                    grid-template-rows: auto;
                    gap: calc(100% - 90%);
                    text-align: center;
                    align-items: center;
                }

                .footer-year {
                    padding: var(--ast-padding-1em-0);
                    background-color: var(--ast-global-color-primary);
                    text-align: center;
                    justify-content: center;
                }

                .footer-info-text {
                    display: grid;
                    gap: var(--ast-num-1_5em);
                }

                .footer-info-text p, .footer-info-text h1, .footer-info-links-icon {
                    color: var(--ast-global-color-text-alternative);
                }

                .footer-info-links {
                    display: flex;
                    justify-content: center;
                    gap: var(--ast-num-2em);
                }

                .footer-info-links-icon {
                    font-size: var(--ast-global-size-icon);
                }

                @media(max-width: 80em) {
                    .footer-info-grid {
                        grid-template-columns: auto auto;
                    }
                }

                @media(max-width: 56em) {
                    .footer-info-grid {
                        grid-template-columns: 1fr;
                        grid-auto-rows: 1fr;
                    }
                }
            </style>
            
            <footer>
                <section class="footer-info">
                    <div class="footer-info-grid grid-media">
                        <div class="footer-info-text">
                            <h1>Horário de<br>funcionamento</h1>
                            <p>Segunda-feira - Sexta-feira<br>08:00h às 18:00h</p>
                        </div>

                        <div class="footer-info-text">
                            <h1>Endereço</h1>
                            <p>
                                Cidade Administrativa Presidente Tancredo Neves<br>
                                Rodovia Papa João Paulo II, 4.143<br>
                                Prédio Minas, 14º andar<br>
                                Bairro Serra Verde - Belo Horizonte/MG<br>
                                CEP: 31630-900
                            </p>
                        </div>

                        <div class="footer-info-links">
                            <a href="https://github.com/apmdsedese" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github footer-info-links-icon"></i></a>
                            <a href="mailto:apmd@social.mg.gov.br" aria-label="E-mail" target="_blank" rel="noopener noreferrer"><i class="fa-regular fa-envelope footer-info-links-icon"></i></a>
                        </div>
                    </div>
                </section>

                <section class="footer-year">
                    <p>© 2026 APMD Soluções | Assessoria de Planejamento, Modernização e Dados</p>
                </section>
            </footer>
        `
    }
}
customElements.define('footer-component', Footer);

// Out of Order component
class OutOfOrder extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = `
            <style>
                .mc-page-out-grid img {
                    width: 100%;
                }

                .mc-page-out-grid {
                    display: grid;
                    grid-template-columns: auto auto;
                    align-items: center;
                    justify-content: center;
                    gap: var(--ast-num-3em);
                    padding: 10em 0;
                }

                .mc-page-out-text-grid {
                    display: grid;
                }

                @media(max-width: 56em) {
                    .mc-page-out-grid {
                        grid-template-columns: auto;
                    }
                }
            </style>
            <div class="mc-page-out-grid">
                <img src="/MockUp-APMD/src/public/assets/img/img_pc_out_of_order.svg">
                <div class="mc-page-out-text-grid">
                    <div>
                        <h3>Página em</h3>
                        <h2>Construção!</h2>
                    </div>
                    <p>Estamos providenciando o conteúdo. <a>AGUARDE!</a></p>
                </div>
            </div>
        `
    }
}
customElements.define('out-of-order', OutOfOrder);

// Capitalize only words bigger than 2 letters
function capitalizarPalavrasLongas(texto) {
  return texto.replace(/\S+/g, (palavra) => {
    const limpa = palavra.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (limpa.length <= 2) return palavra;
    return palavra.replace(/\p{L}/u, (letra) => letra.toUpperCase());
  });
}
 
function aplicarNosElementos(seletor = 'h1, h2, h3, h4, h5, button') {
  document.querySelectorAll(seletor).forEach((elemento) => {
    const walker = document.createTreeWalker(elemento, NodeFilter.SHOW_TEXT);
    let noTexto;
 
    while ((noTexto = walker.nextNode())) {
      noTexto.nodeValue = capitalizarPalavrasLongas(noTexto.nodeValue);
    }
  });
}
 
document.addEventListener('DOMContentLoaded', () => {
  aplicarNosElementos();
});