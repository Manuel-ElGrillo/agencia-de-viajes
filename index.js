const express = require("express");

const PORT = process.env.PORT || 4000;

const app = express();
app.listen( () => {
    console.log("Server corriendo en el puerto " + PORT);
} );

app.get("/", (req, res) => {
    res.send("Server started.") // res es un objeto que varias propiedades
});

// req = lo que enviamos
// res = lo que recibimos