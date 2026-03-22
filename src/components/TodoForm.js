import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [valeur, setValeur] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!valeur.trim()) return;

    onAdd(valeur);
    setValeur('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={valeur}
        onChange={(e) => setValeur(e.target.value)}
        placeholder="Ajouter une tâche..."
      />
      <button type="submit">Valider</button>
    </form>
  );
}

export default TodoForm;