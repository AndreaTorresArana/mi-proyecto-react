import React, { useState } from 'react';
import './App.css'; // Asegúrate de que este archivo también exista para los estilos.

// El componente principal de la aplicación
function App() {
  // 1. Estado para almacenar la lista de tareas.
  // Cada tarea es un objeto: { id, texto, completada }
  const [todos, setTodos] = useState([
    { id: 1, text: 'Aprender React Hooks', completed: false },
    { id: 2, text: 'Configurar el entorno de desarrollo', completed: true },
    { id: 3, text: 'Hacer el primer proyecto', completed: false },
  ]);

  // 2. Estado para el texto que se está escribiendo en el campo de entrada del formulario.
  const [newTodoText, setNewTodoText] = useState('');

  // -----------------------
  // LÓGICA DE EDICIÓN
  // -----------------------

  // Función para agregar una nueva tarea a la lista
  const addTodo = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario

    if (newTodoText.trim() === '') return; // No agrega tareas vacías

    const newTodo = {
      id: Date.now(), // Genera un ID único basado en la hora actual
      text: newTodoText,
      completed: false,
    };

    // Usa la función de actualización de estado para agregar el nuevo todo al array
    setTodos([...todos, newTodo]); // Crea un nuevo array con los viejos y el nuevo todo
    setNewTodoText(''); // Limpia el campo de entrada
  };

  // Función para marcar una tarea como completada/incompleta
  const toggleTodo = (id) => {
    // Itera sobre el array de tareas y actualiza la propiedad 'completed' del todo coincidente
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        // Usa el operador 'spread' para copiar el objeto y solo cambiar 'completed'
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  // Función para eliminar una tarea
  const deleteTodo = (id) => {
    // Utiliza el método 'filter' para crear un nuevo array sin el elemento a borrar
    const filteredTodos = todos.filter(todo => todo.id !== id);
    setTodos(filteredTodos);
  };

  // -----------------------
  // INTERFAZ (JSX)
  // -----------------------

  return (
    <div className="todo-app">
      <h1>Lista de Tareas (TODO List)</h1>

      {/* Formulario para agregar nuevas tareas */}
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          placeholder="Escribe una nueva tarea..."
          value={newTodoText}
          // El 'onChange' actualiza el estado 'newTodoText' con cada tecleo
          onChange={(e) => setNewTodoText(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      {/* Lista de tareas */}
      <ul className="todo-list">
        {/* Usamos el método 'map' de JavaScript para renderizar la lista de elementos */}
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            
            {/* El texto de la tarea */}
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.text}
            </span>

            {/* Botón para eliminar */}
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;