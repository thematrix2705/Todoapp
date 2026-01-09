import { useState } from "react";
import { MdCheck, MdDeleteForever } from "react-icons/md";

export const Todo = () => {

    const todoKey = "realTodo";
    const [inputValue, setInputValue] = useState("");
    const [task, setTask] = useState(() => {
        const rawTodos = localStorage.getItem(todoKey);
        if (!rawTodos) return []; 
        return JSON.parse(rawTodos);
    });
    const [time, setTime] = useState("");
    const [date, setDate] = useState("");

    const handleInputValueChange = (value) => {
        setInputValue(value);
    }

    const handleFormSubmit = (event) => {
        event.preventDefault();

        if (!inputValue.trim()) return;
        if (task.includes(inputValue)) return;
        setTask((prev) => [ ...prev,{id:inputValue , content :inputValue , checked : false} ])
        setInputValue("");
    }

    const handleDelete = (id) => {
        setTask(() => task.filter(Element => Element.id != id))
    }

    const handleDeleteAll = () => {
        setTask([]);
    }

    const handleClick = (id) => {
        task.map((currElem) => {
            if(currElem.id == id) currElem.checked = !currElem.checked
        })
    }

    localStorage.setItem(todoKey, JSON.stringify(task) || [])
    
    setInterval(() => {
        const today = new Date();
        const dateInp = today.toLocaleDateString();
        const timeInp = today.toLocaleTimeString();
        setDate(dateInp);
        setTime(timeInp)
    }, 1000);

    return (
        <div className="min-h-screen min-w-screen flex flex-col items-center pt-20 text-center bg-gray-800">
            <header className="text-5xl font-semibold text-amber-50 ">Todo list</header>
            <div className="text-amber-50">{date}-{time}</div>
            <section className="mt-5">
                <form onSubmit={(event) => handleFormSubmit(event)} >
                    <div className="flex items-center max-w-md mx-auto mt-6 shadow-lg rounded-2xl overflow-hidden">
                        <input
                            type="text"
                            autoComplete="off"
                            placeholder="Add a new task..."
                            className="flex-1 h-14 px-4 text-lg bg-amber-50 outline-none focus:ring-2 focus:ring-sky-400 transition"
                            value={inputValue}
                            onChange={(e) => handleInputValueChange(e.target.value)}
                        />

                        <button
                            type="submit"
                            className="h-14 px-6 text-lg font-semibold text-white bg-sky-500 hover:bg-sky-600 active:scale-95 transition-all"
                        >
                            Add
                        </button>
                    </div>

                </form>
            </section>
            <section className="mt-8" >
                <ul >
                    {
                        task.map((task) => (
                            <li key={task.id} className="w-80 h-15 m-2.5 border-2 rounded-4xl relative bg-amber-50  flex items-center">
                                <h2 className={`text-left h-14 w-10/12 p-3 mx-1.5 text-2xl ${task.checked ? "line-through text-gray-500" : ""} `}>{task.content}</h2>
                                <div className="absolute right-0 flex flex-row mx-2">
                                    <button className="w-10 h-10 mx-2  rounded-full bg-green-600 flex flex-row justify-center items-center "><MdCheck className="text-2xl text-amber-50 font-bold" onClick={()=>handleClick(task.id)} /></button>
                                    <button className="w-10 h-10 mx-2    rounded-full bg-red-500  flex flex-row justify-center items-center "><MdDeleteForever className="text-2xl text-amber-50" onClick={() => { handleDelete(task.id) }} /></button>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </section>
            <div>
                <button className="bg-red-500 text-amber-50 text-2xl px-2.5 py-3 rounded-xs " onClick={handleDeleteAll}>Clear All</button>
            </div>
        </div>
    )
}