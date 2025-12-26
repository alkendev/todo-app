const todoInput = document.getElementById("todoInput")
const addButton = document.getElementById("addButton")
const todoList = document.getElementById("todoList")
let todoItems = []

addButton.addEventListener("click", () => {
  const todoText = todoInput.value
  if (todoText !== "") {
    const newTodo = {
      text: todoText,
      completed: false,
    }
    todoItems.push(newTodo)
    saveTodos()
    createTodoElement(newTodo, todoItems.length - 1)
    todoInput.value = ""
  }
})

function createTodoElement(todo, index) {
  const listItem = document.createElement("li")
  const paragraph = document.createElement("p")
  const deleteButton = document.createElement("button")

  paragraph.textContent = todo.text
  if (todo.completed) {
    paragraph.classList.add("completed")
  }

  paragraph.addEventListener("click", () => {
    paragraph.classList.toggle("completed")
    todoItems[index].completed = !todoItems[index].completed
    saveTodos()
  })

  deleteButton.textContent = "Delete todo"
  deleteButton.addEventListener("click", () => {
    todoList.removeChild(listItem)
    todoItems.splice(index, 1)
    saveTodos()
    renderTodos()
  })

  listItem.append(paragraph, deleteButton)
  todoList.appendChild(listItem)
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todoItems))
}

function loadTodos() {
  const saved = localStorage.getItem("todos")
  if (saved) {
    todoItems = JSON.parse(saved)
    renderTodos()
  }
}

function renderTodos() {
  todoList.innerHTML = ""
  todoItems.forEach((todo, index) => {
    createTodoElement(todo, index)
  })
}

loadTodos()

const obj = { a: 1, b: 2 }
console.log(typeof obj) // "object"
console.log(JSON.stringify(obj)) // "{"a":1,"b":2}"
console.log(JSON.parse('{"a":1,"b":2}')) // { a: 1, b: 2 }
