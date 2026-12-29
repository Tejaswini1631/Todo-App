
export type Todo = {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
};

export type TodoResponse = {
  data: Todo[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export type CreateTodoInput = {
  title: string;
  description?: string;
  completed?: boolean;
};

// Render backend API URL
const API_URL = `${import.meta.env.VITE_API_URL}/todos`;

// Common headers with JWT token
function getHeaders(token: string) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

// GET Todos
export async function getTodos(token: string): Promise<TodoResponse> {
  const response = await fetch(`${API_URL}?page=1&limit=50`, {
    headers: getHeaders(token),
  });

  if (!response.ok) throw new Error('Failed to fetch todos');

  return response.json();
}

// POST Todo
export async function createTodo(
  todo: CreateTodoInput,
  token: string,
): Promise<Todo> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(todo),
  });

  if (!response.ok) throw new Error('Failed to create todo');

  return response.json();
}

// DELETE Todo
export async function deleteTodoApi(
  id: number,
  token: string,
): Promise<Todo> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: getHeaders(token),
  });

  if (!response.ok) throw new Error('Failed to delete todo');

  return response.json();
}

// UPDATE Todo
export async function updateTodoApi(
  id: number,
  updatedData: Partial<Todo>,
  token: string,
): Promise<Todo> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify(updatedData),
  });

  if (!response.ok) throw new Error('Failed to update todo');

  return response.json();
}
