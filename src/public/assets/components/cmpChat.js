class CmpChat extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.comments = [];
        this.editingId = null;
        this.nextId = 1;

        this.user = {
            name: "Usuário de demonstração",
            profile: "Dev",
            email: "demo@example.com"
        };
    }

    connectedCallback() {
        this.primary =
            this.getAttribute("primary") || "#9470D8";

        this.title =
            this.getAttribute("title") || "de um Processo X";

        this.radius =
            this.getAttribute("radius") || 15;

        this.render();
        this.bindEvents();
    }

    getDate() {
        return new Date().toLocaleString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    sanitizeHTML(html) {
        const doc = new DOMParser().parseFromString(
            html,
            "text/html"
        );

        const allowed = [
            "B", "STRONG", "I", "EM", "U",
            "P", "BR", "UL", "OL", "LI", "A"
        ];

        const clean = node => {
            if (node.nodeType === Node.TEXT_NODE) {
                return document.createTextNode(node.textContent);
            }

            if (node.nodeType !== Node.ELEMENT_NODE) {
                return document.createDocumentFragment();
            }

            const tag = node.tagName;

            if (!allowed.includes(tag)) {
                const fragment = document.createDocumentFragment();

                [...node.childNodes].forEach(child => {
                    fragment.appendChild(clean(child));
                });

                return fragment;
            }

            const element = document.createElement(tag.toLowerCase());

            if (tag === "A") {
                const href = node.getAttribute("href") || "";

                if (/^https?:\/\//i.test(href)) {
                    element.setAttribute("href", href);
                    element.setAttribute("target", "_blank");
                    element.setAttribute("rel", "noopener noreferrer");
                }
            }

            [...node.childNodes].forEach(child => {
                element.appendChild(clean(child));
            });

            return element;
        };

        const result = document.createDocumentFragment();

        [...doc.body.childNodes].forEach(node => {
            result.appendChild(clean(node));
        });

        const container = document.createElement("div");
        container.appendChild(result);

        return container.innerHTML;
    }

    render() {
        this.shadowRoot.innerHTML = `
        <head><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"></head>
        <style>
            :host {
                display: block;
                width: 100%;
                height: 100%;
                min-height: 576px;
                font-family: "Segoe UI", Arial, sans-serif;
                color: #222;
            }

            * {
            box-sizing: border-box;
            }

            .chat {
                width: 100%;
                height: 100%;
                min-height: 576px;
                display: flex;
                flex-direction: column;
                background: #fff;
                border-radius: ${this.radius}px;
                overflow: hidden;
                box-shadow: 0 3px 15px #00000015;
            }

            .header {
                height: 30px;
                min-height: 30px;
                background: ${this.primary};
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                font-size: 14px;
            }

            .close {
                position: absolute;
                right: 7px;
                top: 5px;
                width: 20px;
                height: 20px;
                border: 1px solid white;
                border-radius: 50%;
                color: white;
                background: transparent;
                cursor: pointer;
                display: grid;
                place-items: center;
                font-size: 14px;
                padding: 0;
            }

            .messages {
                flex: 1;
                min-height: 150px;
                overflow-y: auto;
                padding: 12px;
                display: flex;
                flex-direction: column;
                gap: 15px;
                position: relative;
            }

            .empty {
                position: absolute;
                inset: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 15px;
            }

            .message {
                display: flex;
                gap: 9px;
                align-items: flex-start;
                width: 100%;
            }

            .message.mine {
                flex-direction: row-reverse;
            }

            .avatar {
                width: 47px;
                height: 47px;
                min-width: 47px;
                border-radius: 50%;
                background: #f0f1f2;
                display: grid;
                place-items: center;
                color: #62676a;
                font-size: 21px;
                font-weight: 600;
            }

            .message-content {
                max-width: 80%;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 3px;
            }

            .message.mine .message-content {
                align-items: flex-end;
            }

            .meta {
                font-size: 11px;
                color: #555;
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
            }

            .bubble {
                padding: 9px;
                border-radius: 10px;
                background: #e5d9f6;
                font-size: 13px;
                overflow-wrap: anywhere;
                line-height: 1.5;
            }

            .message:not(.mine) .bubble {
                background: #e5e5e5;
            }

            .bubble p {
                margin: 0 0 5px;
            }

            .bubble p:last-child {
                margin-bottom: 0;
            }

            .actions {
                display: flex;
                gap: 5px;
            }

            .actions button {
                border: none;
                background: transparent;
                color: #555;
                font-size: 11px;
                cursor: pointer;
                padding: 3px;
            }

            .actions button:hover {
                color: ${this.primary};
            }

            .composer {
                height: 170px;
                min-height: 170px;
                background: #cbb9ed;
                padding: 10px 15px;
                display: flex;
                gap: 14px;
                align-items: center;
            }

            .editor {
                flex: 1;
                height: 150px;
                min-width: 0;
                border-radius: 9px;
                overflow: hidden;
                background: white;
                display: flex;
                flex-direction: column;
            }

            .toolbar {
                height: 39px;
                min-height: 39px;
                display: flex;
                align-items: center;
                gap: 2px;
                padding: 3px 9px;
                border-bottom: 4px solid #ddd;
                overflow-x: auto;
            }

            .toolbar button,
            .toolbar select {
                height: 29px;
                min-width: 28px;
                padding: 3px 6px;
                border: none;
                border-radius: 3px;
                background: white;
                color: #333;
                cursor: pointer;
                font-family: inherit;
                font-size: 13px;
            }

            .toolbar button:hover,
            .toolbar button.active {
                background: #eee;
            }

            .toolbar select {
                min-width: 100px;
            }

            #removeLink {
                color: #C4C4C4;
            }

            .separator {
                width: 1px;
                height: 29px;
                background: #777;
                margin: 0 5px;
                flex-shrink: 0;
            }

            .writing-area {
                flex: 1;
                min-height: 0;
                padding: 12px 18px;
                font-size: 12px;
                outline: none;
                overflow-y: auto;
                color: #222;
                line-height: 1.5;
                text-align: left;
            }

            .writing-area p {
                text-align: inherit;
            }

            .writing-area:empty::before {
                content: "Insira seu comentário aqui.";
                color: #777;
                pointer-events: none;
            }

            .send {
                width: 40px;
                height: 40px;
                min-width: 40px;
                border: none;
                border-radius: 9px;
                background: ${this.primary};
                color: white;
                cursor: pointer;
                display: grid;
                place-items: center;
            }

            .send:hover {
                filter: brightness(.92);
            }

            .send svg {
                width: 23px;
                height: 23px;
            }

            .editing-notice {
                background: #f4effb;
                color: #5e4384;
                font-size: 11px;
                text-align: center;
                padding: 5px;
            }

            @media(max-width: 500px) {
                .composer {
                    padding: 8px;
                    gap: 7px;
                }

                .toolbar {
                    gap: 0;
                    padding: 3px;
                }

                .toolbar button {
                    min-width: 25px;
                    padding: 2px;
                }

                .toolbar select {
                    min-width: 100px;
                    cursor: pointer;
                    appearance: auto;
                    -webkit-appearance: menulist;
                    pointer-events: auto;
                    user-select: auto;
                }

                .message-content {
                    max-width: 85%;
                }
            }
        </style>

        <section class="chat">

            <header class="header">
            <span>Chat ${this.escapeHTML(this.title)}</span>

            <button class="close" title="Fechar chat"
                aria-label="Fechar chat">×</button>
            </header>

            <main class="messages">
            ${this.renderMessages()}
            </main>

            <footer class="composer">

                <div class="editor">

                    <div class="toolbar">
                        <select
                            aria-label="Formatação"
                            title="Escolher formatação">
                            <option value="p" data-command="p" selected>Normal</option>
                            <option value="h1" data-command="h1">Título 1</option>
                            <option value="h2" data-command="h2">Título 2</option>
                            <option value="h3" data-command="h3">Título 3</option>
                        </select>

                        <span class="separator"></span>

                        <button data-command="bold"
                            title="Negrito"><b>B</b></button>

                        <button data-command="italic"
                            title="Itálico"><i>I</i></button>

                        <button data-command="underline"
                            title="Sublinhado"><u>U</u></button>

                        <button data-command="strikethrough"
                            title="Taxado"><s>S</s></button>

                        <button data-command="subscript"
                            title="Subscrito">X<sub>2</sub></button>

                        <button data-command="superscript"
                            title="Subescrito">X<sup>2</sup></button>

                        <span class="separator"></span>

                        <button data-command="createLink"
                            title="Inserir link">⫘</button>

                        <button data-command="removeLink" id="removeLink"
                            title="Remover link">⫘</button>

                        <span class="separator"></span>

                        <button data-command="removeFormat"
                            title="Remover formatação">Tₓ</button>

                        <span class="separator"></span>

                        <button data-command="left" value="left"
                            title="Alinhar à esquerda"><i class="fa-solid fa-align-left"></i></button>
                        
                        <button data-command="center" value="center"
                            title="Alinhar ao centro"><i class="fa-solid fa-align-center"></i></button>

                        <button data-command="right" value="right"
                            title="Alinhar à direita"><i class="fa-solid fa-align-right"></i></button>

                        <button data-command="justify" value="justify"
                            title="Justificar"><i class="fa-solid fa-align-justify"></i></button>

                        <button data-command="insertUnorderedList"
                            title="Lista"><i class="fa-solid fa-list-ul"></i></button>

                        <button data-command="insertOrderedList"
                            title="Lista numerada"><i class="fa-solid fa-list-ol"></i></button>

                        <span class="separator"></span>

                        <button data-command=""
                            title="Lista">⋯</button>
                    </div>

                    <div class="writing-area"
                        contenteditable="true"
                        role="textbox"
                        aria-label="Escreva seu comentário"
                        aria-multiline="true">
                    </div>

                </div>

                <button class="send" title="Enviar comentário"
                    aria-label="Enviar comentário">
                    <svg viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="1.5"
                    stroke-linejoin="round">
                    <path d="M3 11.5L21 3L13 21L11 13L3 11.5Z"/>
                    <path d="M11 13L21 3"/>
                    </svg>
                </button>

            </footer>

        </section>
    `;
    }

    renderMessages() {
        if (this.comments.length === 0) {
            return `<div class="empty">Sem comentários</div>`;
        }

        return this.comments.map(comment => {
            const mine = comment.email === this.user.email;

            return `
        <article class="message ${mine ? "mine" : ""}"
            data-id="${comment.id}">

            <div class="avatar" aria-label="Foto demonstrativa">
                ${this.escapeHTML(comment.name.charAt(0).toUpperCase())}
            </div>

            <div class="message-content">

                <div class="meta">
                    <strong>${this.escapeHTML(comment.profile)}</strong>
                    ${this.escapeHTML(comment.name)}
                    · ${this.escapeHTML(comment.date)}
                    ${comment.edited ? "· Editado" : ""}
                </div>

                <div class="bubble">
                    ${this.sanitizeHTML(comment.text)}
                </div>

                <div class="actions">
                    <button data-action="copy"
                        data-id="${comment.id}">Copiar</button>

                    <button data-action="edit"
                        data-id="${comment.id}">Editar</button>

                    <button data-action="delete"
                        data-id="${comment.id}">Excluir</button>
                </div>

            </div>
        </article>
      `;
        }).join("");
    }

    bindEvents() {
        const root = this.shadowRoot;
        const editor = root.querySelector(".writing-area");

        root.querySelector(".send").addEventListener("click", () => {
            this.sendComment();
        });

        root.querySelector(".close").addEventListener("click", () => {
            this.dispatchEvent(new CustomEvent("chat-close", {
                bubbles: true,
                composed: true
            }));
        });

        root.querySelector(".toolbar").addEventListener("click", event => {
            const button = event.target.closest("[data-command]");

            if (!button) return;

            editor.focus();

            const command = button.dataset.command;

            if (command === "createLink") {
                const url = prompt("Informe o endereço do link:");

                if (url && /^https?:\/\//i.test(url)) {
                    document.execCommand("createLink", false, url);
                }

                this.updateToolbar();
                return;
            }

            if (command === "removeLink") {
                document.execCommand("unlink", false, null);
                this.updateToolbar();
                return;
            }

            const alignCommands = {
                left: "justifyLeft",
                center: "justifyCenter",
                right: "justifyRight",
                justify: "justifyFull"
            };

            if (alignCommands[command]) {
                document.execCommand(alignCommands[command], false, null);
                this.updateToolbar();
                return;
            }

            document.addEventListener("selectionchange", () => {
                const selection = this.shadowRoot.getSelection();

                if (selection && editor.contains(selection.anchorNode)) {
                    this.updateToolbar();
                }
            });

            document.execCommand(command, false, null);

            this.updateToolbar();
        });

        root.querySelector(".toolbar select").addEventListener(
            "change", event => {
                editor.focus();
                document.execCommand(
                    "formatBlock",
                    false,
                    event.target.value
                );
            }
        );

        root.querySelector(".messages").addEventListener("click", event => {
            const button = event.target.closest("[data-action]");

            if (!button) return;

            const id = Number(button.dataset.id);
            const action = button.dataset.action;

            if (action === "copy") this.copyComment(id);
            if (action === "edit") this.editComment(id);
            if (action === "delete") this.deleteComment(id);
        });
    }

    sendComment() {
        const editor = this.shadowRoot.querySelector(".writing-area");
        const html = this.sanitizeHTML(editor.innerHTML);
        const plain = editor.innerText.trim();

        if (!plain) {
            alert("Não é possível enviar um comentário vazio!");
            return;
        }

        if (this.editingId !== null) {
            const comment = this.comments.find(
                item => item.id === this.editingId
            );

            if (comment) {
                comment.text = html;
                comment.edited = true;
                comment.editDate = this.getDate();
            }

            this.editingId = null;

        } else {
            this.comments.push({
                id: this.nextId++,
                text: html,
                name: this.user.name,
                profile: this.user.profile,
                email: this.user.email,
                date: this.getDate(),
                edited: false
            });
        }

        editor.innerHTML = "";
        this.updateMessages();
    }

    editComment(id) {
        const comment = this.comments.find(
            item => item.id === id
        );

        if (!comment) return;

        if (comment.email !== this.user.email) {
            alert("Você não pode editar este comentário.");
            return;
        }

        this.editingId = id;

        this.shadowRoot.querySelector(".writing-area").innerHTML =
            comment.text;

        this.shadowRoot.querySelector(".writing-area").focus();
    }

    deleteComment(id) {
        const comment = this.comments.find(
            item => item.id === id
        );

        if (!comment) return;

        if (comment.email !== this.user.email) {
            alert("Você não pode excluir este comentário.");
            return;
        }

        if (!confirm("Tem certeza que deseja excluir este comentário?")) {
            return;
        }

        this.comments = this.comments.filter(
            item => item.id !== id
        );

        this.updateMessages();
    }

    updateToolbar() {
        const root = this.shadowRoot;
        const editor = root.querySelector(".writing-area");

        const commands = {
            bold: "bold",
            italic: "italic",
            underline: "underline",
            strikethrough: "strikeThrough",
            subscript: "subscript",
            superscript: "superscript",
            left: "justifyLeft",
            center: "justifyCenter",
            right: "justifyRight",
            justify: "justifyFull",
            insertUnorderedList: "insertUnorderedList",
            insertOrderedList: "insertOrderedList"
        };

        Object.entries(commands).forEach(([buttonCommand, execCommand]) => {
            const button = root.querySelector(
                `.toolbar button[data-command="${buttonCommand}"]`
            );

            if (button) {
                button.classList.toggle(
                    "active",
                    document.queryCommandState(execCommand)
                );
            }
        });
    }

    async copyComment(id) {
        const comment = this.comments.find(
            item => item.id === id
        );

        if (!comment) return;

        const container = document.createElement("div");
        container.innerHTML = comment.text;

        await navigator.clipboard.writeText(
            `${comment.name}: ${container.innerText}`
        );

        alert("Comentário copiado!");
    }

    updateMessages() {
        const messages = this.shadowRoot.querySelector(".messages");

        messages.innerHTML = this.renderMessages();

        this.shadowRoot.querySelector(".writing-area").innerHTML = "";

        messages.scrollTop = messages.scrollHeight;
    }
}

customElements.define("cmp-chat", CmpChat);