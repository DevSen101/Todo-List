import { useState } from 'react';
import AddTodo from './components/AddTodo/AddTodo'
import ToDoList from './components/ToDoList/ToDoList'
import Todocontext from './context/Todocontext';
function App() {
  const [list, setList] = useState([
          {id: 1, toDoData:'todo 1', finished: false},
          {id: 2, toDoData:'todo 2', finished: false}
      ]);
  return(
  <Todocontext.Provider value={{list, setList}}>
  <AddTodo updateList={(todo) => setList([
    ...list, {id: list.length + 1, toDoData: todo, finished: false}
    ])}/>
  <ToDoList/>
  </Todocontext.Provider>)
}

export default App
