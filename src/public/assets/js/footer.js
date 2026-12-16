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
                            <a href="#"><i class="fa-brands fa-github footer-info-links-icon"></i></a>
                            <a href="#"><i class="fa-regular fa-envelope footer-info-links-icon"></i></a>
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