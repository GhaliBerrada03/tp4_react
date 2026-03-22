import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [liste, setListe] = useState([]);

  const ajouter = (contenu) => {
    const item = {
      id: Date.now(),
      contenu: contenu,
      fait: false,
    };

    setListe((prev) => [...prev, item]);
  };

  const toggleEtat = (id) => {
    setListe((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, fait: !el.fait } : el
      )
    );
  };

  const supprimer = (id) => {
    setListe((prev) => prev.filter((el) => el.id !== id));
  };

  return (
    <main>
      <h1>Ma liste de tâches ✅</h1>

      <TodoForm onAdd={ajouter} />

      <TodoList
        items={liste}
        onToggle={toggleEtat}
        onDelete={supprimer}
      />
    </main>
  );
}

export default App;