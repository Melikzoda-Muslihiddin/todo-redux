import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./store";
import { addTodo, deleteTodo, toggleTodo } from "./store/todoSlice";

function App() {
  const [text, setText] = useState("");

  // 1. Гирифтани маълумот аз Redux
  const todos = useSelector((state: RootState) => state.todos.list);

  // 2. Гирифтани функсияи фиристодан
  const dispatch = useDispatch<AppDispatch>();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text)); // Фиристодани фармон
      setText("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Table with Redux Toolkit</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Чиро иҷро мекунем?"
      />
      <button onClick={handleAdd}>Илова кардан</button>

      <table
        border={1}
        style={{ marginTop: "20px", width: "100%", textAlign: "left" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Вазифа</th>
            <th>Статус</th>
            <th>Амал</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id}>
              <td>{todo.id}</td>
              <td
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.text}
              </td>
              <td>
                <button onClick={() => dispatch(toggleTodo(todo.id))}>
                  {todo.completed ? "Иҷро шуд" : "Дар иҷро"}
                </button>
              </td>
              <td>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  Нест кардан
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
