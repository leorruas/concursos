function sincronizarContextoDaRota(rota) {
    const anteriorId = concursoSelecionadoId;
    const anteriorBiblioteca = modoBibliotecaCompleta;
    if (rota.biblioteca) {
        modoBibliotecaCompleta = true;
    } else {
        modoBibliotecaCompleta = false;
        if (rota.concursoId && dadosConcursosEstrategicos.some(item => item.id === rota.concursoId && concursoElegivelNavegacao(item))) {
            concursoSelecionadoId = rota.concursoId;
            localStorage.setItem("concurso_ativo_id", concursoSelecionadoId);
        }
    }
    const alterado = anteriorId !== concursoSelecionadoId || anteriorBiblioteca !== modoBibliotecaCompleta;
    if (alterado && typeof buscaGlobalAtiva !== "undefined") buscaGlobalAtiva = false;
    return alterado;
}

async function tratarHashNavegacao() {
    const rota = parsearHashVault(window.location.hash);
    if (typeof definirBuscaNavbarComoGlossario === 'function') {
        definirBuscaNavbarComoGlossario(rota.tipo === 'glossario');
    }
    if (sincronizarContextoDaRota(rota)) {
        renderizarPainelConcursoHome();
        renderizarPastas();
    }

    if (rota.tipo === "home") {
        voltarParaHome(false);
        return;
    }

    if (rota.tipo === "glossario") {
        return abrirGlossario(rota.termoId || "", false);
    }

    if (rota.tipo === "disciplina") {
        abrirDisciplina(rota.categoria, false);
        return;
    }

    if (rota.tipo === "artigo") {
        const artigo = resolverArtigoRota(todosOsArtigos, rota);
        if (artigo) {
            return abrirArtigo(artigo, false, rota.secao || "", rota.origem || "");
        }
    }
}

function voltarParaHome(atualizarRota = true) {
    if (atualizarRota) {
        window.location.hash = construirRotaHome(concursoSelecionadoId, modoBibliotecaCompleta);
    }
    leitorDeDisciplina.classList.add("escondido");
    leitorDeArtigo.classList.add("escondido");
    document.getElementById("glossario-pagina")?.classList.add("escondido");
    divResultados.classList.add("escondido");
    document.getElementById("painel-concurso-home")?.classList.remove("escondido");
    document.getElementById("orientacoes-iniciais")?.classList.remove("escondido");
    document.getElementById("explorar-disciplinas")?.classList.remove("escondido");
    atualizarDestinoIndiceTopo("");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("popstate", () => {
    tratarHashNavegacao();
});
window.addEventListener("hashchange", () => {
    tratarHashNavegacao();
});

// Event Listeners
window.addEventListener("scroll", () => {
    if (!stickyNav) return;
    if (window.scrollY > 80) {
        stickyNav.classList.add("visible");
    } else {
        stickyNav.classList.remove("visible");
    }
});

const mainTitle = document.getElementById("home-title");
if (mainTitle) {
    mainTitle.addEventListener("click", () => voltarParaHome(true));
}

const navLinkPastas = document.getElementById("nav-link-pastas");
if (navLinkPastas) {
    navLinkPastas.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;

        e.preventDefault();
        const categoria = navLinkPastas.dataset.categoria || "";

        if (categoria) {
            abrirDisciplina(categoria);
            return;
        }

        voltarParaHome(true);
        const pastasContainer = document.getElementById("explorar-disciplinas");
        if (pastasContainer) {
            pastasContainer.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
}

// A pontuação percorre seções e artigos; executá-la a cada tecla bloqueia
// a thread da interface e atrasa inclusive o texto digitado no campo.
let temporizadorBuscaArtigos = null;
function agendarBuscaArtigos(consulta) {
    if (temporizadorBuscaArtigos !== null) clearTimeout(temporizadorBuscaArtigos);
    temporizadorBuscaArtigos = setTimeout(() => {
        temporizadorBuscaArtigos = null;
        // A consulta foi substituída? Sempre usar o estado atual do campo.
        const atual = campoTexto?.value ?? campoTextoNav?.value ?? consulta;
        filtrarArtigos(atual);
    }, 180);
}

if (campoTexto) {
    campoTexto.addEventListener("input", (e) => {
        if (campoTextoNav) campoTextoNav.value = e.target.value;
        agendarBuscaArtigos(e.target.value);
    });
}

if (campoTextoNav) {
    campoTextoNav.addEventListener("input", (e) => {
        if (temporizadorBuscaArtigos !== null) {
            clearTimeout(temporizadorBuscaArtigos);
            temporizadorBuscaArtigos = null;
        }
        if (parsearHashVault(window.location.hash).tipo === 'glossario') {
            pesquisarGlossarioPelaNavbar(e.target.value);
            return;
        }
        if (campoTexto) campoTexto.value = e.target.value;
        agendarBuscaArtigos(e.target.value);
    });
}

if (btnVoltarDisciplina) {
    btnVoltarDisciplina.addEventListener("click", () => voltarParaHome(true));
}

document.getElementById("nav-logo")?.addEventListener("click", () => voltarParaHome(true));

carregarTodosOsArtigos()
    .catch((erro) => {
        console.error("Erro ao carregar o conteúdo inicial:", erro);
    })
    .finally(() => {
        if (window.CONCURSOS_FINALIZAR_CARREGAMENTO) {
            window.CONCURSOS_FINALIZAR_CARREGAMENTO();
        }
    });

