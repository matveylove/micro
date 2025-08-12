import { useState } from 'react';
import List from 'todo_components/List';
import Input from 'todo_components/Input';
import Counter from 'counter/Counter';

function App() {
  const [newTodo, setNewTodo] = useState('');
  const [todos, setTodos] = useState([]);

  const onSubmit = () => {
    setTodos((prev) => [...prev, newTodo]);
    setNewTodo('');
  };

  return (
    <>
      <Counter count={todos.length} />
      <div>
        <Input value={newTodo} onChange={setNewTodo} onSubmit={onSubmit} />
        <List items={todos} />
      </div>
    </>
  );
}

export default App;