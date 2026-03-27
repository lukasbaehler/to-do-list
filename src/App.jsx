import { useState } from "react";
import ToDoList from "./components/ToDoList";
import UserInput from "./components/UserInput";
import './App.css';

function App() {
   let [toDoList, setToDoList] = useState(
      localStorage.getItem("tasks")
         ? JSON.parse(localStorage.getItem("tasks"))
         : [],
   );

   function handleAppend(item) {
      const newToDoList = [...toDoList, item];
      localStorage.setItem("tasks", JSON.stringify(newToDoList));
      setToDoList(newToDoList);
   }

   function handleRemove(id) {
      const newToDoList = toDoList.filter((item) => item.id !== id);
      localStorage.setItem("tasks", JSON.stringify(newToDoList));
      setToDoList(newToDoList);
   }

   function handleCheckboxChange(id) {
      const newToDoList = toDoList.map((item) => {
         if (item.id == id) {
            item.done = !item.done;
            return item;
         }
         return item;
      });
      localStorage.setItem("tasks", JSON.stringify(newToDoList));
      setToDoList(newToDoList);
   }

   function handleEdit(id, text) {
     const newToDoList = toDoList.map((item) => {
        if(item.id === id) {
          item.text = text;
        }
        console.log(item);
        return item;
     });
     localStorage.setItem("tasks", JSON.stringify(newToDoList));
     setToDoList(newToDoList);
   }

   return (
      <div className='container'>
         <h1>To-Do App</h1>
         <UserInput onAppend={handleAppend} />
         <ToDoList
            itemsList={toDoList}
            onRemove={handleRemove}
            onCheckboxChange={handleCheckboxChange}
            onEdit={handleEdit}
         />
      </div>
   );
}

export default App;
