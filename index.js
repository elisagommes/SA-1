const express = require('express')
const app = express()


app.use(express.json())

const tarefas = [
    {
        id: 1,
        titulo: " email a ser enviado",
        descricao: "mardar email para dona lurdes referente a demissao dela",
        status: "PENDENTE"
    },
    {
        id: 2,
        titulo: "organização",
        descricao: "organizar as pastas do senhor epaminondas",
        status: "ANDAMENTO"
    },
    {
        id: 3,
        titulo: "codigos",
        descricao: "codar a pagina de inicio da nambio",
        status: "CONCLUIDA"
    }
]


//criar uma nova tarefa
app.post("/tarefas", (req, res) => {
    const { titulo, descricao, status } = req.body;
    if (!titulo || !descricao || !status) {
        return res.status(400).json({ erro: "Todos os campos são obrigatórios!" });
    }
    if (titulo.length <= 1) {
        return res.status(400).json({ erro: "O título de sua tarefa não pode estar vazio e deve conter mais de 1 caracter" });
    }

    const novaTarefa = {
        id: tarefas.length > 0 ? tarefas[tarefas.length - 1].id + 1 : 1,
        titulo, descricao, status
    };
    tarefas.push(novaTarefa);
    res.status(201).json(novaTarefa);
});


//mostrar as tarefas 
app.get("/tarefas", (req, res) => {
    res.json(tarefas);
});


//  Buscar tarefa por id
app.get("/tarefas/:id", function (req, res) {
   
    const id = parseInt(req.params.id)
    const tarefa = tarefas.find(a => a.id == id)
    
    if (tarefa) {
        return res.json(tarefa)
    } else {
        res.status(404).json("tarefa nao encontrada")
    }
})


// atualizar tarefa 
app.put("/tarefas/:id", function (req, res) {
    const id = parseInt(req.params.id);
    const { titulo, descricao, status } = req.body;

    if (!titulo || !descricao || !status) {
        return res.status(400).json("todos campos sao obrigatorios");
    }

    const tarefaIndex = tarefas.findIndex(a => a.id === id);
    
    if (tarefaIndex === -1) {
        return res.status(404).json("tarefa nao encontrada");
    }

    const tarefaAtual = tarefas[tarefaIndex];
    if (tarefaAtual.status === "CONCLUIDA") {
        return res.status(400).json("erro: tarefas já concluídas não podem ser alteradas");
    }

    
    const tarefaAtualizada = {
        id: id, 
        titulo: titulo,
        descricao: descricao,
        status: status
    };

    // Substitui no array
    tarefas[tarefaIndex] = tarefaAtualizada;
    
    return res.json(tarefaAtualizada);
});


//apagar tarefas 
app.delete("/tarefas/:id", function (req, res) {
    const id = parseInt(req.params.id)
    const index = tarefas.findIndex(a => a.id === id)

    if (index == -1) {
        return res.status(404).json("tarefa não encontrada")
    }
    
    const tarefaRemovida = tarefas.splice(index, 1)
    return res.status(204).json("tarefa deletada com sucesso!")
})





//monitora/escuta a porta 3000
app.listen(3000, function () {
    console.log("servidor  rodando na porta 3000!")
})