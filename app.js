
const express = require("express");
const router = require("./router");

const app = express();

const PORT = 3000;

// Disponibiliza os arquivos do Front-end
app.use(express.static("public"));

// Utiliza as rotas da API
app.use("/api", router);

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
