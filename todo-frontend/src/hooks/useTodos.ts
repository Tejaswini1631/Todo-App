
import { useQuery } from '@tanstack/react-query';
import { getTodos } from '../api/todoApi';

function useTodos(token: string) {
  return useQuery({
    queryKey: ['todos', token],
    queryFn: () => getTodos(token),
    enabled: !!token,
  });
}

export default useTodos;
