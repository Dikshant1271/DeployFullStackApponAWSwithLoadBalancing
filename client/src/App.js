import React, { useEffect, useState } from "react";
import { getTodos, addTodo } from "./api";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos().then((res) => setTodos(res.data));
  }, []);

  const handleAdd = () => {
    addTodo(task).then(() => {
      setTodos([...todos, { task }]);
      setTask("");
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1> Todo App on AWS Load Balancer</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      <ul style={{ listStyle: "none" }}>
        {todos.map((todo, index) => (
          <li key={index}>{todo.task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
