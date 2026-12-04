import React, { useState } from 'react'
import { useTodo } from '../context/todoContext'

const TodoItem = ({todo}) => {
    console.log(todo);
    
    const [isTodoEditable, setIsTodoEditable] = useState(false)
    const [message, setMessage] = useState(todo.message)
    const { updateTodo, deleteTodo, toggleComplete } = useTodo()

    const editTodo = () => {
        updateTodo(todo.id, {message})
        setIsTodoEditable(false)
    }

    const toggleConpleted = () => {
        toggleComplete(todo.id)
    }

  return (
    <div  className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`}>


        <input 
            className="cursor-pointer"
            type="checkbox" 
            checked={todo.completed}
            onChange={toggleConpleted}
        />

        <input 
            className={`border outline-none w-full bg-transparent rounded-lg ${isTodoEditable ? "border-black/10 px-2" : "border-transparent"} ${todo.completed ? "line-through" : ""}`}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            readOnly={!isTodoEditable}
        />

        <button 
            className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50 cursor-pointer"
            onClick={() => {
                if (isTodoEditable) {
                    editTodo()
                }else{
                    setIsTodoEditable(!isTodoEditable)
                }
            }}
            disabled={todo.completed}
        >
            {isTodoEditable ? "📁" : "✏️"}
        </button>

        <button 
            className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 cursor-pointer"
            onClick={() => deleteTodo(todo.id)}
        >
            ❌
        </button>
    </div>
  )
}

export default TodoItem
