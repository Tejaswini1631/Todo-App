
type TodoItemProps = {
  title: string;
  completed: boolean;
  onDelete: () => void;
  onToggle: () => void;
};

function TodoItem({
  title,
  completed,
  onDelete,
  onToggle,
}: TodoItemProps) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={completed}
        onChange={onToggle}
      />

      <span
        style={{
          textDecoration: completed ? 'line-through' : 'none',
        }}
      >
        {title}
      </span>

      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default TodoItem;
