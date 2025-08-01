import React, { useState, useEffect } from "react";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [selected, setSelected] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) {
      setTodos(JSON.parse(stored));
    }

    const storedSearches = localStorage.getItem("recentSearches");
    if (storedSearches) {
      setRecentSearches(JSON.parse(storedSearches));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  const addItem = () => {
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    if (editIndex !== null) {
      const updatedTodos = todos.map((todo, index) =>
        index === editIndex ? trimmedTask : todo
      );
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, trimmedTask]);
    }

    setTask("");
  };

  const removeItem = (index) => {
    const newList = [...todos];
    newList.splice(index, 1);
    setTodos(newList);
  };

  const editItem = (index) => {
    setTask(todos[index]);
    setEditIndex(index);
  };

  const toggleSelect = (index) => {
    setSelected((prevSelected) =>
      prevSelected.includes(index)
        ? prevSelected.filter((i) => i !== index)
        : [...prevSelected, index]
    );
  };

  const deleteSelected = () => {
    const updated = todos.filter((_, i) => !selected.includes(i));
    setTodos(updated);
    setSelected([]);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setTask(value);

    const trimmed = value.trim();
    if (trimmed !== "") {
      setRecentSearches((prev) => {
        const updated = [trimmed, ...prev.filter((v) => v !== trimmed)];
        return updated.slice(0, 5); 
      });
    }
  };

  return (
    <div className="todo-container">
      <h1 className="todo-title">Todo List</h1>

      <form
        className="todo-input-section"
        onSubmit={(e) => {
          e.preventDefault();
          addItem();
        }}
      >
        <input
          className="todo-input"
          type="text"
          placeholder="Search or Add a new task..."
          value={task}
          onChange={handleInputChange}
        />
        <button type="submit" className="todo-button add-btn">
          {editIndex !== null ? "Update" : "Add"}
        </button>

        {selected.length > 0 && (
          <button
            type="button"
            className="todo-button delete-btn"
            onClick={deleteSelected}
          >
            Delete Selected
          </button>
        )}
      </form>

      {recentSearches.length > 0 && (
        <div className="recent-searches">
          <strong>Recent Searches:</strong>
          <ul>
            {recentSearches.map((term, index) => (
              <li
                key={index}
                onClick={() => setTask(term)}
                style={{ cursor: "pointer", color: "blue" }}
              >
                {term}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="todo-list">
        {todos
          .map((todo, originalIndex) => ({ todo, originalIndex }))
          .filter(({ todo }) =>
            todo.toLowerCase().includes(task.toLowerCase())
          )
          .map(({ todo, originalIndex }) => (
            <li key={originalIndex} className="todo-item">
              <input
                type="checkbox"
                onChange={() => toggleSelect(originalIndex)}
              />
              <span className="todo-text">{todo}</span>
              <div className="todo-actions">
                <button
                  className="todo-button edit-btn"
                  onClick={() => editItem(originalIndex)}
                >
                  Edit
                </button>
                <button
                  className="todo-button remove-btn"
                  onClick={() => removeItem(originalIndex)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default Todo;
