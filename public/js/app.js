document.addEventListener("DOMContentLoaded", () => {
    // Elementos do formulário
    const form = document.getElementById("cadastro");
    const nomeInput = document.getElementById("nome");
    const categoriaSelect = document.getElementById("categoria");
    const aceitoCheckbox = document.getElementById("aceito");
    const arquivoInput = document.getElementById("arquivo");

    // Elementos da prévia
    const pNome = document.getElementById("p-nome");
    const pCategoria = document.getElementById("p-categoria");
    const pAceito = document.getElementById("p-aceito");
    const pArquivo = document.getElementById("p-arquivo");

    // Atualiza prévia do nome
    nomeInput.addEventListener("input", () => {
        pNome.textContent = nomeInput.value || "—";
    });

    // Atualiza prévia da categoria
    categoriaSelect.addEventListener("change", () => {
        pCategoria.textContent = categoriaSelect.value || "—";
    });

    // Atualiza prévia do checkbox
    aceitoCheckbox.addEventListener("change", () => {
        pAceito.textContent = aceitoCheckbox.checked ? "sim" : "não";
    });

    // Atualiza prévia do arquivo
    arquivoInput.addEventListener("change", () => {
        if (arquivoInput.files.length > 0) {
            pArquivo.textContent = arquivoInput.files[0].name;
        } else {
            pArquivo.textContent = "nenhum";
        }
    });

    // Submit do formulário
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        console.log("FormData entries:");
        for (const [key, value] of formData.entries()) {
            console.log(key, value);
        }
    });
});