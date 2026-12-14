class McUnityNav extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({mode: "open"});      // {mode open: css da página pode mudar o componente} {mode close: somente o css do componente é utulizado}    // attachShadow: css do componente afeta SOMENTE o componente

        this.config = {
            link2: "none", 
            link3: "none", 
            link4: "none", 
            link5: "none", 
            link6: "none", 
            link7: "none", 
            link8: "none" 
        };
    }                                                       
    connectedCallback() {
        this.config.link2 = this.getAttribute("link2") || "none";
        this.config.link3 = this.getAttribute("link3") || "none";
        this.config.link4 = this.getAttribute("link4") || "none";
        this.config.link5 = this.getAttribute("link5") || "none";
        this.config.link6 = this.getAttribute("link6") || "none";
        this.config.link7 = this.getAttribute("link7") || "none";
        this.config.link8 = this.getAttribute("link8") || "none";

        this.innerHTML = `
            <template id="howUse-nav">
                <div class="mc-howUse-nav">
                    <a href="./howUse.html" class="link">Unidade 1</a>
                    <a href="./howUseUnity2.html" class="link link2">Unidade 2</a>
                    <a href="./howUseUnity3.html" class="link link3">Unidade 3</a>
                    <a href="./howUseUnity4.html" class="link link4">Unidade 4</a>
                    <a href="./howUseUnity5.html" class="link link5">Unidade 5</a>
                    <a href="./howUseUnity6.html" class="link link6">Unidade 6</a>
                    <a href="./howUseUnity7.html" class="link link7">Unidade 7</a>
                    <a href="./template_howUse.html" class="link link8">Template</a>
                </div>
                <style>
                    a {
                        color: var(--ast-global-color-text);
                        font-size: var(--ast-global-size-text);
                        font-weight: var(--ast-global-weight-text);
                    }

                    .mc-howUse-nav {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, 8ch);
                        gap: calc(100% - 98.5%);
                        border-bottom: var(--ast-num-0_1em) solid var(--ast-global-color-11);
                    }

                    .mc-howUse-nav a {
                        width: 100%;
                        text-align: center;
                        text-decoration: none;
                        border-bottom: var(--ast-num-0_1em) solid var(--ast-global-color-06);
                    }

                    @media(max-width: 56em) {
                        .mc-howUse-nav {
                            display: none;
                        }
                    }

                    .mc-howUse-nav a:hover {
                        border-bottom: var(--ast-num-0_1em) solid var(--ast-global-color-secondary);
                        color: var(--ast-global-color-secondary);
                    }

                    .active {
                        border-bottom: var(--ast-num-0_1em) solid var(--ast-global-color-secondary);
                        color: var(--ast-global-color-secondary);
                    }

                    .link2 {
                        display: ${this.config.link2};
                    }
                    .link3 {
                        display: ${this.config.link3};
                    }
                    .link4 {
                        display: ${this.config.link4};
                    }
                    .link5 {
                        display: ${this.config.link5};
                    }
                    .link6 {
                        display: ${this.config.link6};
                    }
                    .link7 {
                        display: ${this.config.link7};
                    }
                    .link8 {
                        display: ${this.config.link8};
                    }
                </style>
            </template>
        `;

        const t = this.querySelector("#howUse-nav");
        const content = t.content.cloneNode(true);

        this.root.appendChild(content);
        this.render();
    }
    render() {
        const unity = parseInt(this.getAttribute("unity")) || 0;
        const link = this.root.querySelectorAll(".link");

        for (let i=0; i<link.length; i++) {
            link[i].classList.toggle("active", i === unity -1 );
        }
    }
}

customElements.define("mc-unity-nav", McUnityNav);