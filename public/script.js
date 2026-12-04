
console.log("JavaScript carregado!");

const formulario = document.getElementById("form-consulta");
const campoCep = document.getElementById("cep");
const botao = document.getElementById("btn-consultar");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const cep = campoCep.value.trim();

    resultado.hidden = true;

    if (!cep) {
        mensagem.textContent = "Informe um CEP para realizar a consulta.";
        return;
    }

    botao.disabled = true;
    mensagem.textContent = "Consultando endereço...";

    try {
        const resposta = await fetch(`/api/cep/${encodeURIComponent(cep)}`);
        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || "Erro ao consultar CEP.");
        }

        document.getElementById("resultado-cep").textContent = dados.cep;
        document.getElementById("resultado-logradouro").textContent = dados.logradouro || "Não informado";
        document.getElementById("resultado-bairro").textContent = dados.bairro || "Não informado";
        document.getElementById("resultado-cidade").textContent = dados.cidade;
        document.getElementById("resultado-estado").textContent = dados.estado;

        resultado.hidden = false;
        mensagem.textContent = "Consulta realizada com sucesso.";

    } catch (erro) {
        mensagem.textContent = erro instanceof TypeError
            ? "Não foi possível conectar ao servidor."
            : erro.message;

    } finally {
        botao.disabled = false;
    }
});
