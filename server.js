const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

let bugs = [];
let id = 1;

app.get("/bugs", (req, res) => res.json(bugs));

app.post("/bugs", (req, res) => {
  const bug = { id: id++, ...req.body };
  bugs.push(bug);
  res.status(201).json(bug);
});

app.put("/bugs/:id", (req, res) => {
  const bug = bugs.find(b => b.id == req.params.id);
  if (!bug) return res.status(404).send("Bug not found");
  Object.assign(bug, req.body);
  res.json(bug);
});

app.delete("/bugs/:id", (req, res) => {
  const bugIndex = bugs.findIndex(b => b.id == req.params.id);
  if (bugIndex === -1) return res.status(404).send("Bug not found");
  
  bugs.splice(bugIndex, 1);
  res.status(204).send();
});

app.listen(3000, () => console.log("Running on 3000"));
module.exports = app;
