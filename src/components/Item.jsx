 import { useState } from "react";

 export default function Item ({ text, done, onRemove, itemId, onCheckboxChange, onEdit}) {
    const [toDoText, setToDoText] = useState(text);

    function handleClick () {
        onRemove(itemId);
    }

    function handleChange () {
        onCheckboxChange(itemId);
    }

    function handleEditToDoText(e) {
        if(e.target.textContent === 'Edit') {
            e.target.textContent = 'Save';
            document.getElementById('text-' + itemId).setAttribute('contentEditable', true);
        } else {
            e.target.textContent = 'Edit';
            document.getElementById('text-' + itemId).setAttribute('contentEditable', false);
            setToDoText(document.getElementById('text-' + itemId).textContent)
            onEdit(itemId ,document.getElementById('text-' + itemId).textContent);
        }
    }

    return (
        <li className='item'>
            <input type="checkbox" className='checkbox' onChange={handleChange} checked={done}></input>
            <span className='text' id={'text-' + itemId}>{toDoText}</span>
            <button className='editButton button' id={'button-' + itemId} onClick={handleEditToDoText}>Edit</button>
            <button className='deleteButton button' onClick={handleClick}>Delete</button>
        </li>
    )
}