const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://Eratostenes1997:123456123456@cluster0.mrqriyx.mongodb.net/objetos?retryWrites=true&w=majority", {
  serverSelectionTimeoutMS: 5000
})
.then(() => console.log("Mongo Atlas conectado"))
.catch(err => console.log("ERROR REAL:", err));

const Objeto = require("./Objeto");

// Ruta raíz
app.get("/", (req, res) => {
  res.send("API funcionando");
});

// GET
app.get("/objetos", async (req, res) => {
  const data = await Objeto.find();
  res.json(data);
});

// POST
app.post("/objetos", async (req, res) => {
  const nuevo = new Objeto(req.body);
  await nuevo.save();
  res.json(nuevo);
});

// PUT
app.put("/objetos/:id", async (req, res) => {
  await Objeto.findByIdAndUpdate(req.params.id, req.body);
  res.send("Actualizado");
});

// DELETE
app.delete("/objetos/:id", async (req, res) => {
  await Objeto.findByIdAndDelete(req.params.id);
  res.send("Eliminado");
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});