
import { useState } from 'react';

type TodoFormProps = {
  onAddTodo: (title: string) => void;
};

function TodoForm({ onAddTodo }: TodoFormProps) {
  const [title, setTitle] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim() === '') {
      return;
    }

    onAddTodo(title);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">Add Todo</button>
    </form>
  );
}

export default TodoForm;
