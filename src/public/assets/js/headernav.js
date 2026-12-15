class HeaderNav extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: "open" });
    }                                                     
    connectedCallback() {
        this.root.innerHTML = `
            <style>
                header {
                    background-color: var(--ast-global-color-primary);
                    display: flex;
                    height: var(--ast-num-6em);
                    width: 100%;
                    justify-content: center;
                    align-items: center;
                }

                nav {
                    height: var(--ast-num-5em);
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
                    gap: var(--ast-num-3em);
                    margin-inline-start: 0;
                    padding-left: 0;
                }

                nav ul li {
                    display: flex;
                    height: var(--ast-num-5em);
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
                    width: var(--ast-num-17em);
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
                    min-height: var(--ast-num-3em);
                    width: var(--ast-num-17em);
                    height: var(--ast-num-3em);
                    align-items: center;
                }

                .dropdown-menu ul li a {
                    display: flex;
                    width: var(--ast-num-14em);
                    height: var(--ast-num-3em);
                    align-items: center;
                    justify-content: space-between;
                }

                .dropdown-menu {
                    top: 100%;
                    left: 0;
                }

                .budget, .contracts, .people {
                    top: 0;
                    left: var(--ast-num-17em);
                }

                .dropdown-menu, .budget, .contracts, .people {
                    display: none;
                }

                #dropdown-apps:hover .dropdown-menu ,
                #dropdown-budget:hover .budget,
                #dropdown-contracts:hover .contracts,
                #dropdown-people:hover .people {
                    display: block;
                }

                .dropdown-menu ul li:hover {
                    background-color: var(--ast-global-color-dropdown-hover);
                }
            </style>

            <div id="headernavHTML">
                <header>
                    <img width="172" height="68"
                        src="https://apmdsolucoes.social.mg.gov.br/wp-content/uploads/2026/05/cropped-logoof-172x68.png"
                        class="custom-logo" alt="" decoding="async"
                        srcset="https://apmdsolucoes.social.mg.gov.br/wp-content/uploads/2026/05/cropped-logoof-172x68.png 172w, https://apmdsolucoes.social.mg.gov.br/wp-content/uploads/2026/05/cropped-logoof-300x119.png 300w, https://apmdsolucoes.social.mg.gov.br/wp-content/uploads/2026/05/cropped-logoof-768x304.png 768w, https://apmdsolucoes.social.mg.gov.br/wp-content/uploads/2026/05/cropped-logoof.png 1022w"
                        sizes="(max-width: 172px) 100vw, 172px">
                </header>

                <nav>
                    <ul>
                        <li><a href="/src/public/index.html" id="home">Início</a></li>
                        <li id="dropdown-apps">
                            <a href="/src/public/pages/apps/apps.html" id="aplicativos">Aplicativos<i class="fas fa-solid fa-caret-down"></i></a>
                            <div class="dropdown-menu">
                                <ul>
                                    <li id="dropdown-budget">
                                        <a>Gestão Orçamentária<i class="fas fa-solid fa-caret-right"></i></a>
                                        <div class="dropdown-menu-1 budget">
                                            <ul>
                                                <li>
                                                    <a href="/src/public/pages/apps/budgetManagement/overview.html">Visão geral</a>
                                                </li>
                                                <li>
                                                    <a href="/src/public/pages/apps/budgetManagement/howImplement.html">Como implementar</a>
                                                </li>
                                                <li><a href="/src/public/pages/apps/budgetManagement/howUse.html">Como usar</a></li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li id="dropdown-contracts">
                                        <a>Gestão de Contratos<i class="fas fa-solid fa-caret-right"></i></a>

                                        <div class="dropdown-menu-1 contracts">
                                            <ul>
                                                <li><a href="/src/public/pages/apps/contractsManagement/overview.html">Visão geral</a></li>
                                                <li><a href="/src/public/pages/apps/contractsManagement/howImplement.html">Como implementar</a></li>
                                                <li><a href="/src/public/pages/apps/contractsManagement/howUse.html">Como usar</a></li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li id="dropdown-people">
                                        <a>Gestão de Pessoas<i class="fas fa-solid fa-caret-right"></i></a>

                                        <div class="dropdown-menu-1 people">
                                            <ul>
                                                <li><a href="/src/public/pages/apps/peopleManagement/overview.html">Visão geral</a></li>
                                                <li><a href="/src/public/pages/apps/peopleManagement/howImplement.html">Como implementar</a></li>
                                                <li><a href="/src/public/pages/apps/peopleManagement/howUse.html">Como usar</a></li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li><a href="/src/public/pages/components/components.html">Componentes</a></li>
                        <li><a href="/src/public/pages/about.html">Sobre</a></li>
                    </ul>
                </nav>
            </div>
        `;
    }
};

customElements.define("headernav", HeaderNav);