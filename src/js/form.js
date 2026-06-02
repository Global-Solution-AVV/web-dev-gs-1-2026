const formulario = document.getElementById("formPesquisa");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const area = document.getElementById("area").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        if (
            nome === "" ||
            email === "" ||
            area === "" ||
            mensagem === ""
        ) {
            alert("Preencha todos os campos.");
            return;
        }

        if (!email.endsWith("@fiap.com.br")) {
            alert("Utilize um e-mail institucional da FIAP.");
            return;
        }

        alert("Solicitação enviada com sucesso!");

        formulario.reset();

    });

}