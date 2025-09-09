import { useEffect, useState } from "react";
import { TodoAPIClient } from "./TodoClient";

interface Todo {
  id: number;
  title: string;
  description: string;
  isPriority: boolean;
}

function App() {
  const todoApiClient = new TodoAPIClient();
  const [todo, setTodo] = useState({
    title: "",
    description: "",
    isPriority: false,
  });
  const [allTodos, setAllTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const getAllTodos = async () => {
    try {
      const getTodo = await todoApiClient.getAllTodos();
      console.log("Get Response ", getTodo);
      setAllTodos(getTodo?.data);
    } catch (error) {
      console.log("Error Getting All Todos", error);
    }
  };

  const handleAddTodo = async (data) => {
    try {
      const addTodo = await todoApiClient.createTodo(data);
      console.log("Adding Response ", addTodo);
    } catch (error) {
      console.log("Error Adding ", error);
    }
  };
  const handleUpdateTodo = async (data) => {
    try {
      const addTodo = await todoApiClient.updateTodo(data?.id, data);
      console.log("Delete Response ", addTodo);
    } catch (error) {
      console.log("Error Editing", error);
    }
  };
  const handleDeleteTodo = async (todo: Todo) => {
    try {
      const deleteTodo = await todoApiClient.deleteTodo(todo.id);
      console.log("Delete Response ", deleteTodo);
    } catch (error) {
      console.log("Error Deleting", error);
    }
  };

  useEffect(() => {
    getAllTodos();
  }, []);

  return (
    <div className="App">
      <div className="add-wrapper">
        <div className="inputs-wrapper">
          <input
            className="input"
            type="text"
            name="title"
            placeholder="Todo Title"
            value={todo?.title}
            onChange={(e) => {
              setTodo((prev) => {
                return { ...prev, title: e.target.value };
              });
            }}
          />
          <textarea
            className="input"
            name="description"
            placeholder="Todo Description"
            value={todo?.description}
            onChange={(e) => {
              setTodo((prev) => {
                return { ...prev, description: e.target.value };
              });
            }}
          ></textarea>
        </div>
        <div>
          <input
            className=""
            type="checkbox"
            placeholder="Is Priority"
            title="Is Priority"
            checked={todo?.isPriority}
            onChange={(e) => {
              setTodo((prev) => {
                return { ...prev, isPriority: e.target.checked };
              });
            }}
          />
          <label htmlFor="isPriority">Is Priority</label>
        </div>
        <button
          className="btn btn-primary add-todo-button"
          onClick={() => {
            console.log("Adding Button");
            if (isEditing) {
              handleUpdateTodo(todo);
              setIsEditing(false);
            } else {
              handleAddTodo(todo);
            }
            getAllTodos();
            setTodo({ title: "", description: "", isPriority: false });
          }}
        >
          {isEditing ? "Update Todo" : "Add New Todo"}
        </button>
        {isEditing && (
          <button
            className="btn btn-primary add-todo-button"
            onClick={() => {
              setTodo({ title: "", description: "", isPriority: false });
              setIsEditing(false);
            }}
          >
            Cancel Editing
          </button>
        )}
        <div className="todos-wrapper">
          <h2>Todo Items</h2>
          {allTodos.map((todos, index) => {
            return (
              <div key={index} className="todos-item">
                <div className="todo-info">
                  <h3 className="todo-title">{todos?.title}</h3>
                  <p className="todo-description">{todos?.description}</p>
                  <p className="todo-priority">{todos?.priority}</p>
                </div>
                <div className="todo-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      console.log(todos);
                      setTodo({
                        id: todos?.id,
                        title: todos?.title,
                        description: todos?.description,
                        isPriority: todos?.priority,
                      });
                      setIsEditing(true);
                      // handleUpdateTodo(todos);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      const confirmDeletion = window.confirm(
                        "Are you sure you want to delete this?"
                      );
                      if (confirmDeletion) {
                        handleDeleteTodo(todos);
                        getAllTodos();
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
