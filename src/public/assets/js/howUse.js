class McUnityNav extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = `
            <template id="howUse-nav">
                <div class="mc-howUse-nav">
                    <a href="./howUse.html" class="link">Unidade 1</a>
                    <a href="./howUseUnity2.html" class="link">Unidade 2</a>
                    <a href="./howUseUnity3.html" class="link">Unidade 3</a>
                    <a href="./howUseUnity4.html" class="link">Unidade 4</a>
                    <a href="./howUseUnity5.html" class="link">Unidade 5</a>
                    <a href="./howUseUnity6.html" class="link">Unidade 6</a>
                    <a href="./howUseUnity7.html" class="link">Unidade 7</a>
                </div>
                <style>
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
                </style>
            </template>
        `
        const t = document.getElementById("howUse-nav");
        const content = t.content.cloneNode(true);
        this.appendChild(content);
        this.render();
    }
    render() {
        const value = parseInt(this.getAttribute("value")) ?? 0;
        const link = this.querySelectorAll(".link");
        for (let i=0; i<link.length; i++) {
            link[i].className = (i==value) ? "active" : "";
        }
    }
}

customElements.define("mc-unity-nav", McUnityNav);