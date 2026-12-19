function normalizarTituloArtigo(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/^\s*\d+\s*[-–—.:]\s*/, "")
        .replace(/^\s*[-–—]+\s*/, "")
        .replace(/[^a-z0-9]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function removerH1Duplicado(markdown, tituloExibicao) {
    if (!markdown || !tituloExibicao) return markdown;

    return markdown.replace(/^#\s+(.+?)\s*$/m, (linhaCompleta, tituloH1) => {
        const h1Normalizado = normalizarTituloArtigo(tituloH1);
        const tituloNormalizado = normalizarTituloArtigo(tituloExibicao);

        return h1Normalizado && h1Normalizado === tituloNormalizado
            ? ""
            : linhaCompleta;
    });
}

async function carregarConteudoCompletoArtigo(artigo) {
    if (!artigo) throw new Error("Artigo inválido");

    // Compatibilidade com o carregamento antigo: se o artigo já chegou com
    // conteúdo completo e não foi explicitamente marcado como índice compacto,
    // não há motivo para baixá-lo novamente.
    if (artigo.conteudoCompleto === true) return artigo.conteudo || "";
    if (artigo.conteudoCompleto !== false && artigo.conteudo) {
        artigo.conteudoCompleto = true;
        return artigo.conteudo;
    }

    if (!artigo.path) throw new Error("Caminho público do artigo não encontrado");

    const resposta = await fetch(artigo.path, { cache: "no-cache" });
    if (!resposta.ok) {
        throw new Error(`Falha ao carregar artigo (${resposta.status})`);
    }

    const texto = await resposta.text();
    artigo.conteudo = texto;
    artigo.conteudoCompleto = true;
    return texto;
}

function irParaSecaoArtigo(secao, comportamento = "smooth") {
    if (!secao) return false;
    let alvo = document.getElementById(secao);

    // O histórico privado usa o título humano da seção em theoryRefs.
    // O TOC usa o anchor normalizado do índice público: resolver ambos.
    if (!alvo || !artigoCorpo.contains(alvo)) {
        const anchor = resolverSecaoWikilink(artigoAtual, secao);
        alvo = document.getElementById(anchor);
    }

    // Compatibilidade com artigos sem índice compacto ou títulos antigos.
    if ((!alvo || !artigoCorpo.contains(alvo)) && typeof normalizarTituloSecaoWikilink === "function") {
        const titulo = normalizarTituloSecaoWikilink(secao);
        alvo = Array.from(artigoCorpo.querySelectorAll("h2, h3"))
            .find(heading => normalizarTituloSecaoWikilink(heading.textContent) === titulo);
    }
    if (!alvo || !artigoCorpo.contains(alvo)) return false;

    alvo.scrollIntoView({ behavior: comportamento, block: "start" });
    alvo.classList.add("secao-alvo-busca");
    window.setTimeout(() => alvo.classList.remove("secao-alvo-busca"), 1800);
    return true;
}

// Blocos editoriais de recorte. O conteúdo não é restrito nem privado.
function filtrarMarkdownPorConcurso(markdown, concursoId) {
    return markdown.replace(
        /^<!-- concurso:([a-z0-9-]+) -->[ \t]*\r?\n([\s\S]*?)^<!-- \/concurso -->[ \t]*(?:\r?\n|$)/gm,
        (_, escopo, corpo) => !concursoId || escopo === concursoId ? corpo : ""
    );
}

async function abrirArtigo(artigo, atualizarRota = true, secao = "", origem = "") {
    // Também cobre a chamada direta dos wikilinks, além da rota por hash.
    const redirecionamento = artigo.articleRedirectTo && resolverRedirecionamentoArtigo(todosOsArtigos, artigo, secao);
    if (redirecionamento) {
        artigo = redirecionamento.artigo;
        secao = redirecionamento.secao;
    }
    if (window.CONCURSOS_MOSTRAR_TRANSICAO) {
        window.CONCURSOS_MOSTRAR_TRANSICAO();
        await new Promise(resolve => requestAnimationFrame(resolve));
    }

    artigoAtual = artigo;
    const categoriaOrigem = origem && obterArtigosDaMateria(origem)
        .some(item => item.sourcePath === artigo.sourcePath) ? origem : (obterProgramaSelecionado() ? "" : artigo.categoria);
    atualizarDestinoIndiceTopo(categoriaOrigem);
    const rotaDestino = rotaDoArtigo(artigo, secao, categoriaOrigem);
    if ((atualizarRota || redirecionamento) && window.location.hash !== rotaDestino) {
        const state = { artigo: artigo.titulo, categoria: artigo.categoria, secao };
        if (atualizarRota) history.pushState(state, "", rotaDestino);
        else history.replaceState(state, "", rotaDestino);
    }

    document.getElementById("glossario-pagina")?.classList.add("escondido");
    document.getElementById("painel-concurso-home")?.classList.add("escondido");
    document.getElementById("orientacoes-iniciais")?.classList.add("escondido");
    document.getElementById("explorar-disciplinas")?.classList.add("escondido");
    divResultados.classList.add("escondido");
    leitorDeDisciplina.classList.add("escondido");
    leitorDeArtigo.classList.remove("escondido");

    const tituloOriginal = artigo.tituloExibicao || formatarNomeArtigo(artigo.titulo);
    const vinculos = obterProgramaSelecionado()?.subjects.filter(materia =>
        [materia.hubSourcePath, ...materia.articleSourcePaths].includes(artigo.sourcePath)) || [];
    const categoriaLeitura = categoriaOrigem || (vinculos.length === 1 ? vinculos[0].categoria : "");
    const tituloNavegacao = obterSequenciaDaMateria(categoriaLeitura)
        .find(item => item.artigo === artigo)?.tituloNumerado || tituloOriginal;
    const breadcrumbs = document.getElementById("artigo-breadcrumbs");
    breadcrumbs.innerHTML = `
        <button type="button" class="breadcrumb-link" id="btn-bc-art-home">início</button>
        <span class="breadcrumb-separator">/</span>
        <button type="button" class="breadcrumb-link" id="btn-bc-art-cat">${categoriaOrigem ? limparNomeCategoria(categoriaOrigem) : "biblioteca"}</button>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-atual">${tituloNavegacao}</span>
    `;
    document.getElementById("btn-bc-art-home")?.addEventListener("click", () => voltarParaHome(true));
    document.getElementById("btn-bc-art-cat")?.addEventListener("click", () => categoriaOrigem ? abrirDisciplina(categoriaOrigem) : voltarParaHome(true));

    artigoTitulo.textContent = tituloNavegacao;

    if (artigo.conteudoCompleto === false) {
        artigoCorpo.innerHTML = '<p class="mensagem-busca">carregando artigo…</p>';
    }

    try {
        await carregarConteudoCompletoArtigo(artigo);
    } catch (erro) {
        console.error("Erro ao abrir artigo:", artigo.path, erro);
        artigoCorpo.innerHTML = '<p class="mensagem-busca">não foi possível carregar este artigo. tente novamente.</p>';
        if (window.CONCURSOS_FINALIZAR_TRANSICAO && artigoAtual === artigo) {
            window.CONCURSOS_FINALIZAR_TRANSICAO();
        }
        return;
    }

    // O usuário pode ter aberto outro artigo enquanto este fetch estava em curso.
    if (artigoAtual !== artigo) return;

    let markdownLimpo = removerFrontmatter(artigo.conteudo);
    markdownLimpo = removerH1Duplicado(markdownLimpo, tituloOriginal);
    // Proteger código de conflitos com a sintaxe de comentários do Obsidian.
    const codigoProtegido = protegerBlocosCodigoMarkdown(markdownLimpo);
    markdownLimpo = codigoProtegido.markdown;
    markdownLimpo = filtrarMarkdownPorConcurso(markdownLimpo, obterProgramaSelecionado()?.concursoId);
    
    // 1. Suporte a Highlights com comentário associado: ==texto== %% [comentário]: meu comentário %%
    markdownLimpo = markdownLimpo.replace(/==([^=]+)==\s*%%\s*\[(?:comentário|comentario|nota|obs)\]:?\s*([\s\S]*?)\s*%%/gi, (match, texto, comentario) => {
        const comentarioLimpo = comentario.replace(/"/g, '&quot;').trim();
        return `<span class="obsidian-comment-wrapper"><mark class="obsidian-highlight with-comment">${texto}</mark><button type="button" class="comment-badge" aria-label="Ver anotação" title="Ver anotação"><svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg></button><span class="comment-popover"><span class="comment-popover-header">anotação</span><span class="comment-popover-body">${comentarioLimpo}</span></span></span>`;
    });

    // 2. Suporte a Highlights simples: ==texto==
    markdownLimpo = markdownLimpo.replace(/==([^=]+)==/g, '<mark class="obsidian-highlight">$1</mark>');

    // 3. Suporte a Comentários explícitos inline sem highlight: %% [comentário]: meu comentário %%
    markdownLimpo = markdownLimpo.replace(/%%\s*\[(?:comentário|comentario|nota|obs)\]:?\s*([\s\S]*?)\s*%%/gi, (match, comentario) => {
        const comentarioLimpo = comentario.replace(/"/g, '&quot;').trim();
        return `<span class="obsidian-comment-wrapper"><button type="button" class="comment-badge standalone" aria-label="Ver anotação" title="Ver anotação"><svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg></button><span class="comment-popover"><span class="comment-popover-header">anotação</span><span class="comment-popover-body">${comentarioLimpo}</span></span></span>`;
    });

    // 4. Oculta comentários brutos restantes do Obsidian (%% comentário geral %%) igual ao modo de leitura
    markdownLimpo = markdownLimpo.replace(/%%[\s\S]*?%%/g, '');

    // Proteger a matemática antes do marked.parse, preservando barras e delimitadores.
    const matematicaProtegida = protegerBlocosMatematicosMarkdown(markdownLimpo);
    markdownLimpo = restaurarBlocosCodigoMarkdown(matematicaProtegida.markdown, codigoProtegido.blocos);
    marked.setOptions({ gfm: true, breaks: true });
    const htmlArtigo = marked.parse(escaparSeparadoresWikilinksEmTabelas(markdownLimpo));
    artigoCorpo.innerHTML = restaurarBlocosMatematicosHtml(htmlArtigo, matematicaProtegida.blocos);

    processarCalloutsObsidian();
    processarComentariosObsidian();
    processarWikilinks(artigoCorpo);
    processarBlocosCopiaveis(artigoCorpo);

    renderizarContextoConcursoArtigo(artigo);

    if (typeof renderizarDiagramasMermaid === "function") renderizarDiagramasMermaid();
    if (window.renderizarBlueprintsServicos) window.renderizarBlueprintsServicos(artigo);
    gerarTableOfContents();
    if (window.renderizarErrosPrivadosArtigo) window.renderizarErrosPrivadosArtigo(artigo);
    renderizarBotoesNavegacao(artigo, categoriaLeitura);

    btnVoltar.textContent = `← voltar para ${categoriaOrigem ? limparNomeCategoria(categoriaOrigem) : "biblioteca"}`;
    btnVoltar.onclick = () => categoriaOrigem ? abrirDisciplina(categoriaOrigem) : voltarParaHome(true);
    if (retornoArtigoTexto) {
        retornoArtigoTexto.innerHTML = `terminou este artigo? <strong>continue pelas outras notas de ${categoriaOrigem ? limparNomeCategoria(categoriaOrigem) : "biblioteca"}.</strong>`;
    }
    if (secao) {
        window.requestAnimationFrame(() => {
            irParaSecaoArtigo(secao, atualizarRota ? "smooth" : "auto");
        });
    } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (window.CONCURSOS_FINALIZAR_TRANSICAO) {
        window.CONCURSOS_FINALIZAR_TRANSICAO();
    }
}

function renderizarBotoesNavegacao(artigoAtual, categoriaOrigem = artigoAtual.categoria) {
    const rodapeNavContainer = document.getElementById("artigo-nav-rodape");
    if (!rodapeNavContainer) return;

    rodapeNavContainer.innerHTML = "";

    const artigosDaCategoria = obterSequenciaDaMateria(categoriaOrigem);
    if (artigosDaCategoria.length <= 1) return;

    const indiceAtual = artigosDaCategoria.findIndex(item => item.artigo === artigoAtual);
    if (indiceAtual === -1) return;

    const artigoAnterior = indiceAtual > 0 ? artigosDaCategoria[indiceAtual - 1] : null;
    const artigoProximo = indiceAtual < artigosDaCategoria.length - 1 ? artigosDaCategoria[indiceAtual + 1] : null;

    if (!artigoAnterior && !artigoProximo) return;

    const grid = document.createElement("div");
    grid.className = "artigo-nav-cards-grid";

    if (artigoAnterior) {
        const cardPrev = document.createElement("a");
        cardPrev.className = "nav-card nav-card-prev";
        cardPrev.href = rotaDoArtigo(artigoAnterior.artigo, "", categoriaOrigem);
        const tituloLimpo = artigoAnterior.tituloNumerado;
        cardPrev.innerHTML = `
            <span class="nav-card-label">← anterior</span>
            <span class="nav-card-title">${tituloLimpo}</span>
        `;
        cardPrev.addEventListener("click", (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
            e.preventDefault();
            abrirArtigo(artigoAnterior.artigo, true, "", categoriaOrigem);
        });
        grid.appendChild(cardPrev);
    } else {
        const placeholder = document.createElement("div");
        placeholder.className = "nav-card nav-card-placeholder";
        grid.appendChild(placeholder);
    }

    if (artigoProximo) {
        const cardNext = document.createElement("a");
        cardNext.className = "nav-card nav-card-next";
        cardNext.href = rotaDoArtigo(artigoProximo.artigo, "", categoriaOrigem);
        const tituloLimpo = artigoProximo.tituloNumerado;
        cardNext.innerHTML = `
            <span class="nav-card-label">próximo →</span>
            <span class="nav-card-title">${tituloLimpo}</span>
        `;
        cardNext.addEventListener("click", (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
            e.preventDefault();
            abrirArtigo(artigoProximo.artigo, true, "", categoriaOrigem);
        });
        grid.appendChild(cardNext);
    } else {
        const placeholder = document.createElement("div");
        placeholder.className = "nav-card nav-card-placeholder";
        grid.appendChild(placeholder);
    }

    rodapeNavContainer.appendChild(grid);
}

// Contexto editorial leve, separado do corpo da nota e do estado de aprendizagem.
function renderizarContextoConcursoArtigo(artigo) {
    const container = document.getElementById("artigo-contexto");
    if (!container) return;
    container.replaceChildren();
    const programa = obterProgramaSelecionado();
    container.hidden = !programa;
    if (!programa) return;
    const concurso = dadosConcursosEstrategicos.find(c => c.id === programa.concursoId);
    const identidade = document.createElement("div");
    identidade.className = "artigo-contexto-identidade";
    const rotulo = document.createElement("span");
    rotulo.className = "artigo-contexto-rotulo";
    rotulo.textContent = "Concurso";
    const nome = document.createElement("strong");
    nome.textContent = concurso?.nome || programa.concursoId;
    identidade.append(rotulo, nome);
    container.append(identidade);
    const vinculos = programa.subjects.filter(m => [m.hubSourcePath, ...m.articleSourcePaths].includes(artigo.sourcePath));
    const lista = document.createElement("nav");
    lista.className = "artigo-contexto-materias";
    lista.setAttribute("aria-label", "Matérias deste artigo em " + nome.textContent);
    for (const materia of vinculos) {
        const link = document.createElement("a");
        link.className = "artigo-contexto-link";
        link.textContent = materia.rotulo;
        link.href = obterRotaCategoria(materia.categoria);
        link.addEventListener("click", e => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button > 0) return;
            e.preventDefault();
            abrirDisciplina(materia.categoria);
        });
        lista.append(link);
    }
    if (vinculos.length) container.append(lista);
    else {
        const aviso = document.createElement("span");
        aviso.className = "artigo-contexto-fora";
        aviso.textContent = "Artigo da biblioteca geral, fora deste programa.";
        container.append(aviso);
    }
}
