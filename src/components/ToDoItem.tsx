import { useState } from "react";

export interface ToDoItemProps {
  id: string;
  title: string;
  completed: boolean;
}

export const ToDoItem = ({ id, title, completed }: ToDoItemProps) => {
  const [complete, setComplete] = useState(completed);
  return (
    <>
      <input
        type="checkbox"
        checked={complete}
        onChange={(e) => setComplete(e.target.checked)}
        id={id}
        value={title}
      />
      <label htmlFor={id}>{title}</label>
    </>
  );
};
