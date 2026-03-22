function TodoItem({ item, onToggle, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.fait}
        onChange={() => onToggle(item.id)}
      />

      <span style={{ textDecoration: item.fait ? 'line-through' : 'none' }}>
        {item.contenu}
      </span>

      <button onClick={() => onDelete(item.id)}>Supprimer</button>
    </li>
  );
}

export default TodoItem;