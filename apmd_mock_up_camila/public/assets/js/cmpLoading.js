class CmpLoading extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.config = {
      colorPrimary: "#800080",
      blurRadius: 20,
      loadingText: "Carregando..."
    };
  }

  connectedCallback() {
    this.config.colorPrimary =
      this.getAttribute("color-primary") || "#800080";

    this.config.blurRadius =
      Number(this.getAttribute("blur-radius") || 20);

    this.config.loadingText =
      this.getAttribute("loading-text") || "Carregando...";

    this.render();
  }

  getTheme() {
    const month = new Date().getMonth() + 1;

    const themes = {
      1: {
        title: "Festividades de Ano Novo e Verão",
        images: ["img_01.gif"]
      },
      2: {
        title: "Carnaval e Festividades de Fevereiro",
        images: ["img_02.gif"]
      },
      3: {
        title: "Outono e Celebrações de Março",
        images: ["img_03.gif"]
      },
      4: {
        title: "Páscoa e Feriados de Abril",
        images: ["img_04.gif"]
      },
      5: {
        title: "Mês das Mães e do Trabalhador",
        images: ["img_05.gif"]
      },
      6: {
        title: "Festas Juninas e São João",
        images: ["img_06.gif"]
      },
      7: {
        title: "Férias Escolares e Inverno",
        images: ["img_07.gif"]
      },
      8: {
        title: "Mês dos Pais e Folclore",
        images: ["img_08.gif"]
      },
      9: {
        title: "Semana da Pátria e Primavera",
        images: ["img_09.gif"]
      },
      10: {
        title: "Mês das Crianças e Padroeira do Brasil",
        images: ["img_10.gif"]
      },
      11: {
        title: "O natal está chegando...",
        images: ["img_11.gif"]
      },
      12: {
        title: "Festas de Fim de Ano e Natal",
        images: ["img_12.gif"]
      }
    };

    return themes[month];
  }

  render() {
    const theme = this.getTheme();

    const randomImage =
      theme.images[Math.floor(Math.random() * theme.images.length)];

    const imagePath = `/apmd_mock_up_camila/public/assets/img/cmpLoading/${randomImage}`;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          height: 100%;
          font-family: "Open Sans", Arial, sans-serif;
        }

        .loading {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 450px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background:
            linear-gradient(135deg, #eee6f5, #ddd2eb);
        }

        .blur {
          position: absolute;
          inset: 0;
          background: ${this.config.colorPrimary}22;
          backdrop-filter: blur(${this.config.blurRadius}px);
          -webkit-backdrop-filter: blur(${this.config.blurRadius}px);
        }

        .content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .image-container {
          width: 250px;
          height: 250px;
          overflow: hidden;
          border-radius: 15px;
          box-shadow: 0 5px 20px #00000025;
          background: white;
        }

        .image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .subtitle {
          color: #4f5a5e;
          font-size: 11px;
          text-align: center;
        }

        .loading-text {
  position: relative;
  width: 307px;
  height: 35px;
  text-align: center;
  font-size: 25px;
  font-weight: 600;
  color: #000;
}

.loading-text span {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  opacity: 0;
  animation: messages 4.5s infinite;
}

.loading-text span:nth-child(1) {
  animation-delay: 0s;
}

.loading-text span:nth-child(2) {
  animation-delay: 1.5s;
}

.loading-text span:nth-child(3) {
  animation-delay: 3s;
}

@keyframes messages {
  0%, 25% {
    opacity: 1;
  }

  33.33%, 100% {
    opacity: 0;
  }
}

        .loading-text span:nth-child(1) {
          animation-delay: 0s;
        }

        .loading-text span:nth-child(2) {
          animation-delay: 1.5s;
        }

        .loading-text span:nth-child(3) {
          animation-delay: 3s;
        }

        @keyframes messages {
          0%, 5%, 30% { opacity: 1; }
          35%, 100% { opacity: 0; }
        }

        .progress {
          width: 300px;
          height: 4px;
          border-radius: 10px;
          background: #e7e9ec;
          overflow: hidden;
        }

        .progress-bar {
          width: 60px;
          height: 100%;
          background: ${this.config.colorPrimary};
          border-radius: 10px;
          animation: progress 1.5s infinite;
        }

        @keyframes progress {
          0% { transform: translateX(0); width: 60px; }
          25% { transform: translateX(90px); width: 120px; }
          50% { transform: translateX(240px); width: 60px; }
          75% { transform: translateX(90px); width: 120px; }
          100% { transform: translateX(0); width: 60px; }
        }
      </style>

      <div class="loading">
        <div class="blur"></div>

        <div class="content">

          <div class="image-container">
            <img
              src="${imagePath}"
              alt="${theme.title}"
              onerror="this.style.display='none'"
            >
          </div>

          <div class="subtitle">
            Isso pode levar alguns segundos
          </div>

          <div class="loading-text">
            <span>${this.config.loadingText}</span>
            <span>Só um instante...</span>
            <span>Quase lá...</span>
          </div>

          <div class="progress">
            <div class="progress-bar"></div>
          </div>

        </div>
      </div>
    `;
  }
}

customElements.define("cmp-loading", CmpLoading);
