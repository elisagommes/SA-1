# SA - Node.js + Express
API REST simples para gerenciar tarefas

## Descrição 
Uma API feita para uma startup que está desenvolvendo um sistema interno simples para organização de tarefas da equipe,
antes de investir em banco de dados, a API, funciona apenas com armazenamento em memória.

## Objetivo 
Listar, criar, deletar e atualizar tarefas de uma pequena emprresa, de forma fácil e eficaz.

## Pré-requisitos
- Node.js instalado

## Como rodar 

### Instalar dependências
```bash
npm i express
```

### Inciar o servidor
```bash
node index.js
```

### Acessar 
Abra o navegador em : `http://localhost:3000`


## Endpoints

| Método | Endpoint | Descrição | 
|--------|----------|-----------|
| POST | `/tarefas` | Cria uma nova tarefa |
| GET | `/tarefas` | Lista todas as tarefas |
| GET | `/tarefas/:id` | Busca uma tarefa específico por id |
| PUT | `/tarefas/:id` | Atualiza uma tarefa, exceto a que esta com os status: "CONCLUIDA" |
| DELETE | `/tarefas/:id` | Deleta uma tarefa por id
