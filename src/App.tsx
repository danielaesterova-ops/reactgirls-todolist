import "./App.css";
import { RandomFact } from "./components/RandomFact";
//import { ToDoItem } from "./components/ToDoItem";
import { ToDoList } from "./components/ToDoList";

function App() {
  return (
    <>
      <h1>To Do List</h1>
      <h3>by Danča</h3>
      <ToDoList />
      <h3>Random fact about cats...</h3>
      <RandomFact />
    </>
  );
}

export default App;
