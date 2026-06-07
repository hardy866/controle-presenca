const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database("./database.db");

db.serialize(() => {

    db.run(`
    CREATE TABLE IF NOT EXISTS multas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        motivo TEXT NOT NULL,
        valor REAL NOT NULL,
        data TEXT NOT NULL
    )
`);

    db.run(`
        CREATE TABLE IF NOT EXISTS avisos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            texto TEXT NOT NULL
        )
    `);

});

app.get("/api/membros", (req, res) => {
    db.all("SELECT * FROM membros", [], (err, rows) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(rows);
    });
});

app.post("/api/membros", (req, res) => {

    const { nome, turno } = req.body;

    db.run(
        "INSERT INTO membros (nome, turno) VALUES (?, ?)",
        [nome, turno],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                id: this.lastID,
                nome,
                turno
            });
        }
    );
});

app.get("/api/avisos", (req, res) => {

    db.all("SELECT * FROM avisos", [], (err, rows) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(rows);
    });

});

app.post("/api/avisos", (req, res) => {

    const { texto } = req.body;

    db.run(
        "INSERT INTO avisos (texto) VALUES (?)",
        [texto],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                id: this.lastID,
                texto
            });
        }
    );

});

app.get("/api/multas", (req, res) => {

    db.all("SELECT * FROM multas ORDER BY id DESC", [], (err, rows) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(rows);
    });

});

app.post("/api/multas", (req, res) => {

    const { nome, motivo, valor } = req.body;

    const data = new Date().toLocaleDateString("pt-BR");

    db.run(
        "INSERT INTO multas (nome, motivo, valor, data) VALUES (?, ?, ?, ?)",
        [nome, motivo, valor, data],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                id: this.lastID,
                nome,
                motivo,
                valor,
                data
            });
        }
    );

});
app.delete("/api/avisos/:id", (req, res) => {

    db.run(
        "DELETE FROM avisos WHERE id = ?",
        [req.params.id],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                removido: true
            });
        }
    );

});
app.delete("/api/multas/:id", (req, res) => {

    db.run(
        "DELETE FROM multas WHERE id = ?",
        [req.params.id],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                removido: true
            });
        }
    );

});
app.delete("/api/membros/:id", (req, res) => {

    db.run(
        "DELETE FROM membros WHERE id = ?",
        [req.params.id],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                removido: true
            });
        }
    );

});
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});