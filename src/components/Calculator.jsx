import { useState } from "react";
import { Link } from "react-router-dom";

function Calculator() {
  const [input, setInput] = useState("");
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [isNewInput, setIsNewInput] = useState(false);

  function HandleNumber(value) {
    if (isNewInput) {
      setInput(value);
      setIsNewInput(false);
    } else {
      setInput(input + value);
    }
  }
  function HandleOperator(op) {
    if (input === "") return;
    setStoredValue(input);
    setOperator(op);
    setIsNewInput(true);
  }
  function handleEqual() {
    if (storedValue === null || operator === null) return;
    const num1 = parseFloat(storedValue);
    const num2 = parseFloat(input);
    let result;
    if (operator === "+") result = num1 + num2;
    else if (operator === "-") result = num1 - num2;
    else if (operator === "*") result = num1 * num2;
    else if (operator === "÷") result = num1 / num2;
    setInput(result.toString());
    setStoredValue(null);
    setOperator(null);
    setIsNewInput(true);
  }
  function handleClear() {
    setInput("");
    setStoredValue(null);
    setOperator(null);
    setIsNewInput(false);
  }
  function handleDelete() {
    setInput(input.slice(0, -1));
  }
  function handleDecimal() {
    if (!input.includes(".")) {
      setInput(input + ".");
    }
  }
  function handlePercent() {
    if (input !== "") {
      setInput((parseFloat(input) / 100).toString());
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-200">
      <div className="bg-white rounded-[40px] p-8 shadow-xl w-[350px]">
        <div className="bg-gray-100 rounded-3xl h-20 mb-6 flex items-center px-6 text-gray-600 justify-end text-4xl shadow-xl">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-4 text-xl">
          <button
            onClick={handleClear}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            clr
          </button>
          <button
            onClick={handleDelete}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            DEL
          </button>
          <button
            onClick={handlePercent}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            %
          </button>
          <button
            onClick={() => HandleOperator("÷")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            ÷
          </button>

          <button
            onClick={() => HandleNumber("7")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            7
          </button>
          <button
            onClick={() => HandleNumber("8")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            8
          </button>
          <button
            onClick={() => HandleNumber("9")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            9
          </button>
          <button
            onClick={() => HandleOperator("*")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            *
          </button>

          <button
            onClick={() => HandleNumber("4")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            4
          </button>
          <button
            onClick={() => HandleNumber("5")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            5
          </button>
          <button
            onClick={() => HandleNumber("6")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            6
          </button>
          <button
            onClick={() => HandleOperator("-")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            -
          </button>

          <button
            onClick={() => HandleNumber("1")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            1
          </button>
          <button
            onClick={() => HandleNumber("2")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            2
          </button>
          <button
            onClick={() => HandleNumber("3")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            3
          </button>
          <button
            onClick={() => HandleOperator("+")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            +
          </button>

          <button
            onClick={handleDecimal}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            .
          </button>
          <button
            onClick={() => HandleNumber("0")}
            className="bg-gray-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300"
          >
            0
          </button>
          <button
            onClick={handleEqual}
            className="bg-rose-200 cursor-pointer py-4 rounded-4xl shadow-xl hover:bg-rose-300 col-span-2"
          >
            =
          </button>
        </div>
      </div>
      <div className="absolute bottom-10">
        <Link
          to="/"
          className="bg-purple-400 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-purple-700"
        >
          Go to To-Do List
        </Link>
      </div>
    </div>
  );
}

export default Calculator;
