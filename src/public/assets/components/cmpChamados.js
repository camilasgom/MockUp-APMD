class CmpChamados extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.tela = 'inicial';
    this.chamados = [];
    this.anexos = [];
    this.filtros = { status: '', data: '', assunto: '' };
    this.ordemAsc = false;
  }

  connectedCallback() {
    if (this._montado) return;
    this._montado = true;
    this.render();
  }

  get config() {
    return {
      titulo: this.getAttribute('titulo-app') || 'Título Aplicativo',
      corBase: this.getAttribute('cor-base') || '#ADD8E6',
      corBaseEscura: this.getAttribute('cor-base-escura') || '#4A6B75',
      corFonte: this.getAttribute('cor-fonte') || '#FFFFFF',
      fundo: this.getAttribute('fundo') || '#FFFFFF',
      fonte: this.getAttribute('fonte') || 'Segoe UI, Arial, sans-serif',
      minimoAssunto: Math.min(Number(this.getAttribute('minimo-assunto') || 25), 75),
      minimoDescricao: Math.min(Number(this.getAttribute('minimo-descricao') || 100), 150)
    };
  }

  render() {
    const c = this.config;

    this.shadowRoot.innerHTML = `
      <head><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"></head>

      <style>
        :host { 
          display:block; 
          font-family:${c.fonte}; 
          color:#111;
        }

        * {
          box-sizing:border-box;
        }

        button, input, textarea, select {
          font:inherit;
        }
        
        button {
          cursor:pointer;
        }
        
        .stage {
          width:100%;
          min-height:200px;
          display:flex;
          justify-content:center;
          align-items:center;
        }
        
        .panel {
          position:relative;
          width:min(465px, calc(100vw - 24px));
          height:200px;
          background:${c.fundo};
          border-radius:15px;
          overflow:visible;
        }
        
        .topbar {
          height:30px;
          background:${c.corBaseEscura};
          color:${c.corFonte};
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:15px;
          font-weight:600;
          border-radius:15px 15px 0 0;
        }
        
        .close {
          position:absolute; 
          z-index:3; 
          right:5px; 
          top:0; 
          width:30px; 
          height:30px; 
          border:0; 
          background:transparent; 
          color:${c.corFonte}; 
          font-size:13px; 
          line-height:1;
        }
        
        .home-actions {
          height:170px; 
          display:flex; 
          flex-direction:column; 
          align-items:center; 
          justify-content:center; 
          gap:22px;
        }
        
        .home-btn {
          width:208px; 
          height:30px; 
          border:0; 
          border-radius:5px; 
          background:#4A6B75; 
          color:white; 
          font-size:11px; 
          display:flex; 
          align-items:center; 
          justify-content:center; 
          gap:8px;
        }
        
        .home-btn:hover, .send:hover {
          filter:brightness(.94);
        }
        
        .large-stage {
          min-height:561px;
        }
        
        .large-panel {
          width:min(450px, calc(100vw - 24px));
          height:561px;
          position:relative;
          background:${c.fundo};
          border:1px solid #E7EAEB;
          border-radius:17px;
          padding:0;
          box-shadow:0 1px 2px #00000008;
        }
        
        .tab-title {
          position:absolute;
          z-index:2;
          left:16px;
          top:-13px;
          width:163px;
          height:26px;
          background:${c.corBase};
          color:white;
          border-radius:3px;
          display:flex;
          justify-content:center;
          align-items:center;
          font-size:14px;
          font-weight:400;
        }
        
        .large-close {
          color:#555;
          font-size: 12px;
        }
        
        .form-content {
          position:absolute;
          inset:0;
        }
        
        .field {
          width:100%;
          border:1px solid ${c.corBase};
          border-radius:5px;
          color:#222;
          background:#fff;
          font-size:13px;
          padding:0 21px;
          outline:none;
        }
        
        .field:focus {
          box-shadow:0 0 0 1px ${c.corBase}55;
        }
        
        input.field {
          position:absolute;
          left:21px;
          top:51px;
          width:407px;
          height:28px;
          padding:0 15px;
        }
        
        textarea.field {
          position:absolute;
          left:21px;
          top:99px;
          width:407px;
          height:192px;
          resize:none;
          padding:12px 15px;
          margin:0;
        }
        
        .attach-box {
          position:absolute;
          left:21px;
          top:311px;
          width:407px;
          height:191px;
          border:1px solid ${c.corBase};
          border-radius:5px;
          padding:14px 8px;
          font-size:12px;
          overflow:auto;
        }
        
        .attach-empty {
          margin-bottom:20px;
          font-size:12px;
          color:black:
        }
        
        .attach-trigger {
          border:0;
          background:transparent;
          padding:0;
          font-size:12px;
          color:#111;
          display:flex;
          gap:5px;
          align-items:center;
        }
        
        .attach-trigger span {
          font-size:13px;
          line-height:16px;
        }
        
        .file-list {
          font-size:12px;
          margin:8px 0;
          padding-left:18px;
          list-style:none;
        }

        .file-list li {
          display:flex;
          align-items:center;
          gap:7px;
          margin-bottom:8px;
          color:#444;
          overflow-wrap:anywhere;
        }

        .file-list li i {
          color:#4A6B75;
          font-size:13px;
          flex-shrink:0;
        }
        
        .form-actions {
          position:absolute;
          bottom:10px;
          left:20px;
          right:20px;
          display:flex;
          justify-content:space-between;
        }
        
        .action-btn {
          height:29px;
          width:95px;
          border-radius:3px;
          border:1px solid ${c.corBase};
          background:white;
          color:#222;
          font-size:11px;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:7px;
        }
        
        .send {
          background:#4A6B75;
          border-color:#4A6B75;
          color:white;
          width:96px;
        }
        
        .action-btn .ico {
          font-size:13px;
          color:#777;
        }
        
        .send .ico {
          font-size:13px;
          color:white;
        }
        
        .list-content {
          position:absolute;
          inset:0;
        }
        
        .filters {
          position:absolute;
          top:45px;
          left:23px;
          right:29px;
          display:grid;
          grid-template-columns:191px 191px;
          gap:11px 16px;
        }
        
        .filters select {
          height:26px;
          min-width:0;
          border:0;
          border-radius:3px;
          background:#EAF5F8;
          color:#777;
          padding:0 12px;
          font-size:9px;
        }
        
        .filter-bottom {
          grid-column:1 / -1;
          display:grid;
          grid-template-columns:306px 75px;
          gap:16px;
        }
        
        .filter-bottom select {
          width:100%;
        }
        
        .clear {
          height:25px;
          border:1px solid #ccc;
          background:white;
          border-radius:3px;
          font-size:11px;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:7px;
        }
        
        .list-meta {
          position:absolute;
          top:152px;
          left:4px;
          right:20px;
          height:20px;
          display:flex;
          align-items:center;
        }
        
        .rule {
          height:2px;
          background:${c.corBase};
        }

        .rule1 {
          width: 293px;
        }
        
        .rule2 {
          width: 11px;
        }

        .sort {
          border:0;
          background:white;
          color:#6B8790;
          font-size:13px;
          padding:0 5px;
          rotate: 90deg;
        }
        
        .total {
          width:125px;
          text-align:center;
          color:#6B8790;
          font-size:10px;
        }
        
        .request-label {
          position:absolute;
          top:180px;
          right:43px;
          font-size:10px;
        }
        
        .tickets {
          position:absolute;
          top:198px;
          left:15px;
          right:23px;
          max-height:290px;
          overflow:auto;
        }
        
        .ticket {
          min-height:46px;
          border-bottom:2px solid ${c.corBase};
          display:grid;
          grid-template-columns:32px 1fr 32px 95px;
          align-items:center;
          gap:8px;
          font-size:10px;
        }
        
        .avatar {
          width:28px;
          height:28px;
          border-radius:50%;
          color:#d5d5d5;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:25px;
        }
        
        .ticket-chat {
          border:0;
          background:transparent;
          color:${c.corBase};
          font-size:11px;
        }
        
        .ticket-status {
          height:19px;
          border:1.5px solid #111;
          border-radius:3px;
          background:white;
        }
        
        .ticket-empty {
          color:#777;
          font-size:13px;
          padding:18px 8px;
        }
        
        .notice {
          position:fixed;
          z-index:10;
          left:50%;
          bottom:18px;
          transform:translateX(-50%);
          background:#333;
          color:white;
          padding:10px 16px;
          border-radius:5px;
          font-size:13px;
          box-shadow:0 2px 8px #0003;
          max-width:calc(100vw - 30px);
        }

        @media (max-width:480px) {
          .tab-title { width:190px; font-size:17px; }
          .form-content { inset-left:18px; inset-right:18px; }
          .filters { padding:0 14px; gap:12px; }
          .filter-bottom { grid-template-columns:1fr 90px; gap:10px; }
          .total { width:125px; }
          .tickets { left:10px; right:10px; }
          .ticket { grid-template-columns:36px 1fr 30px 70px; gap:4px; font-size:12px; }
          .ticket-status { height:26px; }
        }
      </style>

      <div class="stage" id="stage"></div>
      <input id="filePicker" type="file" multiple hidden>
      <div id="notice" aria-live="polite"></div>
    `;

    this.shadowRoot.querySelector('#filePicker').addEventListener('change', e => {

      // Capturar os arquivos selecionados
      const novosArquivos = Array.from(e.target.files || []);

      // Adicionar à lista existente
      this.anexos.push(...novosArquivos);

      // Atualizar somente a área de anexos
      this.atualizarAnexos();

      // Permitir selecionar novamente o mesmo arquivo
      e.target.value = '';
    });

    this.renderScreen();
  }

  renderScreen() {
    const stage = this.shadowRoot.querySelector('#stage');

    if (this.tela === 'inicial') this.renderHome(stage);
    if (this.tela === 'novo') this.renderForm(stage);
    if (this.tela === 'lista') this.renderList(stage);
  }

  renderHome(stage) {
    stage.className = 'stage';

    stage.innerHTML = `
      <section class="panel" aria-label="Chamados ${this.escape(this.config.titulo)}">
        <header class="topbar">
          Chamados ${this.escape(this.config.titulo)}
        </header>

        <button class="close" aria-label="Fechar" title="Fechar"><i class="fa-regular fa-circle-xmark"></i></button>

        <div class="home-actions">
          <button class="home-btn" data-action="novo">
            <span><i class="fa-solid fa-plus"></i></span> Novo Chamado
          </button>

          <button class="home-btn" data-action="lista">
            <span><i class="fa-solid fa-list-ul"></i></span> Acessar Chamados
          </button>
        </div>
      </section>`;
      
    stage.querySelector('[data-action="novo"]').addEventListener('click', () => { 
      this.anexos = []; this.tela = 'novo'; this.renderScreen(); });

    stage.querySelector('[data-action="lista"]').addEventListener('click', () => { 
      this.tela = 'lista'; this.renderScreen(); });

    stage.querySelector('.close').addEventListener('click', () => 
      this.dispatchEvent(new CustomEvent('cmp-fechar', { bubbles: true, composed: true })));
  }

  renderForm(stage) {
    stage.className = 'stage large-stage';

    stage.innerHTML = `
      <section class="large-panel" aria-label="Novo Chamado">
        <div class="tab-title">
          Novo Chamado
        </div>

        <button class="close large-close" aria-label="Fechar" title="Fechar"><i class="fa-regular fa-circle-xmark"></i></button>

        <div class="form-content">
          <input class="field" id="assunto" maxlength="75" 
            placeholder="Insira o assunto do chamado" aria-label="Assunto">

          <textarea class="field" id="descricao" maxlength="1000" 
            placeholder="Insira a descrição do chamado" aria-label="Descrição">
          </textarea>

          <div class="attach-box">
            <div class="attach-empty" id="anexosStatus">
              ${this.anexos.length
                ? `${this.anexos.length} arquivo(s) anexado(s):`
                : 'Não há nada em anexo.'}
            </div>

            <ul class="file-list" id="anexosLista">
              ${this.anexos.map((f, index) => `
                <li>
                  <i class="fa-regular fa-file"></i>
                  ${this.escape(f.name)}
                </li>
              `).join('')}
            </ul>
            
            <button class="attach-trigger" type="button">
              <span>
                <i class="fa-solid fa-paperclip"></i>
              </span>
              Anexar arquivo
            </button>
          </div>
        </div>

        <div class="form-actions">
          <button class="action-btn" data-action="reset">
            <span class="ico"><i class="fa-solid fa-eraser"></i></span> Redefinir
          </button>

          <button class="action-btn send" data-action="send">
            <span class="ico"><i class="fa-regular fa-paper-plane"></i></span> Enviar
          </button>
        </div>
      </section>`;

    stage.querySelector('.close').addEventListener('click', () => { 
      this.tela = 'inicial'; this.renderScreen(); });

    stage.querySelector('.attach-trigger').addEventListener('click', () => 
      this.shadowRoot.querySelector('#filePicker').click()
    );

    stage.querySelector('[data-action="reset"]').addEventListener('click', () => {
      stage.querySelector('#assunto').value = '';
      stage.querySelector('#descricao').value = '';
      this.anexos = [];
      this.shadowRoot.querySelector('#filePicker').value = '';

      this.renderForm(stage);
      this.notify('Campos do formulário redefinidos.');
    });

    stage.querySelector('[data-action="send"]').addEventListener('click', () => this.enviar(stage));
  }

  atualizarAnexos() {

    const status = this.shadowRoot.querySelector('#anexosStatus');
    const lista = this.shadowRoot.querySelector('#anexosLista');

    if (!status || !lista) return;

    // Atualizar quantidade de arquivos
    status.textContent = this.anexos.length
      ? `${this.anexos.length} arquivo(s) anexado(s):`
      : 'Não há nada em anexo.';

    // Atualizar nomes dos arquivos
    lista.innerHTML = this.anexos.map((arquivo, index) => `
      <li>
        <i class="fa-regular fa-file"></i>
        ${this.escape(arquivo.name)}
      </li>
    `).join('');

  }

  enviar(stage) {
    const assunto = stage.querySelector('#assunto').value.trim();
    const descricao = stage.querySelector('#descricao').value.trim();

    const minA = this.config.minimoAssunto;
    const minD = this.config.minimoDescricao;

    // Validar assunto
    if (assunto.length < minA) {
      this.notify(
        `O Assunto deve conter entre ${minA} e 75 caracteres! Quantidade atual: ${assunto.length}.`
      );
      return;
    }

    // Validar descrição
    if (descricao.length < minD) {
      this.notify(
        `A Descrição deve conter entre ${minD} e 1000 caracteres! Quantidade atual: ${descricao.length}.`
      );
      return;
    }

    // Verificar chamados semelhantes
    const palavras = assunto.toLocaleLowerCase().split(/\s+/).filter(Boolean);

    const duplicado = this.chamados.find(item => {
      const iguais = palavras.filter(p =>
        item.assunto.toLocaleLowerCase().includes(p)
      ).length;

      return palavras.length && (iguais / palavras.length) > 0.7;
    });

    if (duplicado && !confirm(
      `Assunto do chamado encontrado: ${duplicado.assunto}\nHá um chamado com assunto semelhante. Deseja criar outro mesmo assim?`
    )) {
      return;
    }

    // Confirmar envio
    const mensagem = this.anexos.length
      ? `Tem certeza que deseja enviar o chamado de assunto '${assunto}'?`
      : `Tem certeza que deseja enviar o chamado de assunto '${assunto}' sem nenhum anexo?\nPrints relacionados ajudam na resolução.`;

    if (!confirm(mensagem)) {
      return;
    }

    // Criar chamado
    const novoChamado = {
      id: globalThis.crypto?.randomUUID?.() || String(Date.now()),
      assunto,
      descricao,
      status: 'Em Andamento',
      solicitante: this.getAttribute('nome-usuario') || 'Nome Completo',
      resolutor: 'Resolutor não definido',
      dataSolicitacao: new Date(),
      anexos: [...this.anexos]
    };

    this.chamados.unshift(novoChamado);

    this.anexos = [];
    this.tela = 'lista';

    this.renderScreen();

    this.notify(
      'Chamado criado com sucesso! Você pode conferir o status na área de Acessar Chamados.'
    );

    this.dispatchEvent(new CustomEvent('cmp-chamado-criado', {
      detail: novoChamado,
      bubbles: true,
      composed: true
    }));
  }

  renderList(stage) {
    stage.className = 'stage large-stage';

    const datas = [...new Set(this.chamados.map(x => this.formatDate(x.dataSolicitacao)))];
    const status = [...new Set(this.chamados.map(x => x.status))];
    const assuntos = [...new Set(this.chamados.map(x => x.assunto))];

    let lista = this.chamados.filter(x => 
      (!this.filtros.status || x.status === this.filtros.status) 
      && 
      (!this.filtros.data || this.formatDate(x.dataSolicitacao) === this.filtros.data) 
      && 
      (!this.filtros.assunto || x.assunto === this.filtros.assunto)
    );

    lista.sort(
      (a, b) => this.ordemAsc ? a.dataSolicitacao - b.dataSolicitacao : b.dataSolicitacao - a.dataSolicitacao
    );

    stage.innerHTML = `
      <section class="large-panel" aria-label="Todos Chamados">
        <div class="tab-title">Todos Chamados</div>

        <button class="close large-close" aria-label="Fechar" title="Fechar"><i class="fa-regular fa-circle-xmark"></i></button>

        <div class="list-content">
          <div class="filters">

            <select id="fStatus" aria-label="Selecionar Status">
              <option value="">Selecionar Status</option>${status.map(x => `<option>${this.escape(x)}</option>`).join('')}
            </select>

            <select id="fData" aria-label="Selecionar Data Solicitação">
              <option value="">Selecionar Data Solicitação</option>${datas.map(x => `<option>${this.escape(x)}</option>`).join('')}
            </select>

            <div class="filter-bottom">
              <select id="fAssunto" aria-label="Selecionar Assunto">
                <option value="">Selecionar Assunto</option>${assuntos.map(x => `<option>${this.escape(x)}</option>`).join('')}
              </select>

              <button class="clear">
                <span><i class="fa-solid fa-eraser"></i></span> Limpar
              </button>
            </div>
          </div>

          <div class="list-meta">
            <div class="rule rule1"></div>

            <button class="sort" title="Inverter ordenação">
              <i class="fa-solid fa-arrow-right-arrow-left"></i>
            </button>

            <div class="rule rule2"></div>
            
            <div class="total">
              Total: ${lista.length}
            </div>
          </div>

          <div class="request-label">Solicitação:</div>

          <div class="tickets">
            ${lista.length ? lista.map(item => `
              <article class="ticket" data-id="${this.escape(item.id)}">
                <div class="avatar">
                  <i class="fa-solid fa-image"></i>
                </div>
                
                <div>
                  ${this.escape(item.resolutor || 'Resolutor não definido')}
                  <div style="font-size:11px;color:#777;margin-top:3px">${this.escape(item.assunto)}</div>
                </div>

                <button class="ticket-chat" title="Informações do chamado">
                  <i class="fa-solid fa-comment"></i>
                </button>

                <button class="ticket-status" title="${this.escape(item.status)}"></button>

              </article>`).join('') : `
                <article class="ticket">
                  <div class="avatar">
                    <i class="fa-solid fa-image"></i>
                  </div>

                  <div>
                    Resolutor não definido
                  </div>
                  
                  <button class="ticket-chat" title="Chat">
                    <i class="fa-solid fa-comment"></i>
                  </button>
                  
                  <button class="ticket-status" aria-label="Sem status"></button>
                </article>
              `}
          </div>
        </div>
      </section>`;

    stage.querySelector('.close').addEventListener('click', () => { 
      this.tela = 'inicial'; this.renderScreen(); });
    
    stage.querySelector('#fStatus').value = this.filtros.status;
    
    stage.querySelector('#fData').value = this.filtros.data;
    
    stage.querySelector('#fAssunto').value = this.filtros.assunto;
    
    ['fStatus', 'fData', 'fAssunto'].forEach((id, i) => stage.querySelector(`#${id}`).addEventListener('change', e => {
      this.filtros[['status', 'data', 'assunto'][i]] = e.target.value;
      this.renderList(stage);
    }));
    
    stage.querySelector('.clear').addEventListener('click', () => { 
      this.filtros = { status: '', data: '', assunto: '' }; this.renderList(stage); 
    });
    
    stage.querySelector('.sort').addEventListener('click', () => { 
      this.ordemAsc = !this.ordemAsc; this.renderList(stage); 
    });
    
    stage.querySelectorAll('.ticket[data-id]').forEach(el => el.addEventListener('click', () => {
      const item = this.chamados.find(x => x.id === el.dataset.id);
      
      if (item) this.notify(`${item.assunto} — ${item.status}\nSolicitação: ${this.formatDate(item.dataSolicitacao)}\n${item.descricao}`);
    }));
  }

  formatDate(date) {
    return new Intl.DateTimeFormat('pt-BR').format(new Date(date));
  }

  escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  notify(message) {
    const area = this.shadowRoot.querySelector('#notice');

    if (!area) return;
    
    area.innerHTML = `<div class="notice">${this.escape(message)}</div>`;
    
    clearTimeout(this._noticeTimer);
    
    this._noticeTimer = setTimeout(() => { area.innerHTML = ''; }, 3200);
  }
}

if (!customElements.get('cmp-chamados')) {
  customElements.define('cmp-chamados', CmpChamados);
}
