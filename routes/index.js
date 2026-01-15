const express = require("express");
const router = express.Router();

// req = lo que enviamos
// res = lo que recibimos

router.get("/", (req, res) => {
    res.send("Inicio")
});

router.get("/viajes", (req, res) => {
    res.send("Viajes")
});

module.exports = router;