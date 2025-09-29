import { useState } from "react";

function ToDo({toDoData, isFinished, changeFinished, onDelete, onEdit}){
    const [finished, setFinished] = useState(isFinished);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(toDoData);
    return(
    <div>
        <input type="checkbox" checked={finished} onChange={(e) => {
            setFinished(e.target.checked)
            changeFinished(e.target.checked)
        }}/>
    {(isEditing) ? <input type="text" value={editText} onChange = {e => setEditText(e.target.value)} />: <span>{toDoData}</span>}   
    <button onClick={() => {
        setIsEditing(!isEditing)
    }}>{(!isEditing) ? 'Edit' : 'Save'}</button>
    <button onClick={onDelete}>Delete</button>
    </div>
)

}

export default ToDo;