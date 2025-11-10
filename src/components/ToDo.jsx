import { useState } from "react";
import { BiTrash } from "react-icons/bi";
import { BiCheck } from "react-icons/bi";
import { Link } from "react-router-dom";
function ToDo() {
  const [task, setTask] = useState("");
  const [todos, setTodo] = useState([]);
  function addTodo() {
    if (task.trim() === "") return; //prevents empty tasks
    setTodo([...todos, task]);
    setTask(""); //clears the input box
  }
  function deleteTodo(index) {
    const updated = todos.filter((_, i) => i !== index);
    setTodo(updated);
  }
  function deleteAllTodos() {
    setTodo([]);
  }
  return (
    <div className="min-h-screen bg-cover bg-center py-10">
      <h1 className="text-2xl font-bold text-center font-sans">To do List😊</h1>
      <div className="max-w-md mx-auto">
        <div className="mt-6 flex gap-2 justify-center mb-8">
          <input
            className="p-3 rounded-2xl border w-98"
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          ></input>
          <button
            onClick={addTodo}
            className="cursor-pointer px-4 py-2 bg-rose-300 text-white rounded-xl hover:bg-rose-400"
          >
            <BiCheck />
          </button>
        </div>
        <ul className="space-y-3">
          {todos.map((item, index) => (
            <li
              key={index}
              className="flex items-center justify-between p-3 rounded-2xl bg-stone-200 shadow-md mt-5"
            >
              <span className="grow">{item}</span>
              <button
                onClick={() => deleteTodo(index)}
                className="cursor-pointer ml-4 px-2 py-2 text-black rounded-xl hover:bg-rose-400"
              >
                <BiTrash />
              </button>
            </li>
          ))}
        </ul>
        <button
          onClick={() => deleteAllTodos()}
          className="cursor-pointer mt-6 w-full p-3 bg-rose-300 text-white font-bold rounded-2xl hover:bg-rose-400"
        >
          Clear all
        </button>
      </div>
       <div className="mt-10 flex justify-center">
        <Link
          to="/calculator"
          className="bg-purple-400 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-purple-700"
        >
          Go to Calculator
        </Link>
      </div>
    </div>
  );
}

export default ToDo;
