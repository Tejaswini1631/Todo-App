
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from './TodoItem';

describe('TodoItem Component', () => {
  it('should display the Todo title', () => {
    render(
      <TodoItem
        title="Learn React"
        completed={false}
        onDelete={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByText('Learn React')).toBeInTheDocument();
  });

  it('should show checkbox as checked when completed', () => {
    render(
      <TodoItem
        title="Learn React"
        completed={true}
        onDelete={vi.fn()}
        onToggle={vi.fn()}
      />
    );

    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    const mockToggle = vi.fn();

    render(
      <TodoItem
        title="Learn React"
        completed={false}
        onDelete={vi.fn()}
        onToggle={mockToggle}
      />
    );

    fireEvent.click(screen.getByRole('checkbox'));

    expect(mockToggle).toHaveBeenCalledTimes(1);
  });

  it('should call onDelete when Delete button is clicked', () => {
    const mockDelete = vi.fn();

    render(
      <TodoItem
        title="Learn React"
        completed={false}
        onDelete={mockDelete}
        onToggle={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(mockDelete).toHaveBeenCalledTimes(1);
  });
});
