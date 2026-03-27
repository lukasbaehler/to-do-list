import { useState } from "react";

export default function UserInput ({ onAppend }) {
    const [text, setText] = useState('');

    function handleChange (e) {
        setText(e.target.value);
    }

    function handleSubmit (e) {
        e.preventDefault();
        onAppend({
            id: Math.floor(Math.random() * 1000),
            text: text,
            done: false
        });
        setText('');
    }
    
    return (
        <form className='form' onSubmit={handleSubmit}>
            <input type='text' className='text-input' onChange={handleChange} value={text} />
            <button type="submit" className='submit-button'>Hinzufügen</button>
        </form>
    )
}