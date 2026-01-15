const express = require("express");
const router = require("./routes/index.js");

const PORT = process.env.PORT || 4000;

// Iniciando server
const app = express();
app.listen( PORT, () => {
    console.log("Server corriendo en el puerto " + PORT);
} );

// Routers
app.use("/", router);