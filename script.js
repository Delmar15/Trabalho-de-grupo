const nifInput = document.getElementById("nif");

nifInput.addEventListener("input", function () {
    const valor = nifInput.value;

    // Verifica se contém caracteres não numéricos
    if (!/^\d*$/.test(valor)) {
        nifInput.style.color = "yellow";
        return;
    }
    
    // Verifica o comprimento do valor
    if (valor.length < 9) {
        nifInput.style.color = "black";
        return;
    }

    // Se tiver 9 números, valida o intervalo
    if (valor.length === 9 && parseInt(valor) >= 111111111 && parseInt(valor) <= 999999999) {
        nifInput.style.color = "green";
    } else {
        nifInput.style.color = "black";
    }
});

function validarNIF() {
    const valor = nifInput.value;

    // Valida se o NIF tem exatamente 9 números
    if (/^\d{9}$/.test(valor)) {
        if (parseInt(valor) >= 111111111 && parseInt(valor) <= 999999999) {
            window.location.href = "tshirts.html";  // Redireciona para a página das t-shirts
        } else {
            document.getElementById("mensagem").innerText = "NIF inválido.";
        }
    } else {
        document.getElementById("mensagem").innerText = "Introduza um NIF válido (9 números).";
    }
}