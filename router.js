
const express = require("express");

const router = express.Router();

router.get("/cep/:cep", async (req, res) => {
    const cep = req.params.cep.replace(/-/g, "");

    if (!/^\d{8}$/.test(cep)) {
        return res.status(400).json({
            mensagem: "CEP inválido. Informe exatamente oito dígitos."
        });
    }

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 5000);

    try {
        const resposta = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`,
            {
                signal: controller.signal
            }
        );

        if (!resposta.ok) {
            return res.status(502).json({
                mensagem: "Não foi possível consultar a API ViaCEP.",
                status: resposta.status
            });
        }

        const dados = await resposta.json();

        if (dados.erro) {
            return res.status(404).json({
                mensagem: "CEP não encontrado."
            });
        }

        const endereco = {
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
        };

        return res.status(200).json(endereco);

    } catch (erro) {
        if (erro.name === "AbortError") {
            return res.status(504).json({
                mensagem: "Tempo limite da consulta excedido."
            });
        }

        return res.status(502).json({
            mensagem: "Erro ao consultar o serviço ViaCEP."
        });

    } finally {
        clearTimeout(timeout);
    }
});

module.exports = router;
