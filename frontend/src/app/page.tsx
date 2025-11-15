'use client'
import {useState,useEffect} from 'react'

export default function Dashboard() {
  const [tasks,setTasks] = useState([])
  const [title,setTitle] = useState('')
  const [token,setToken] = useState('')

  useEffect(() => {
    const t = localStorage.getItem('token')
    if(!t) window.location.href = '/login'
    else { setToken(t); fetchTasks(t) }
  },[])

  const fetchTasks = async (t:string) => {
    const res = await fetch('http://localhost:3001/tasks', {
      headers: {Authorization: `Bearer ${t}`}
    })
    if(res.ok) setTasks((await res.json()).tasks)
  }

  const addTask = async () => {
    const res = await fetch('http://localhost:3001/tasks', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Authorization: `Bearer ${token}`},
      body: JSON.stringify({title})
    })
    if(res.ok) { setTitle(''); fetchTasks(token) }
  }

  const toggleTask = async (id:string) => {
    await fetch(`http://localhost:3001/tasks/${id}/toggle`, {
      method: 'PATCH',
      headers: {Authorization: `Bearer ${token}`}
    })
    fetchTasks(token)
  }

  const deleteTask = async (id:string) => {
    await fetch(`http://localhost:3001/tasks/${id}`, {
      method: 'DELETE',
      headers: {Authorization: `Bearer ${token}`}
    })
    fetchTasks(token)
  }

  return (
    <div style={{padding:20,maxWidth:600,margin:'0 auto'}}>
      <h1>Task Management</h1>
      <div style={{marginBottom:20}}>
        <input 
          value={title} 
          onChange={e=>setTitle(e.target.value)} 
          placeholder="Task title"
          style={{padding:8,marginRight:10,width:300}}
        />
        <button onClick={addTask} style={{padding:8}}>Add Task</button>
      </div>
      {tasks.map((task:any) => (
        <div key={task.id} style={{margin:10,padding:15,border:'1px solid #ccc',borderRadius:5,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{textDecoration:task.completed?'line-through':'none',flex:1}}>{task.title}</span>
          <div>
            <button onClick={()=>toggleTask(task.id)} style={{marginRight:10,padding:5}}>
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button onClick={()=>deleteTask(task.id)} style={{padding:5,backgroundColor:'#ff4444',color:'white',border:'none',borderRadius:3}}>
              Delete
            </button>
          </div>
        </div>
      ))}
      <button onClick={()=>{localStorage.removeItem('token');window.location.href='/login'}} style={{marginTop:20,padding:8}}>
        Logout
      </button>
    </div>
  )
}