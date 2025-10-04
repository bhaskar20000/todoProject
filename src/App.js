import { useState } from "react";
import { useEffect } from "react";
import TodoItem from "./Components/TodoItem";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

const App = () => {
  const [inputtedTodoList, updateTodo] = useState([]);
  const [inputValue, updateValue] = useState("");
  const [removeMessage, updateRemoveMessage] = useState("");

  useEffect(() => {
    const getTodos = async () => {
      const options = {
        method: "GET",
      };

      const getResponse = await fetch(
        "https://todoapp-1-wnql.onrender.com/todos",
        options
      );
      const actualResponse = await getResponse.json();
      updateTodo(actualResponse);
    };
    getTodos();
  }, []);

  const onEnter = (event) => {
    updateValue(event.target.value);
  };

  const updateTodoList = (arrList) => {
    updateTodo(arrList);
  };

  const clearInput = () => {
    updateValue("");
  };

  const deleteTodo = (id) => {
    const filteredList = inputtedTodoList.filter(
      (eachitem) => eachitem.id !== id
    );
    updateTodo([...filteredList]);

    updateRemoveMessage("Todo deleted Successfully");
    setTimeout(() => {
      updateRemoveMessage("");
    }, 1000);
  };

  const onSave = async () => {
    const requestObj = { data: [...inputtedTodoList] };

    const deleteOptions = {
      method: "DELETE",
    };

    const deleteResponse = await fetch(
      "https://todoapp-1-wnql.onrender.com/todos/delete",
      deleteOptions
    );

    if (deleteResponse) {
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(requestObj),
      };
      try {
        await fetch("https://todoapp-1-wnql.onrender.com/todos/save", options);
      } catch (e) {
        console.log(e.message);
      }
    }
  };

  const addItem = () => {
    let newObj = {
      id: uuidv4(),
      name: inputValue,
      status: "false",
    };

    if (inputValue === "") {
      alert("Please enter a valid todo");
    } else {
      updateTodo([...inputtedTodoList, newObj]);
    }
    clearInput();
  };

  return (
    <div className="outer-conatiner">
      <h1 className="todo-heading">Todo Application</h1>
      <div className="input-div-container">
        <input
          onChange={onEnter}
          value={inputValue}
          className="input-element"
          type="text"
          placeholder="Enter your tasks"
        />
        <button onClick={addItem} id="button" className="button-element">
          Add
        </button>
      </div>

      <div className="tasks-container">
        <h1 className="your-tasks-heading">Your Tasks</h1>
        <ul className="ul-container" id="listContainer">
          {inputtedTodoList.map((eachitem) => (
            <TodoItem
              key={eachitem.id}
              each={eachitem}
              deleteFun={deleteTodo}
              todosList={inputtedTodoList}
              todosListUpdateFuncPass={updateTodoList}
              checkStatus={eachitem.status}
            />
          ))}
        </ul>
        <div className="save-div">
          <button onClick={onSave} className="save-button">
            Save
          </button>
        </div>
        <>
          {removeMessage && <p className="remove-message">{removeMessage}</p>}
        </>
      </div>
    </div>
  );
};

export default App;
