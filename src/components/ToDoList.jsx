import Item from "./Item";
import { useState } from "react";

export default function ToDoList({ itemsList, onRemove, onCheckboxChange, onEdit }) {
   const [filter, setFilter] = useState("all");

   const list = itemsList
      .filter((item) => {
         if (filter === "done") {
            return item.done;
         }
         if (filter === "pending") {
            return !item.done;
         }
         return true;
      })
      .map((item) => (
         <Item
            text={item.text}
            key={item.id}
            itemId={item.id}
            done={item.done}
            onRemove={onRemove}
            onCheckboxChange={onCheckboxChange}
            onEdit={onEdit}
         />
      ));

      function handleClick (e) {
        setFilter(e.target.dataset.buttonType);
      }

   return (
      <>
         <button data-button-type='all' className='filter-button button' onClick={handleClick}>Alle</button>
         <button data-button-type='done' className='filter-button button' onClick={handleClick}>Erledigt</button>
         <button data-button-type='pending' className='filter-button button' onClick={handleClick}>Ausstehend</button>
         <ul className="to-do-list">{list}</ul>
      </>
   );
}
