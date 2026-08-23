

import { useState } from "react";
import "./TodoStyle.css";

function PracticeTodo() {

    const [task, setTask] = useState([])
    const [input, setInput] = useState("")
    const [edit, setEdit] = useState(null)

    const addUser = () => {
        const newUser = {
            id: Date.now(),
            task: input,
        }
         if(input.trim() === "") return
        setTask([...task, newUser])
        setInput("")
    }
     
    const deleteUser = (id) => {
        setTask(
            task.filter((task)=> task.id !== id)
        )
    }

    const updateUser = () => {
        setTask(
            task.map((task)=>
                task.id === edit
                ? {...task, task: input}
                : task
            )
        )
        setInput("")
        setEdit(null)
        
    }

    return (
         <div className="todo-container">
        <h1>
            Practice Todo app
        </h1>
        <input
        type="text"
        placeholder="enter your task"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        />
        {edit === null ? (
           <button onClick={addUser}>Add Task</button>
        ):(
            <button onClick={updateUser}>Update</button>
        )}
      <div className="task-count">
        <h3>Total Task: {task.length}</h3>
      </div>        
        {task.map((task)=>(
            <ul className="items">
                <li className="todo-item" key={task.id}>{task.task}
                    <button onClick={()=> deleteUser(task.id)}>Delete</button>
                    <button onClick={()=>{
                        setInput(task.task);
                        setEdit(task.id);
                    }}>Edit</button>
                </li>
            </ul>
        ))}
    </div> );
}

export default PracticeTodo;