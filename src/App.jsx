import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Navbar'
import { FaEdit } from "react-icons/fa";

import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

function App() {

 const [todo,setTodo]=useState("")
  const [todos,setTodos]=useState([])
  const [showCompleted, setshowCompleted] = useState(true)
   const isFirstLoad = useRef(true)


  // Load once when app opens
  useEffect(() => {
    const todostring = localStorage.getItem("todos")
    if (todostring) {
      setTodos(JSON.parse(todostring))
    }
  }, [])

  // Save whenever todos changes — but skip the very first run
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])


  const toggleFinished=(e)=>{
    setshowCompleted(!showCompleted)
  }

  const handleEdit=(e,id)=>{
    let temp=todos.filter(i=>i.id===id)

    setTodo(temp[0].todo)

    let newTodos=todos.filter(item=>{
      return item.id!==id
    })
    setTodos(newTodos)
 
  }

  const handleDelete=(e,id)=>{
    let newTodos=todos.filter(item=>{
      return item.id!==id
    })

    setTodos(newTodos)
  
  }

  const handleAdd= ()=>{
    setTodos([...todos, {id: uuidv4(), todo, isCompleted: false}])
    setTodo("") 
    
  }

  const handleChange= (e)=>{ 
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = todos.findIndex(item=>{
      return item.id === id;
    }) 
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)

  }

  return (
    <>
    <Navbar showCompleted={showCompleted} onToggle={setshowCompleted}/>
     <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-blue-200 min-h-[80vh] md:w-[35%]">
         <h1 className='bg-white font-bold text-center text-3xl rounded-2xl'>iTodo - My Todoooooos</h1>
          <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-2xl font-bold'>Add a Todo</h2>
          <div className="flex">

          <input  onChange={handleChange} value={todo} type="text" className=' bg-white w-full rounded-full px-5 py-1' />
          <button onClick={handleAdd} disabled={todo.length==0} className='bg-violet-800 mx-2 rounded-full hover:bg-violet-950 disabled:bg-violet-500 p-4 py-2 text-sm font-bold text-white'>ADD</button>
          </div>
         </div>

          <div className='h-1px bg-black opacity-15 w-[90%] mx-auto my-2'></div>
         <h2 className='text-2xl font-bold'>Your Todos</h2>
         <div className="todos">
          {todos.length ===0 && <div className='m-5'>No Todos to display</div> }
          {/*If both of those are false — you're in the COMPLETED TASKS view,*/}
          {todos.filter(item=>showCompleted || item.isCompleted===true).map(item=>{
            return <div key={item.id} className={"p-2 rounded-xl bg-white todo flex my-4 justify-between"}>
              <div className='flex gap-5'>
             <input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" />
             <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
              </div>

              <div className="buttons flex h-full">
              <button onClick={(e)=>handleEdit(e, item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>
              <button onClick={(e)=>{handleDelete(e, item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><AiFillDelete /></button>
            </div> 
           </div> 
          })}
        
         </div>
     </div>
    </>
  )
}

export default App
