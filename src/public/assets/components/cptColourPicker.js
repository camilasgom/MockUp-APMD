class cptColourPicker extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = `
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com">
                <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap" rel="stylesheet">

                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
            </head>
            
            <style>
                :root {
                    --colours_dimension: 64px;
                    --color-toggle: #616161;
                    --color-toggle-on: #0067B7;
                    --color-save: #447500;
                    --color-red: red;
                    --color-orange: orange;
                    --color-yellow: yellow;
                    --color-green: hsl(120, 100%, 50%);
                    --color-cyan: cyan;
                    --color-light-blue: hsl(200, 100%, 50%);
                    --color-blue: blue;
                    --color-purple: hsl(280, 100%, 50%);
                    --color-pink: hsl(320, 100%, 50%);
                    --color-black-white: hsl(0, 0%, 100%);
                }

                * {
                    font-family: "Nunito Sans", sans-serif;
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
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
                }

                .red1 {
                    background-color: var(--color-red);
                }
                    .red2 {
                        background-color: hsl(from var(--color-red) h calc(s - 5) l);
                    }
                    .red3 {
                        background-color: hsl(from var(--color-red) h calc(s - 10) l);
                    }
                    .red4 {
                        background-color: hsl(from var(--color-red) h calc(s - 25) l);
                    }
                    .red5 {
                        background-color: hsl(from var(--color-red) h calc(s - 40) l);
                    }
                    .red6 {
                        background-color: hsl(from var(--color-red) h calc(s - 55) l);
                    }
                    .red7 {
                        background-color: hsl(from var(--color-red) h calc(s - 70) l);
                    }
                    .red8 {
                        background-color: hsl(from var(--color-red) h calc(s - 85) l);
                    }
                    .red9 {
                        background-color: hsl(from var(--color-red) h calc(s - 100) l);
                    }

                .orange1 {
                    background-color: var(--color-orange);
                }
                    .orange2 {
                        background-color: hsl(from var(--color-orange) h calc(s - 5) l);
                    }
                    .orange3 {
                        background-color: hsl(from var(--color-orange) h calc(s - 10) l);
                    }
                    .orange4 {
                        background-color: hsl(from var(--color-orange) h calc(s - 25) l);
                    }
                    .orange5 {
                        background-color: hsl(from var(--color-orange) h calc(s - 40) l);
                    }
                    .orange6 {
                        background-color: hsl(from var(--color-orange) h calc(s - 55) l);
                    }
                    .orange7 {
                        background-color: hsl(from var(--color-orange) h calc(s - 70) l);
                    }
                    .orange8 {
                        background-color: hsl(from var(--color-orange) h calc(s - 85) l);
                    }
                    .orange9 {
                        background-color: hsl(from var(--color-orange) h calc(s - 100) l);
                    }

                .yellow1 {
                    background-color: var(--color-yellow);
                }
                    .yellow2 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 5) l);
                    }
                    .yellow3 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 10) l);
                    }
                    .yellow4 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 25) l);
                    }
                    .yellow5 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 40) l);
                    }
                    .yellow6 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 55) l);
                    }
                    .yellow7 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 70) l);
                    }
                    .yellow8 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 85) l);
                    }
                    .yellow9 {
                        background-color: hsl(from var(--color-yellow) h calc(s - 100) l);
                    }

                .green1 {
                    background-color: var(--color-green);
                }
                    .green2 {
                        background-color: hsl(from var(--color-green) h calc(s - 5) l);
                    }
                    .green3 {
                        background-color: hsl(from var(--color-green) h calc(s - 10) l);
                    }
                    .green4 {
                        background-color: hsl(from var(--color-green) h calc(s - 25) l);
                    }
                    .green5 {
                        background-color: hsl(from var(--color-green) h calc(s - 40) l);
                    }
                    .green6 {
                        background-color: hsl(from var(--color-green) h calc(s - 55) l);
                    }
                    .green7 {
                        background-color: hsl(from var(--color-green) h calc(s - 70) l);
                    }
                    .green8 {
                        background-color: hsl(from var(--color-green) h calc(s - 85) l);
                    }
                    .green9 {
                        background-color: hsl(from var(--color-green) h calc(s - 100) l);
                    }

                .cyan1 {
                    background-color: var(--color-cyan);
                }
                    .cyan2 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 5) l);
                    }
                    .cyan3 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 10) l);
                    }
                    .cyan4 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 25) l);
                    }
                    .cyan5 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 40) l);
                    }
                    .cyan6 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 55) l);
                    }
                    .cyan7 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 70) l);
                    }
                    .cyan8 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 85) l);
                    }
                    .cyan9 {
                        background-color: hsl(from var(--color-cyan) h calc(s - 100) l);
                    }

                .light-blue1 {
                    background-color: var(--color-light-blue);
                }
                    .light-blue2 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 5) l);
                    }
                    .light-blue3 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 10) l);
                    }
                    .light-blue4 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 25) l);
                    }
                    .light-blue5 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 40) l);
                    }
                    .light-blue6 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 55) l);
                    }
                    .light-blue7 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 70) l);
                    }
                    .light-blue8 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 85) l);
                    }
                    .light-blue9 {
                        background-color: hsl(from var(--color-light-blue) h calc(s - 100) l);
                    }

                .blue1 {
                    background-color: var(--color-blue);
                }
                    .blue2 {
                        background-color: hsl(from var(--color-blue) h calc(s - 5) l);
                    }
                    .blue3 {
                        background-color: hsl(from var(--color-blue) h calc(s - 10) l);
                    }
                    .blue4 {
                        background-color: hsl(from var(--color-blue) h calc(s - 25) l);
                    }
                    .blue5 {
                        background-color: hsl(from var(--color-blue) h calc(s - 40) l);
                    }
                    .blue6 {
                        background-color: hsl(from var(--color-blue) h calc(s - 55) l);
                    }
                    .blue7 {
                        background-color: hsl(from var(--color-blue) h calc(s - 70) l);
                    }
                    .blue8 {
                        background-color: hsl(from var(--color-blue) h calc(s - 85) l);
                    }
                    .blue9 {
                        background-color: hsl(from var(--color-blue) h calc(s - 100) l);
                    }

                .purple1 {
                    background-color: var(--color-purple);
                }
                    .purple2 {
                        background-color: hsl(from var(--color-purple) h calc(s - 5) l);
                    }
                    .purple3 {
                        background-color: hsl(from var(--color-purple) h calc(s - 10) l);
                    }
                    .purple4 {
                        background-color: hsl(from var(--color-purple) h calc(s - 25) l);
                    }
                    .purple5 {
                        background-color: hsl(from var(--color-purple) h calc(s - 40) l);
                    }
                    .purple6 {
                        background-color: hsl(from var(--color-purple) h calc(s - 55) l);
                    }
                    .purple7 {
                        background-color: hsl(from var(--color-purple) h calc(s - 70) l);
                    }
                    .purple8 {
                        background-color: hsl(from var(--color-purple) h calc(s - 85) l);
                    }
                    .purple9 {
                        background-color: hsl(from var(--color-purple) h calc(s - 100) l);
                    }

                .pink1 {
                    background-color: var(--color-pink);
                }
                    .pink2 {
                        background-color: hsl(from var(--color-pink) h calc(s - 5) l);
                    }
                    .pink3 {
                        background-color: hsl(from var(--color-pink) h calc(s - 10) l);
                    }
                    .pink4 {
                        background-color: hsl(from var(--color-pink) h calc(s - 25) l);
                    }
                    .pink5 {
                        background-color: hsl(from var(--color-pink) h calc(s - 40) l);
                    }
                    .pink6 {
                        background-color: hsl(from var(--color-pink) h calc(s - 55) l);
                    }
                    .pink7 {
                        background-color: hsl(from var(--color-pink) h calc(s - 70) l);
                    }
                    .pink8 {
                        background-color: hsl(from var(--color-pink) h calc(s - 85) l);
                    }
                    .pink9 {
                        background-color: hsl(from var(--color-pink) h calc(s - 100) l);
                    }

                .black-white1 {
                    background-color: var(--color-black-white);
                }
                    .black-white2 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 5));
                    }
                    .black-white3 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 10));
                    }
                    .black-white4 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 25));
                    }
                    .black-white5 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 40));
                    }
                    .black-white6 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 55));
                    }
                    .black-white7 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 70));
                    }
                    .black-white8 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 85));
                    }
                    .black-white9 {
                        background-color: hsl(from var(--color-black-white) h s calc(l - 100));
                    }

                #footer-grid {
                    display: flex;
                    height: 64px;
                    width: 640px;
                    gap: 105px;
                    padding-left: 10px;
                    align-items: center;
                    background-color: #FAFAFA;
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
                }

                #btn-save {
                    display: flex;
                    width: 128px;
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
                    border: var(--color-toggle-on);
                }

                .toggle:checked + .toggle-label::before {
                    transform: translateX(19px);
                    background-color: white;
                }
            </style>

            <main>
                <article id="colourpicker-grid">
                    <section class="colours-grid red">
                        <div class="monochromatic red1"></div>
                        <div class="monochromatic red2"></div>
                        <div class="monochromatic red3"></div>
                        <div class="monochromatic red4"></div>
                        <div class="monochromatic red5"></div>
                        <div class="monochromatic red6"></div>
                        <div class="monochromatic red7"></div>
                        <div class="monochromatic red8"></div>
                        <div class="monochromatic red9"></div>
                    </section>
                    <section class="colours-grid orange">
                        <div class="monochromatic orange1"></div>
                        <div class="monochromatic orange2"></div>
                        <div class="monochromatic orange3"></div>
                        <div class="monochromatic orange4"></div>
                        <div class="monochromatic orange5"></div>
                        <div class="monochromatic orange6"></div>
                        <div class="monochromatic orange7"></div>
                        <div class="monochromatic orange8"></div>
                        <div class="monochromatic orange9"></div>
                    </section>
                    <section class="colours-grid yellow">
                        <div class="monochromatic yellow1"></div>
                        <div class="monochromatic yellow2"></div>
                        <div class="monochromatic yellow3"></div>
                        <div class="monochromatic yellow4"></div>
                        <div class="monochromatic yellow5"></div>
                        <div class="monochromatic yellow6"></div>
                        <div class="monochromatic yellow7"></div>
                        <div class="monochromatic yellow8"></div>
                        <div class="monochromatic yellow9"></div>
                    </section>
                    <section class="colours-grid green">
                        <div class="monochromatic green1"></div>
                        <div class="monochromatic green2"></div>
                        <div class="monochromatic green3"></div>
                        <div class="monochromatic green4"></div>
                        <div class="monochromatic green5"></div>
                        <div class="monochromatic green6"></div>
                        <div class="monochromatic green7"></div>
                        <div class="monochromatic green8"></div>
                        <div class="monochromatic green9"></div>
                    </section>
                    <section class="colours-grid cyan">
                        <div class="monochromatic cyan1"></div>
                        <div class="monochromatic cyan2"></div>
                        <div class="monochromatic cyan3"></div>
                        <div class="monochromatic cyan4"></div>
                        <div class="monochromatic cyan5"></div>
                        <div class="monochromatic cyan6"></div>
                        <div class="monochromatic cyan7"></div>
                        <div class="monochromatic cyan8"></div>
                        <div class="monochromatic cyan9"></div>
                    </section>
                    <section class="colours-grid light-blue">
                        <div class="monochromatic light-blue1"></div>
                        <div class="monochromatic light-blue2"></div>
                        <div class="monochromatic light-blue3"></div>
                        <div class="monochromatic light-blue4"></div>
                        <div class="monochromatic light-blue5"></div>
                        <div class="monochromatic light-blue6"></div>
                        <div class="monochromatic light-blue7"></div>
                        <div class="monochromatic light-blue8"></div>
                        <div class="monochromatic light-blue9"></div>
                    </section>
                    <section class="colours-grid blue">
                        <div class="monochromatic blue1"></div>
                        <div class="monochromatic blue2"></div>
                        <div class="monochromatic blue3"></div>
                        <div class="monochromatic blue4"></div>
                        <div class="monochromatic blue5"></div>
                        <div class="monochromatic blue6"></div>
                        <div class="monochromatic blue7"></div>
                        <div class="monochromatic blue8"></div>
                        <div class="monochromatic blue9"></div>
                    </section>
                    <section class="colours-grid purple">
                        <div class="monochromatic purple1"></div>
                        <div class="monochromatic purple2"></div>
                        <div class="monochromatic purple3"></div>
                        <div class="monochromatic purple4"></div>
                        <div class="monochromatic purple5"></div>
                        <div class="monochromatic purple6"></div>
                        <div class="monochromatic purple7"></div>
                        <div class="monochromatic purple8"></div>
                        <div class="monochromatic purple9"></div>
                    </section>
                    <section class="colours-grid pink">
                        <div class="monochromatic pink1"></div>
                        <div class="monochromatic pink2"></div>
                        <div class="monochromatic pink3"></div>
                        <div class="monochromatic pink4"></div>
                        <div class="monochromatic pink5"></div>
                        <div class="monochromatic pink6"></div>
                        <div class="monochromatic pink7"></div>
                        <div class="monochromatic pink8"></div>
                        <div class="monochromatic pink9"></div>
                    </section>
                    <section class="colours-grid black-white">
                        <div class="monochromatic black-white1"></div>
                        <div class="monochromatic black-white2"></div>
                        <div class="monochromatic black-white3"></div>
                        <div class="monochromatic black-white4"></div>
                        <div class="monochromatic black-white5"></div>
                        <div class="monochromatic black-white6"></div>
                        <div class="monochromatic black-white7"></div>
                        <div class="monochromatic black-white8"></div>
                        <div class="monochromatic black-white9"></div>
                    </section>
                </article>

                <footer id="footer-grid">
                    <div id="RGB-flex">
                        <div id="RGB">
                            <p>R: </p>
                            <p>G: </p>
                            <p>B: </p>
                        </div>
                        <p>#</p>
                    </div>

                    <button type="button" id="btn-save"><i class="fa fa-regular fa-floppy-disk"></i>Salvar</button>

                    <div>
                        <input type="checkbox" id="toggle" class="toggle">
                        <label for="toggle" class="toggle-label"></label>
                    </div>
                </footer>
            </main>
        `;
    }
};

customElements.define('cptColourPicker', cptColourPicker);