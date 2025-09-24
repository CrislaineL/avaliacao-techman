const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const carregarUsuarios = () => {
  return new Promise((resolve, reject) => {
    const usuarios = [];
    const filePath = path.join(__dirname, '..', 'dados', 'usuarios.csv');
    fs.createReadStream(filePath, { encoding: "utf-8" })
      .pipe(csv({ separator: ";" }))
      .on("data", (row) => {
        usuarios.push({ id: row.id, senha: row.senha, perfil: row.perfil });
      })
      .on("end", () => resolve(usuarios))
      .on("error", (err) => reject(err));
  });
};

module.exports = { carregarUsuarios };
