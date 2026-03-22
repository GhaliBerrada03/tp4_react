import TodoItem from './TodoItem';

function TodoList({ items, onToggle, onDelete }) {
  return (
    <ul>
      {items.map((element) => (
        <TodoItem
          key={element.id}
          item={element}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;