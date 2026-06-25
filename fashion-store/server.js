const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email, password],
        (err, result) => {

            if (err) {
                return res.send("Database Error");
            }

            if (result.length > 0) {
                res.send("success");
            } else {
                res.send("invalid");
            }
        }
    );
});

app.get("/products", (req, res) => {

    db.query(
        "SELECT * FROM products",
        (err, result) => {

            if (err) {
                return res.json([]);
            }

            res.json(result);
        }
    );
});

app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000");
});