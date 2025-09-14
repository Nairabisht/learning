// import "@/styles/globals.css";

// export default function App({ Component, pageProps }) {
//   return <Component {...pageProps} />;
// }
import { useState } from "react";
import Todos from "@/components/todos";
import ToDoList from "@/components/todoList";

const App = () => {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    setTodos((t) => [...t, "New Todo"]);
    setCount((c) => c+1);
  };

  return (
    <>
     <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>To-Do List</h1>
      <ToDoList />
      <Todos todos={todos} addTodo={addTodo} />
      Count: {count}
      </div>
    </>
  );
};

export default App;
