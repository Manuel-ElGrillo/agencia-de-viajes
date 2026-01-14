const express = require("express");

const PORT = process.env.PORT || 4000;

const app = express();
app.listen( () => {
    console.log("Server corriendo en el puerto " + PORT);
} );