async function carregarIndiceBuscaCompacto() {
    try {
        const resposta = await fetch("search-index.json");
        if (!resposta.ok) return [];
        const dados = await resposta.json();
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        console.warn("Índice compacto de busca indisponível; busca seguirá com metadados básicos.", erro);
        return [];
    }
}

// Substitui apenas a inicialização pesada do baseline. O restante de
// 02-data-home.js permanece intacto como camada estável de renderização.
carregarTodosOsArtigos = async function carregarTodosOsArtigosLeve() {
    inicializarTema();

    const resultados = await Promise.all([
        obterListaDeArquivos(),
        carregarIndiceBuscaCompacto(),
        carregarCamadaEstrategica()
    ]);

    const lista = resultados[0] || [];
    const indiceBusca = resultados[1] || [];
    const indicePorPath = new Map();

    indiceBusca.forEach((item) => {
        if (item && item.sourcePath) indicePorPath.set(item.sourcePath, item);
    });

    todosOsArtigos = lista.map((item) => {
        const registroBusca = indicePorPath.get(item.sourcePath) || null;
        return {
            titulo: item.titulo,
            tituloExibicao: item.tituloExibicao || formatarNomeArtigo(item.titulo),
            // Compatibilidade com o índice v1. No índice estruturado v2, o corpo
            // deixa de ser duplicado aqui e a busca lê artigo.indiceBusca.
            conteudo: registroBusca && registroBusca.conteudo ? registroBusca.conteudo : "",
            tipo: String((registroBusca && registroBusca.tipo) || item.tipo || "").trim().toLowerCase(),
            conteudoCompleto: false,
            indiceBusca: registroBusca,
            articleId: item.articleId,
            articleSlug: item.articleSlug,
            articleSlugAliases: item.articleSlugAliases || [],
            articleAliases: item.articleAliases || [],
            articleRedirectTo: item.articleRedirectTo,
            articleRedirectSections: item.articleRedirectSections,
            sourcePath: item.sourcePath,
            path: item.path,
            categoria: item.categoria
        };
    });

    todasAsPastas = {};
    todosOsArtigos.forEach((artigo) => {
        if (artigo.articleRedirectTo) return;
        if (!todasAsPastas[artigo.categoria]) todasAsPastas[artigo.categoria] = [];
        todasAsPastas[artigo.categoria].push(artigo);
    });

    Object.values(todasAsPastas).forEach((artigos) => {
        artigos.sort(ordenarArtigosDaMateria);
    });

    if (window.location.hash && typeof sincronizarContextoDaRota === "function") {
        sincronizarContextoDaRota(parsearHashVault(window.location.hash));
    }
    renderizarPainelConcursoHome();
    renderizarPastas();

    if (window.location.hash) await tratarHashNavegacao();
};
