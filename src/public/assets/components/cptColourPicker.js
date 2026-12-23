class CptColourPicker extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.rows = 9;
        this.defaultColour = "#FFFFFF";

        this.selectedColour = this.defaultColour;
        this.selectedCell = null;
        this.textColour = "white";
        this.toastTimer = null;

        this.hues = [
            0, 30, 60, 120, 180,
            200, 240, 280, 320
        ];
    }

    static get observedAttributes() {
        return ["default-colour", "rows"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue || !this.isConnected) return;

        if (name === "default-colour") {
            this.defaultColour = newValue;
            this.selectedColour = newValue;
            this.selectedCell = null;
            this.updateSelectedColour();
        }

        if (name === "rows") {
            this.rows = Math.max(2, Number(newValue) || 9);
            this.renderGrid();
        }
    }

    connectedCallback() {
        this.defaultColour =
            this.getAttribute("default-colour") || "#FFFFFF";

        this.rows = Math.max(
            2,
            Number(this.getAttribute("rows")) || 9
        );

        this.selectedColour = this.defaultColour;

        this.render();

        const rgb = this.hexToRgb(this.selectedColour);

        this.selectedCell = [...this.shadowRoot.querySelectorAll(".monochromatic")]
            .find(cell => {
                const values = getComputedStyle(cell)
                    .backgroundColor.match(/[\d.]+/g)?.map(Number);

                return values &&
                    values[0] === rgb.R &&
                    values[1] === rgb.G &&
                    values[2] === rgb.B;
            }) || null;

        this.updateSelectedColour();
    }

    hslToRgb(h, s, l) {
        let r, g, b;

        if (s === 0) {
            r = g = b = l;
        } else {
            const hueToRgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;

                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;

                return p;
            };

            const q = l < 0.5
                ? l * (1 + s)
                : l + s - l * s;

            const p = 2 * l - q;

            r = hueToRgb(p, q, h + 1 / 3);
            g = hueToRgb(p, q, h);
            b = hueToRgb(p, q, h - 1 / 3);
        }

        return {
            R: Math.round(r * 255),
            G: Math.round(g * 255),
            B: Math.round(b * 255),
            A: 1
        };
    }

    rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);

        let h = 0;
        let s = 0;

        const l = (max + min) / 2;
        const d = max - min;

        if (d !== 0) {
            s = l > 0.5
                ? d / (2 - max - min)
                : d / (max + min);

            switch (max) {
                case r:
                    h = (g - b) / d + (g < b ? 6 : 0);
                    break;

                case g:
                    h = (b - r) / d + 2;
                    break;

                case b:
                    h = (r - g) / d + 4;
                    break;
            }

            h /= 6;
        }

        return { H: h, S: s, L: l };
    }

    hexToRgb(hex) {
        hex = hex.replace("#", "");

        if (/^[0-9a-f]{3}$/i.test(hex)) {
            hex = hex.split("").map(x => x + x).join("");
        }

        if (!/^[0-9a-f]{6}$/i.test(hex)) {
            return null;
        }

        return {
            R: parseInt(hex.substring(0, 2), 16),
            G: parseInt(hex.substring(2, 4), 16),
            B: parseInt(hex.substring(4, 6), 16)
        };
    }

    rgbToHex(r, g, b) {
        return "#" + [r, g, b]
            .map(value => value.toString(16).padStart(2, "0"))
            .join("")
            .toUpperCase();
    }

    findNearestColour(target) {
        let nearest = null;
        let smallestDifference = Infinity;

        const targetRgb = this.hexToRgb(target);

        if (!targetRgb) {
            return this.hslToRgb(200 / 360, 0.7, 0.34);
        }

        this.getPalette().forEach(item => {
            const rgb = this.hslToRgb(item.h, item.s, item.l);

            const difference =
                Math.pow(rgb.R - targetRgb.R, 2) +
                Math.pow(rgb.G - targetRgb.G, 2) +
                Math.pow(rgb.B - targetRgb.B, 2);

            if (difference < smallestDifference) {
                smallestDifference = difference;
                nearest = rgb;
            }
        });

        return nearest;
    }

    getPalette() {
        const palette = [];

        this.hues.forEach(hue => {
            for (let i = 0; i < this.rows; i++) {
                const saturation = 1 - (i / (this.rows - 1));

                palette.push({
                    h: hue / 360,
                    s: saturation,
                    l: 0.5
                });
            }
        });

        for (let i = 0; i < this.rows; i++) {
            palette.push({
                h: 0,
                s: 0,
                l: 1 - (i / (this.rows - 1))
            });
        }

        return palette;
    }

    render() {
        this.shadowRoot.innerHTML = `
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&display=swap" rel="stylesheet">

            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">

            <style>
                :host {
                    display: inline-block;
                    font-family: "Nunito Sans", sans-serif;
                    --colours_dimension: 64px;
                    --color-toggle: #616161;
                    --color-toggle-on: #0067B7;
                    --color-save: #447500;

                    --color-red: #FF0000;
                    --color-orange: #FFAA00;
                    --color-yellow: #AAFF00;
                    --color-green: #00FF00;
                    --color-cyan: #00FFAA;
                    --color-light-blue: #00AAFF;
                    --color-blue: #0000FF;
                    --color-purple: #AA00FF;
                    --color-pink: #FF00AA;
                    --color-black-white: #FFFFFF;
                }

                * {
                    font-family: "Nunito Sans", sans-serif;
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                main {
                    position: relative;
                    width: fit-content;
                    background: white;
                }

                #colourpicker-grid {
                    display: grid;
                    grid-template-columns: repeat(10, var(--colours_dimension));
                }

                .colours-grid {
                    display: grid;
                    grid-template-rows: repeat(9, var(--colours_dimension));
                }

                .monochromatic {
                    min-height: var(--colours_dimension);
                    min-width: var(--colours_dimension);
                    background-color: black;
                    cursor: pointer;
                }

                .monochromatic.selected {
                    outline: 4px solid white;
                    outline-offset: -6px;
                    box-shadow: inset 0 0 0 2px #333;
                    position: relative;
                    z-index: 2;
                }

                				.red1 {
                    background-color: var(--color-red);
                }
                    .red2 {
                        background-color: #EF1010;
                    }
                    .red3 {
                        background-color: #DF2020;
                    }
                    .red4 {
                        background-color: #CF3030;
                    }
                    .red5 {
                        background-color: #BF4040;
                    }
                    .red6 {
                        background-color: #AF5050;
                    }
                    .red7 {
                        background-color: #9F6060;
                    }
                    .red8 {
                        background-color: #8F7070;
                    }
                    .red9 {
                        background-color: #808080;
                    }

                .orange1 {
                    background-color: var(--color-orange);
                }
                    .orange2 {
                        background-color: #EFA510;
                    }
                    .orange3 {
                        background-color: #DF9F20;
                    }
                    .orange4 {
                        background-color: #CF9A30;
                    }
                    .orange5 {
                        background-color: #BF9540;
                    }
                    .orange6 {
                        background-color: #AF8F50;
                    }
                    .orange7 {
                        background-color: #9F8A60;
                    }
                    .orange8 {
                        background-color: #8F8570;
                    }
                    .orange9 {
                        background-color: #808080;
                    }

                .yellow1 {
                    background-color: var(--color-yellow);
                }
                    .yellow2 {
                        background-color: #A5EF10;
                    }
                    .yellow3 {
                        background-color: #9FDF20;
                    }
                    .yellow4 {
                        background-color: #9ACF30;
                    }
                    .yellow5 {
                        background-color: #95BF40;
                    }
                    .yellow6 {
                        background-color: #8FAF50;
                    }
                    .yellow7 {
                        background-color: #8A9F60;
                    }
                    .yellow8 {
                        background-color: #858F70;
                    }
                    .yellow9 {
                        background-color: #808080;
                    }

                .green1 {
                    background-color: var(--color-green);
                }
                    .green2 {
                        background-color: #10EF10;
                    }
                    .green3 {
                        background-color: #20DF20;
                    }
                    .green4 {
                        background-color: #30CF30;
                    }
                    .green5 {
                        background-color: #40BF40;
                    }
                    .green6 {
                        background-color: #50AF50;
                    }
                    .green7 {
                        background-color: #609F60;
                    }
                    .green8 {
                        background-color: #708F70;
                    }
                    .green9 {
                        background-color: #808080;
                    }

                .cyan1 {
                    background-color: var(--color-cyan);
                }
                    .cyan2 {
                        background-color: #10EFA5;
                    }
                    .cyan3 {
                        background-color: #20DF9F;
                    }
                    .cyan4 {
                        background-color: #30CF9A;
                    }
                    .cyan5 {
                        background-color: #40BF95;
                    }
                    .cyan6 {
                        background-color: #50AF8F;
                    }
                    .cyan7 {
                        background-color: #609F8A;
                    }
                    .cyan8 {
                        background-color: #708F85;
                    }
                    .cyan9 {
                        background-color: #808080;
                    }

                .light-blue1 {
                    background-color: var(--color-light-blue);
                }
                    .light-blue2 {
                        background-color: #10A5EF;
                    }
                    .light-blue3 {
                        background-color: #209FDF;
                    }
                    .light-blue4 {
                        background-color: #309ACF;
                    }
                    .light-blue5 {
                        background-color: #4095BF;
                    }
                    .light-blue6 {
                        background-color: #508FAF;
                    }
                    .light-blue7 {
                        background-color: #608A9F;
                    }
                    .light-blue8 {
                        background-color: #70858F;
                    }
                    .light-blue9 {
                        background-color: #808080;
                    }

                .blue1 {
                    background-color: var(--color-blue);
                }
                    .blue2 {
                        background-color: #1010EF;
                    }
                    .blue3 {
                        background-color: #2020DF;
                    }
                    .blue4 {
                        background-color: #3030CF;
                    }
                    .blue5 {
                        background-color: #4040BF;
                    }
                    .blue6 {
                        background-color: #5050AF;
                    }
                    .blue7 {
                        background-color: #60609F;
                    }
                    .blue8 {
                        background-color: #70708F;
                    }
                    .blue9 {
                        background-color: #808080;
                    }

                .purple1 {
                    background-color: var(--color-purple);
                }
                    .purple2 {
                        background-color: #A510EF;
                    }
                    .purple3 {
                        background-color: #9F20DF;
                    }
                    .purple4 {
                        background-color: #9A30CF;
                    }
                    .purple5 {
                        background-color: #9540BF;
                    }
                    .purple6 {
                        background-color: #8F50AF;
                    }
                    .purple7 {
                        background-color: #8A609F;
                    }
                    .purple8 {
                        background-color: #85708F;
                    }
                    .purple9 {
                        background-color: #808080;
                    }

                .pink1 {
                    background-color: var(--color-pink);
                }
                    .pink2 {
                        background-color: #EF10A5;
                    }
                    .pink3 {
                        background-color: #DF209F;
                    }
                    .pink4 {
                        background-color: #CF309A;
                    }
                    .pink5 {
                        background-color: #BF4095;
                    }
                    .pink6 {
                        background-color: #AF508F;
                    }
                    .pink7 {
                        background-color: #9F608A;
                    }
                    .pink8 {
                        background-color: #8F7085;
                    }
                    .pink9 {
                        background-color: #808080;
                    }

                .black-white1 {
                    background-color: var(--color-black-white);
                }
                    .black-white2 {
                        background-color: #DFDFDF;
                    }
                    .black-white3 {
                        background-color: #BFBFBF;
                    }
                    .black-white4 {
                        background-color: #9F9F9F;
                    }
                    .black-white5 {
                        background-color: #808080;
                    }
                    .black-white6 {
                        background-color: #606060;
                    }
                    .black-white7 {
                        background-color: #404040;
                    }
                    .black-white8 {
                        background-color: #202020;
                    }
                    .black-white9 {
                        background-color: #000000;
                    }

                #footer-grid {
                    display: flex;
                    height: 64px;
                    width: 640px;
                    gap: 105px;
                    padding-left: 10px;
                    align-items: center;
                    background-color: #ffffff;
                }

                #RGB-flex {
                    display: flex;
                    flex-direction: column;
                    font-size: 16px;
                    font-weight: bolder;
                    gap: 5px;
                }

                #RGB {
                    display: flex;
                    gap: 10px;
                    width: 166px;
                    color: black;
                }

                #hex-value {
                    font-size: 14px;
                    color: black;
                }

                #btn-save {
                    display: flex;
                    min-width: 128px;
                    height: 50px;
                    gap: 11px;
                    justify-content: center;
                    align-items: center;
                    border: none;
                    border-radius: 10px;
                    background-color: var(--color-save);
                    color: white;
                    font-size: 16px;
                    cursor: pointer;
                }

                #btn-save:hover {
                    filter: brightness(1.1);
                }

                #input-container {
                    display: flex;
                    height: 64px;
                    position: absolute;
                    right: 0;
                    bottom: 0;
                    flex-shrink: 0;
                }

                #input-flex {
                    display: flex;
                    gap: 5px;
                    align-items: center;
                    padding-right: 10px;
                    z-index: 6;
                }

                #color-selected {
                    position: absolute;
                    right: 0;
                    top: 0;
                    width: 215px;
                    height: 64px;
                    z-index: 1;
                }

                .toggle {
                    display: none;
                }

                .toggle-label {
                    display: flex;
                    width: 40px;
                    height: 20px;
                    border-radius: 20px;
                    border: 1px solid var(--color-toggle);
                    align-items: center;
                    cursor: pointer;
                    transition: background .3s ease;
                    position: relative;
                }

                .toggle-text {
                    color: white;
                }

                #input-flex:has(.toggle:checked) .toggle-text {
                    display: block;
                    color: black;
                }

                .toggle-label::before {
                    position: absolute;
                    content: "";
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    background-color: var(--color-toggle);
                    left: 3px;
                    transition: transform .3s ease;
                }

                .toggle:checked + .toggle-label {
                    background-color: var(--color-toggle-on);
                    border: 1px solid var(--color-toggle-on);
                }

                .toggle:checked + .toggle-label::before {
                    transform: translateX(19px);
                    background-color: white;
                }

                .toast {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 16px;
                    min-width: 250px;
                    background: white;
                    border: 1px solid #e5e5e5;
                    border-radius: 10px;
                    box-shadow: 0 4px 16px rgba(0,0,0,.18);
                    z-index: 10;
                    opacity: 0;
                    transform: translateY(-10px);
                    pointer-events: none;
                    transition: opacity .25s ease, transform .25s ease;
                }

                .toast.show {
                    opacity: 1;
                    transform: translateY(0);
                }

                .toast-swatch {
                    width: 34px;
                    height: 34px;
                    flex-shrink: 0;
                    border-radius: 7px;
                    border: 1px solid rgba(0,0,0,.15);
                }

                .toast-message {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    font-size: 13px;
                    color: #333;
                }

                .toast-message strong {
                    font-size: 14px;
                }

                .toast-message span {
                    color: #666;
                }

                .toast i {
                    color: #447500;
                    margin-left: auto;
                }
            </style>

            <main>
                <article id="colourpicker-grid"></article>

                <footer id="footer-grid">
                    <div id="RGB-flex">
                        <div id="RGB">
                            <p>R: <span id="red-value">40</span></p>
                            <p>G: <span id="green-value">112</span></p>
                            <p>B: <span id="blue-value">134</span></p>
                        </div>

                        <p id="hex-value">#287086</p>
                    </div>

                    <button type="button" id="btn-save">
                        <i class="fa fa-regular fa-floppy-disk"></i>
                        Salvar
                    </button>

                    <div id="input-container">
                        <div id="input-flex">
                            <p class="toggle-text">Texto:</p>

                            <div>
                                <input type="checkbox" id="toggle" class="toggle">
                                <label for="toggle" class="toggle-label" title="Alternar cor do texto"></label>
                            </div>

                            <p class="toggle-text">Branco</p>
                        </div>

                        <div id="color-selected"></div>
                    </div>
                </footer>

                <div class="toast" id="save-toast" role="status" aria-live="polite">
                    <div class="toast-swatch" id="toast-swatch"></div>

                    <div class="toast-message">
                        <strong>Cor salva com sucesso!</strong>
                        <span id="toast-hex"></span>
                        <span id="toast-rgb"></span>
                        <span id="toast-text-colour"></span>
                    </div>

                    <i class="fa-solid fa-circle-check"></i>
                </div>
            </main>
        `;

        this.renderGrid();
        this.addEvents();
    }

    renderGrid() {
        const grid = this.shadowRoot.querySelector("#colourpicker-grid");

        if (!grid) return;

        const columns = [
            "red",
            "orange",
            "yellow",
            "green",
            "cyan",
            "light-blue",
            "blue",
            "purple",
            "pink",
            "black-white"
        ];

        grid.innerHTML = "";

        columns.forEach(colour => {
            const section = document.createElement("section");

            section.className = `colours-grid ${colour}`;

            for (let i = 1; i <= 9; i++) {
                const cell = document.createElement("div");

                cell.className = `monochromatic ${colour}${i}`;

                cell.dataset.column = colour;
                cell.dataset.row = i;

                cell.setAttribute("role", "button");
                cell.setAttribute("tabindex", "0");

                cell.addEventListener("click", () => {
                    this.selectCellColour(cell);
                });

                cell.addEventListener("keydown", event => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        this.selectCellColour(cell);
                    }
                });

                section.appendChild(cell);
            }

            grid.appendChild(section);
        });

        this.updateSelectedColour();
    }

    selectCellColour(cell) {
        const backgroundColour = getComputedStyle(cell).backgroundColor;

        const values = backgroundColour.match(/[\d.]+/g)?.map(Number);

        if (!values || values.length < 3) return;

        this.selectedColour = this.rgbToHex(
            values[0],
            values[1],
            values[2]
        );

        this.selectedCell = cell;

        this.updateSelectedColour();
    }

    selectColour(hex) {
        this.selectedColour = hex.toUpperCase();
        this.selectedCell = null;

        this.updateSelectedColour();
    }

    updateSelectedColour() {
        const rgb = this.hexToRgb(this.selectedColour);

        if (!rgb) return;

        const redValue = this.shadowRoot.querySelector("#red-value");
        const greenValue = this.shadowRoot.querySelector("#green-value");
        const blueValue = this.shadowRoot.querySelector("#blue-value");
        const hexValue = this.shadowRoot.querySelector("#hex-value");
        const colorSelected = this.shadowRoot.querySelector("#color-selected");

        if (redValue) redValue.textContent = rgb.R;
        if (greenValue) greenValue.textContent = rgb.G;
        if (blueValue) blueValue.textContent = rgb.B;
        if (hexValue) hexValue.textContent = this.selectedColour;

        if (colorSelected) {
            colorSelected.style.backgroundColor = this.selectedColour;
        }

        this.shadowRoot.querySelectorAll(".monochromatic").forEach(cell => {
            cell.classList.toggle("selected", cell === this.selectedCell);
        });
    }

    addEvents() {
        this.shadowRoot.querySelector("#btn-save")
            .addEventListener("click", () => this.saveColour());

        this.shadowRoot.querySelector("#toggle")
            .addEventListener("change", event => {
                this.textColour = event.target.checked ? "black" : "white";

                const toggleText = this.shadowRoot.querySelector(
                    "#input-flex .toggle-text:last-child"
                );

                if (toggleText) {
                    toggleText.textContent = this.textColour === "black"
                        ? "Preto"
                        : "Branco";
                }

                this.dispatchEvent(new CustomEvent("colour-text-toggle", {
                    detail: {
                        toggleCor: event.target.checked,
                        textColour: this.textColour
                    },
                    bubbles: true,
                    composed: true
                }));
            });
    }

    saveColour() {
        const rgb = this.hexToRgb(this.selectedColour);

        if (!rgb) return;

        const detail = {
            chosenColour: this.selectedColour,
            colorR: rgb.R,
            colorG: rgb.G,
            colorB: rgb.B,
            colorA: 1,
            toggleCor: this.textColour === "black"
        };

        this.showToast(detail);

        this.dispatchEvent(new CustomEvent("botaoSalvar", {
            detail,
            bubbles: true,
            composed: true
        }));

        this.dispatchEvent(new CustomEvent("colour-save", {
            detail,
            bubbles: true,
            composed: true
        }));
    }

    showToast(detail) {
        const toast = this.shadowRoot.querySelector("#save-toast");
        const swatch = this.shadowRoot.querySelector("#toast-swatch");
        const hex = this.shadowRoot.querySelector("#toast-hex");
        const rgb = this.shadowRoot.querySelector("#toast-rgb");
        const textColour = this.shadowRoot.querySelector("#toast-text-colour");

        swatch.style.backgroundColor = detail.chosenColour;
        hex.textContent = detail.chosenColour;

        rgb.textContent =
            `R: ${detail.colorR} · G: ${detail.colorG} · B: ${detail.colorB}`;

        textColour.textContent = detail.toggleCor
            ? "Texto: Preto"
            : "Texto: Branco";

        clearTimeout(this.toastTimer);

        toast.classList.add("show");

        this.toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }

    get chosenColour() {
        return this.selectedColour;
    }

    get colorR() {
        return this.hexToRgb(this.selectedColour)?.R;
    }

    get colorG() {
        return this.hexToRgb(this.selectedColour)?.G;
    }

    get colorB() {
        return this.hexToRgb(this.selectedColour)?.B;
    }

    get colorA() {
        return 1;
    }

    get toggleCor() {
        return this.textColour === "black";
    }

    get colourTable() {
        return this.getPalette();
    }
}

customElements.define("cpt-colour-picker", CptColourPicker);