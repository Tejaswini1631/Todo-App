import './App.css';

import {
  useState,
  useMemo,
  useCallback,
  useEffect,
} from 'react';

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import Login from './components/Login';

import {
  createTodo,
  deleteTodoApi,
  updateTodoApi,
} from './api/todoApi';

import useTodos from './hooks/useTodos';

import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

function App() {
  const queryClient = useQueryClient();

  // STATE
  const [successMessage, setSuccessMessage] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  // AUTOMATICALLY HIDE SUCCESS MESSAGE AFTER 3 SECONDS
  useEffect(() => {
    if (!successMessage) return;

    const timer = setTimeout(() => {
      setSuccessMessage('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  // GET TODOS
  const todosQuery = useTodos(token ?? '');

  const todos = todosQuery.data?.data ?? [];

  // ADD TODO
  const addTodoMutation = useMutation({
    mutationFn: (todo: { title: string; completed: boolean }) =>
      createTodo(todo, token!),

    onMutate: () => {
      setSuccessMessage('');
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      });

      setSuccessMessage('Todo added successfully!');
    },
  });

  // DELETE TODO
  const deleteTodoMutation = useMutation({
    mutationFn: (id: number) =>
      deleteTodoApi(id, token!),

    onMutate: () => {
      setSuccessMessage('');
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      });

      setSuccessMessage('Todo deleted successfully!');
    },
  });

  // UPDATE TODO / MARK COMPLETE
  const updateTodoMutation = useMutation({
    mutationFn: ({
      id,
      completed,
    }: {
      id: number;
      completed: boolean;
    }) =>
      updateTodoApi(id, { completed }, token!),

    onMutate: () => {
      setSuccessMessage('');
    },

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      });

      setSuccessMessage(
        variables.completed
          ? 'Todo marked as completed!'
          : 'Todo marked as active!'
      );
    },
  });

  // FILTER TODOS
  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') {
        return !todo.completed;
      }

      if (filter === 'completed') {
        return todo.completed;
      }

      return true;
    });
  }, [todos, filter]);

  // TODO COUNTS
  const totalTodos = todos.length;

  const activeTodos = todos.filter(
    todo => !todo.completed
  ).length;

  const completedTodos = todos.filter(
    todo => todo.completed
  ).length;

  // ADD TODO FUNCTION
  const addTodo = useCallback((title: string) => {
    addTodoMutation.mutate({
      title: title,
      completed: false,
    });
  }, [addTodoMutation]);

  // DELETE TODO FUNCTION
  function deleteTodo(id: number) {
    deleteTodoMutation.mutate(id);
  }

  // TOGGLE TODO FUNCTION
  function toggleTodo(id: number) {
    const todo = todos.find(todo => todo.id === id);

    if (!todo) return;

    updateTodoMutation.mutate({
      id,
      completed: !todo.completed,
    });
  }

  // LOGIN CONDITION
  if (!token) {
    return <Login onLoginSuccess={setToken} />;
  }

  // MAIN UI
  return (
    <div>
      <Header />

      <TodoForm onAddTodo={addTodo} />

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <p className="success-message">
          {successMessage}
        </p>
      )}

      {/* LOADING MESSAGES */}
      {addTodoMutation.isPending && (
        <p>Adding todo...</p>
      )}

      {deleteTodoMutation.isPending && (
        <p>Deleting todo...</p>
      )}

      {updateTodoMutation.isPending && (
        <p>Updating todo...</p>
      )}

      {/* ERROR MESSAGES */}
      {addTodoMutation.isError && (
        <p>Error: {addTodoMutation.error.message}</p>
      )}

      {deleteTodoMutation.isError && (
        <p>Error: {deleteTodoMutation.error.message}</p>
      )}

      {updateTodoMutation.isError && (
        <p>Error: {updateTodoMutation.error.message}</p>
      )}

      {/* TODO COUNTS */}
      <div className="todo-counts">
        <p>Total Tasks: {totalTodos}</p>
        <p>Active Tasks: {activeTodos}</p>
        <p>Completed Tasks: {completedTodos}</p>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <button onClick={() => setFilter('all')}>
          All
        </button>

        <button onClick={() => setFilter('active')}>
          Active
        </button>

        <button onClick={() => setFilter('completed')}>
          Completed
        </button>
      </div>

      {/* TODO LIST */}
      <div>
        {todosQuery.isLoading && (
          <p>Loading todos...</p>
        )}

        {todosQuery.isError && (
          <p>Error: {todosQuery.error.message}</p>
        )}

        {!todosQuery.isLoading &&
          !todosQuery.isError &&
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              title={todo.title}
              completed={todo.completed}
              onDelete={() => deleteTodo(todo.id)}
              onToggle={() => toggleTodo(todo.id)}
            />
          ))}
      </div>
    </div>
  );
}

export default App;
