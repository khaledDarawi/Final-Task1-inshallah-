const express = require('express')
const app = express()
const port = 3000
app.use(express.json())

const todol = []

let currentId = 1


app.get('/todos', (req, res) => {
    res.json(todol)
})

app.post('/todos', (req, res) => {
    const newToDo = req.body
    newToDo.id = currentId++
    todol.push(newToDo)
    console.log(newToDo)
    res.json({ message: "Added new task" })
})

/*
Not sure of this part but i will be happy if it is right :)

app.get('/todos/:id', (req, res) => {
    const TaskID = parseInt(req.params.id)
    TaskID.id = currentId++
    console.log("Task ID from URL:", TaskID)
    res.json({
        message: "The task you asked for by ID is returned.",
        taskId: TaskID
    })
})
*/

app.put('/todos/:id', (req, res) => {
    const todoID = parseInt(req.params.id);
    const updatedTodo = req.body; 
    const todoIndex = todol.findIndex(t => t.id === todoID);
    
    if (todoIndex===-1) {
        return res.json({message:"The Task Id not found"})
    }
    todol[todoIndex].task = updatedTodo.task
    todol[todoIndex].done = updatedTodo.done
    res.json({ message: "Successfully updated the todo", updatedTodo: todos[todoIndex] });
});

app.delete('/todos/:id', (req, res) => {
    const deleteItem = parseInt(req.params.id)
    todol.filter(t=> t.id !== id)
    console.log(deleteItem)
    res.json({ message: "we delete the task " })
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})