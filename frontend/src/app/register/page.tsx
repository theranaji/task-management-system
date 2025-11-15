'use client'
import {useState} from 'react'

export default function Register() {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')

  const register = async () => {
    try {
      const res = await fetch('http://localhost:3001/auth/register', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email,password})
      })
      if(res.ok) {
        window.location.href = '/login'
      } else {
        const data = await res.json()
        setError(data.error || 'Registration failed')
      }
    } catch {
      setError('Connection error')
    }
  }

  return (
    <div style={{padding:20,maxWidth:400,margin:'100px auto',textAlign:'center'}}>
      <h1>Register</h1>
      {error && <div style={{color:'red',marginBottom:10}}>{error}</div>}
      <div style={{marginBottom:15}}>
        <input 
          value={email} 
          onChange={e=>setEmail(e.target.value)} 
          placeholder="Email"
          style={{padding:10,width:'100%',marginBottom:10}}
        />
        <input 
          type="password" 
          value={password} 
          onChange={e=>setPassword(e.target.value)} 
          placeholder="Password"
          style={{padding:10,width:'100%'}}
        />
      </div>
      <button onClick={register} style={{padding:10,width:'100%',marginBottom:15,backgroundColor:'#28a745',color:'white',border:'none',borderRadius:5}}>
        Register
      </button>
      <div>
        Already have an account? <a href="/login">Login</a>
      </div>
    </div>
  )
}