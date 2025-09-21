import { use, useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
function App() {
  const [todos, setTodos] = useState(()=>{
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const deleteTodo = (id) => {
    const newtodos = todos.filter((item) => item.id !== id);
    setTodos(newtodos);
  };
  return (
    <div className="Background">
      <div className="Outer">
        <div className="Head">
          <h1>Todo</h1>
        </div>
        <div className="Todos">
          {todos.map((item) => {
            return (
              <div key={item.id} className="Todo">
                <input className="checkbox" type="checkbox" onClick={()=>{
                  const ele=document.getElementById(item.id);
                  if(ele.style.textDecoration==="line-through"){
                    ele.style.textDecoration="none";
                  }else{
                    ele.style.textDecoration="line-through";
                  }
                }} />
                <p className="TodoItem" id={item.id}>{item.text}</p>
                <AiOutlineDelete
                  size={25}
                  color="#8f5ed1"
                  onClick={() => {
                    deleteTodo(item.id);
                  }}
                  className="delete"
                />
              </div>
            );
          })}
          <form
            className=""
            onSubmit={(e) => {
              e.preventDefault();
              const text = e.target[0].value.trim();
              if (text === "") return;
              setTodos([...todos, { id: Date.now(), text: text }]);
              e.target[0].value = "";
            }}
          >
            <input type="text" className="Input" placeholder="Add a todo" />
            <input className="NewTodoButton" type="submit" value="Add" />
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
