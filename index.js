const express = require("express");
const app = express();
const port = 30015;

app.use(express.json());

let department = [
  { id: 1, name: "IT" },
  { id: 2, name: "DBT" },
];

app.get("/", (req, res) => {
  res.send("thanawat");
});

app.get("/departments", (req, res) => {
  res.send(department);
});

app.get("/departments/:id", (req, res) => {
  let id = req.params.id;
  let findD = department.findIndex((e) => e.id == id);
  if (findD == -1) res.send("ไม่พบข้อมูล");
  res.send(department[findD]);
});

app.post("/departments", (req, res) => {
  let id = req.params.id;
  let findD = department.findIndex((e) => e.id == id);
  if (findD == -1) res.send("ไม่พบข้อมูล");
  department[findD].name = req.body.name;
  res.send(department[findD]);
});

app.delete("/departments", (req, res) => {
  let id = req.params.id;
  let findD = department.findIndex((e) => e.id == id);
  if (findD == -1) res.send("ไม่พบข้อมูล");
  let deleteD = department.splice(findD, 1);
  res.send(deleteD);
});

app.listen(port, () => {
  console.log("server starting on port", port);
});
