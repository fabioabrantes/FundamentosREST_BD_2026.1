import express, { response } from "express";

const server = express();
server.use(express.json());

server.get("/users", (request, response) => {
  return response.status(200).json({
    users: [
      { id: 1, name: "fabio" },
      { id: 2, name: "jose" },
    ],
  });
});

server.get("/users/:id", (request, response) => {
  const { id } = request.params;
  const { nome } = request.query;

  if (id != "1") {
    response.status(404).json({ message: "não existe o usuario" });
    return;
  }
  response.status(200).json({ user: { id: 1, name: nome } });
  return;
});

 server.post("/users",(req,res)=>{
    const user = req.body;
    const idade = req.header;
    res.status(201).json({usuario:user, cabecalho:idade})

 });

/*server.delete();
server.put();
server.patch(); */

server.listen(3333, () => {
  console.log("servidor online na porta 3333");
});
