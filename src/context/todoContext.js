import { createContext, useContext } from "react";

const todoContext = createContext({
    todos: [
        {
            id: 1,
            message: 'message',
            completed: false
        }
    ],
    addTodo: (message) => {},
    updateTodo: (id, message) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})

export const useTodo = () => {
    return useContext(todoContext)
}

export const TodoProvider = todoContext.Provider