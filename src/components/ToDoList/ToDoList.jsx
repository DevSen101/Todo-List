import ToDo from "../ToDo/ToDo";
import Todocontext from "../../context/Todocontext";
import { useContext } from "react";

function ToDoList(){
    const {list, setList} = useContext(Todocontext)


    return(
        <div>
        {list.length > 0 && list.map(todo => <ToDo 
                                                    key={todo.id} 
                                                    id={todo.id} 
                                                    isFinished={todo.finished} 
                                                    toDoData={todo.toDoData}
                                                    changeFinished={(isFinished) => {
                                                        const updatedList = list.map(t => {
                                                            if(t.id == todo.id) {
                                                                todo.finished = isFinished;
                                                            }
                                                            return t;
                                                        });
                                                        setList(updatedList); 
                                                    }}
                                                    onDelete={() => { 
                                                    const updatedList = list.filter(t => t.id != todo.id)
                                                    setList(updatedList)

                                                    }}
                                                    onEdit={(toDoText) => {
                                                         const updatedList = list.map(t => {
                                                            if(t.id == todo.id) {
                                                                todo.finished = isFinished;
                                                            }
                                                            return t;
                                                        });
                                                        setList(updatedList); 

                                                    }}

                                                    />)}
        </div>
    )

}

export default ToDoList;