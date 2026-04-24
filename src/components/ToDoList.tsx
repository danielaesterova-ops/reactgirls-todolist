import { useState } from "react";
import { ToDoItem, type ToDoItemProps } from "./ToDoItem";

export const ToDoList = () => {
  const poleObjektu: ToDoItemProps[] = [
    { id: "1", title: "Clean the house", completed: true },
    { id: "2", title: "Buy 4 eggs", completed: false },
    { id: "3", title: "Go for a walk", completed: false },
  ];
  const [items, setItems] = useState(poleObjektu);

  const [inputValue, setInputValue] = useState<string>("");

  const addItem = (): void => {
    const a = {
      id: String(items.length + 1),
      title: inputValue,
      completed: false,
    };
    setItems([...items, a]);
    console.log(a.id);
  };

  return (
    <>
      {items.map((x) => (
        <ToDoItem
          key={x.id}
          id={x.id}
          title={x.title}
          completed={x.completed}
        />
      ))}
      <input
        type="text"
        onChange={(e) => setInputValue(e.target.value)}
        value={inputValue}
      ></input>
      <button onClick={addItem}>Add new item to the list</button>
    </>
  );
};
